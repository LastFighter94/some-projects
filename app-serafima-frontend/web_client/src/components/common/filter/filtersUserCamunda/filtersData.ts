import { CheckboxesValue, FiltersInfo } from 'components/common/filter/models';
import { ref } from 'vue';
import { CamundaAssignment } from 'src/api/camunda/models';

export const initializeFiltersData = (rows: CamundaAssignment[]) => {
  const titles = ref<CheckboxesValue[]>([]);
  const titlesDuplicate = ref<CheckboxesValue[]>([]);

  rows.forEach((i) => {
    if (i.responsible_fio) {
      titles.value.push({
        label: i.responsible_fio,
        value: i.responsible_fio,
      });
    }
    // для проверки отработки
    // if (i.content) {
    //   titles.value.push({
    //     label: i.content,
    //     value: i.content,
    //   });
    // }
  });
  // todo - здесь данные кстати поменять надо - схему меняли на backend

  // new Map - для уникальности значений в массиве фильтров - потом обратно в Arr
  // с set схемка не прокатывает, потому что не массив примитивов
  titles.value = Array.from(
    new Map(titles.value.map((item) => [item.value, item])).values(),
  );

  titlesDuplicate.value = [...titles.value];

  // закладываем фильтра и их тип
  const filtersInfoArr: FiltersInfo = [
    {
      type: 1,
      filterName: 'ФИО исполнителя',
      value: [],
      valuesDuplicate: titlesDuplicate.value,
      values: titles.value,
      showState: true,
      searchFilterValue: '',
      filterKey: 'titles',
      itemKey: 'responsible_fio',
      itemsArrElementKey: '',
    },
    {
      type: 5,
      filterName: 'Дата создания файла',
      value: '',
      showState: true,
      filterKey: 'file_creation_date',
      itemKey: 'file_creation_date',
      showCalendarState: false,
      dateValue: { from: '', to: '' },
      dateOutput: 'Фильтр даты',
      itemsArrElementKey: '',
    },
    {
      type: 5,
      filterName: 'Дата загрузки файла',
      value: '',
      showState: true,
      filterKey: 'completion_date',
      itemKey: 'completion_date',
      showCalendarState: false,
      dateValue: { from: '', to: '' },
      dateOutput: 'Фильтр даты',
      itemsArrElementKey: '',
    },
    {
      type: 2,
      filterName: 'Путь к файлу',
      value: '',
      showState: true,
      filterKey: 'file_path',
      itemKey: 'string',
      itemsArrElementKey: '',
    },
    {
      type: 2,
      filterName: 'Название файла',
      value: '',
      showState: true,
      filterKey: 'file_name',
      itemKey: 'string',
      itemsArrElementKey: '',
    },
    {
      type: 4,
      filterName: 'Статус',
      value: null,
      showState: true,
      radioInfoArr: [
        { label: 'Не загружен', value: false },
        { label: 'Загружен', value: true },
        { label: 'Все', value: null },
      ],
      filterKey: 'status',
      itemKey: 'is_uploaded',
      itemsArrElementKey: '',
    },
  ];

  return filtersInfoArr;
};
