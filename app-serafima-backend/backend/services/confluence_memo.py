import re
import ssl

import requests
import urllib3
from bs4 import BeautifulSoup

from schemas.confluence_memo import ConfluenceMemoDTO
from settings import config


class CustomHttpAdapter(requests.adapters.HTTPAdapter):
    def __init__(self, ssl_context=None, **kwargs):
        self.ssl_context = ssl_context
        self.poolmanager = None
        super().__init__(**kwargs)

    def init_poolmanager(self, connections, maxsize, block=False):
        self.poolmanager = urllib3.poolmanager.PoolManager(
            num_pools=connections,
            maxsize=maxsize,
            block=block,
            ssl_context=self.ssl_context,
        )


class LegacySession:
    def __enter__(self):
        self.ctx = ssl.create_default_context(ssl.Purpose.SERVER_AUTH)
        self.ctx.options |= 0x4
        self.session = requests.session()
        self.session.mount("https://", CustomHttpAdapter(self.ctx))
        return self.session

    def __exit__(self, exc_type, exc_val, exc_tb):
        self.session.close()


class ConfluenceClient:
    def __init__(self):
        self.username = config.CONFLUENCE.USERNAME
        self.password = config.CONFLUENCE.PASSWORD
        self.auth = (self.username, self.password)
        self.url = "https://confluence.irkutskoil.ru/confluence/collector/pages.action?key=IPRMNGK"
        self.session = LegacySession()

    def get_links_from_parent_page(self) -> list:
        """
        This function gets all the links from the parent page of the confluence collector.
        :return:
        """
        with self.session as session:
            block_class = "results-container"
            headers = {"Accept-Charset": "utf-8"}
            response = session.get(self.url, auth=self.auth, headers=headers)
            response.encoding = "utf-8"
            soup = BeautifulSoup(response.content, "html.parser")
            block = soup.find(class_=block_class)
            links = []

            if block:
                links += [
                    a["href"]
                    for a in block.find_all("a", href=True)
                    if a["href"].startswith("/confluence/pages/viewpage.action?pageId=")
                ]
        return links

    def get_content_from_links(self, links: list) -> list:
        """
        This function gets the content of each link and returns content(text, table, image_urls) of each page.
        :param links:
        :return:
        """
        contents_list = []
        headers = {"Accept-Charset": "utf-8"}
        new_links = [f"https://confluence.irkutskoil.ru{link}" for link in links]
        new_links.extend(self.get_additional_links())
        with self.session as session:
            for link in new_links:
                response = session.get(link, auth=self.auth, headers=headers)
                response.encoding = "utf-8"
                soup = BeautifulSoup(response.content, "html.parser")

                header = soup.find(id="title-text")
                header = re.sub(r"\n+", "", header.get_text()).strip()

                subtitle = soup.find(class_="page-metadata")
                subtitle_text = subtitle.get_text()
                subtitle_text = re.sub(r"\n+", "", subtitle_text).strip()

                div = soup.find(id="main-content")

                paragraphs = div.find_all("p")
                paragraphs_text = "\n".join([p.get_text() for p in paragraphs])
                paragraphs_text = re.sub(r"\n+", " || ", paragraphs_text)
                members = []
                discuss = []
                other_para_content = []
                splitted_para = paragraphs_text.split(" || ")

                if (
                    "Обсуждали:" not in splitted_para
                    and "Участники:" not in splitted_para
                ):
                    t = " || ".join(splitted_para)
                    other_para_content.append(t)
                else:
                    for para in splitted_para:
                        if "Обсуждали" in para:
                            flag = False
                        if "Участники" in para:
                            flag = True
                        if (flag and len(para.split()) == 3) or (para == "Участники:"):
                            members.append(para)
                        elif flag and len(para.split()) != 3:
                            other_para_content.append(para)
                        elif not flag:
                            discuss.append(para)

                members = "\n".join(members)
                discuss = "\n".join(discuss)
                other_para_content = "\n".join(other_para_content)
                members_text = re.sub(r"\n+", " || ", members)
                discuss_text = re.sub(r"\n+", " || ", discuss)
                other_para_content_text = re.sub(r"\n+", " || ", other_para_content)

                table = soup.find(class_="table-wrap")
                if table:
                    table_content = self.get_table_content(table)
                    table_content = re.sub(r"\n+", " || ", table_content)
                    table_content = re.sub(r"\t+", " -|- ", table_content)
                else:
                    table_content = ""

                image = soup.find_all(class_="confluence-embedded-image")
                if image is not None:
                    image_urls = [img["src"] for img in image]
                    image_urls = " || ".join(image_urls)
                else:
                    image_urls = ""

                contents_list.append(
                    ConfluenceMemoDTO(
                        title=header,
                        subtitle=subtitle_text,
                        members=members_text,
                        discuss=discuss_text,
                        other_para_content=other_para_content_text,
                        table=table_content,
                        image=image_urls,
                        link=link,
                    )
                )

        return contents_list

    def get_additional_links(self) -> list:
        """
        This function gets the additional links from the confluence collector by clicking on
        the "Показать больше" link.
        :return:
        """
        with self.session as session:
            headers = {"Accept-Charset": "utf-8"}
            url_response = session.get(self.url, auth=self.auth, headers=headers)
            url_soup = BeautifulSoup(url_response.content, "html.parser")
            url_text = url_soup.find(class_="more-link")
            url = url_text["href"] if url_text else ""
            url = f"https://confluence.irkutskoil.ru{url}"

            response = session.get(url, auth=self.auth, headers=headers)
            response.encoding = "utf-8"
            soup = BeautifulSoup(response.content, "html.parser")
            links = []
            if soup:
                links += [
                    f'https://confluence.irkutskoil.ru{a["href"]}'
                    for a in soup.find_all("a", href=True)
                    if a["href"].startswith("/confluence/pages/viewpage.action?pageId=")
                ]
        return links

    @staticmethod
    def get_table_content(table: BeautifulSoup) -> str:
        """
        This function gets the content of the table and returns it in a string format.
        :param table:
        :return:
        """
        table_content = table.find_all("tr")
        table_content = [
            [td.get_text() for td in tr.find_all("td")] for tr in table_content
        ]
        table_content = "\n".join(["\t".join(row) for row in table_content])
        table_content = f"```\n{table_content}\n```"
        return table_content

    def get_content(self) -> list:
        """
        This function gets the content of the confluence collector and returns it in a list format.
        :return:
        """
        links = self.get_links_from_parent_page()
        contents = self.get_content_from_links(links)
        return contents
