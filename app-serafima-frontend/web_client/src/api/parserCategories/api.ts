import { baseFetch, baseFetchVoid, baseURL, buildURL } from 'src/api/coreApi';
import { ParserCategory } from './models';

export async function fetchParserCategories(): Promise<{
  categories: ParserCategory[];
}> {
  const fullURL = new URL(`${baseURL}/parser_data/parser_category`);

  return await baseFetch(fullURL);
}

export async function createParserCategory({
  name,
}: {
  name: string;
}): Promise<void> {
  const fullURL = buildURL('/parser_data/parser_category', {
    parser_category_name: name,
  });

  return await baseFetchVoid(fullURL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
  });
}

export async function editParserCategory({
  id,
  name,
}: {
  id: number;
  name: string;
}): Promise<void> {
  const fullURL = buildURL(`/parser_data/parser_category/${id}`, {
    new_parser_category_name: name,
  });

  return await baseFetchVoid(fullURL, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
  });
}

export async function deleteParserCategory(id: number): Promise<void> {
  const fullURL = new URL(`${baseURL}/parser_data/parser_category/${id}`);

  return await baseFetchVoid(fullURL, {
    method: 'DELETE',
  });
}
