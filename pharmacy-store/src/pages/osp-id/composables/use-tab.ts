import { reactive, onMounted } from 'vue';
import { useI18n } from 'vue-i18n';
import { TabOptionsType, TabVariants } from '@/shared/ui/tab';
import { OspPageData } from '@/entities/osp';
import { ProductCardData } from '@/features/product/card';
import { FileFromServer, ProductAttributeFromServer } from '@/entities/product';
import { scrollToElement } from '@/shared/lib/scroll-to-element.ts';

export default function useTab(isDefaultTheme: boolean, page: OspPageData) {
  const { t } = useI18n();
  const sectionPrefix = 'osp-';
  const id = `${sectionPrefix}tab`;

  let offset = 10;
  const variant: TabVariants = isDefaultTheme
    ? TabVariants.ROUNDED
    : TabVariants.LINE;
  const section = reactive({
    analogues: sectionPrefix,
    instruction: sectionPrefix,
    photo: sectionPrefix,
    certificate: sectionPrefix,
  });
  const options = computed<TabOptionsType[]>(() => {
    const tabs: TabOptionsType[] = [];
    const list: {
      data: (ProductCardData | ProductAttributeFromServer | FileFromServer)[];
      title: string;
      section: keyof typeof section;
    }[] = [
      {
        data: page.analogues,
        title: t('product.ospPage.analogues'),
        section: 'analogues',
      },
      {
        data: page.attributes,
        title: t('product.ospPage.instruction'),
        section: 'instruction',
      },
      {
        data: page.images,
        title: t('product.ospPage.photo'),
        section: 'photo',
      },
      {
        data: page.certificates,
        title: t('product.ospPage.certificate'),
        section: 'certificate',
      },
    ];

    list.forEach((item, index) => {
      if (item.data.length) {
        tabs.push({
          id: index,
          value: item.title,
        });
        section[item.section] += index;
      }
    });

    return tabs;
  });

  onMounted(() => {
    const tabSection = document.getElementById(id);

    if (tabSection) {
      offset += tabSection.scrollHeight;
    }
  });

  return {
    id,
    options,
    section,
    defaultActiveTab: -1,
    variant,
    onToggleTab(tab: TabOptionsType) {
      const section = document.getElementById(`${sectionPrefix}${tab.id}`);

      if (section) {
        scrollToElement(section, offset * -1);
      }
    },
  };
}
