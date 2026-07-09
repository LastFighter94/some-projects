import { SliderItems } from '@/entities/brand-products/model';
import HealthyEeating from '@/public/nutricia/healthy-eating.jpg';
import DryMixes from '@/public/nutricia/dry-mixes.jpg';
import BabyFood from '@/public/nutricia/baby-food.jpg';
import ProbeFeeding from '@/public/nutricia/probe-feeding.jpg';
import { routerPath } from '@/router';

export const companyDescription =
  'ООО «Нутриция» — лидер* рынка специализированного энтерального питания в России, специализирующийся на разработке и' +
  ' производстве детских смесей и лечебного питания при различных заболеваниях. Широкий портфель заменителей грудного' +
  ' молока и каш предназначен для детей с различными потребностями, а лечебное питание Нутриция в мире — это стандарт' +
  ' высокого качества в специализированном питании при различных заболеваниях: при онкологии, после перенесенного инсульта,' +
  ' редких наследственных заболеваниях. Компания «Нутриция» уделяет много времени научным исследованиям и разработке' +
  ' инновационных продуктов в области питания, которые положительно влияют на здоровье людей. Входит в состав группы' +
  ' продовольственных компаний Danone.';

export const sliderItems = (): SliderItems[] => {
  return [
    {
      image: HealthyEeating,
      link: routerPath.search({ text: 'нутриция+готовое+питание' }),
    },
    {
      image: DryMixes,
      link: routerPath.search({ text: 'нутриция+сухие+смеси' }),
    },
    {
      image: BabyFood,
      link: routerPath.search({ text: 'нутриция+детское+питание' }),
    },
    {
      image: ProbeFeeding,
      link: routerPath.search({ text: 'нутриция+зондовое' }),
    },
  ];
};
