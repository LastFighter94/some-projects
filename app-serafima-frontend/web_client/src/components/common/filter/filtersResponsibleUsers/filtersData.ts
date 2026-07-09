import { ResponsibleUser } from 'src/api/responsibleUsers/models';
import { ref } from 'vue';
import { CheckboxesValue, FiltersInfo } from 'components/common/filter/models';

export const initializeFiltersData = (rows: ResponsibleUser[]) => {
  const loginFilterValues = ref<CheckboxesValue[]>([]);
  const loginFilterValuesDuplicate = ref<CheckboxesValue[]>([]);
  const workEmailValues = ref<CheckboxesValue[]>([]);
  const workEmailValuesDuplicate = ref<CheckboxesValue[]>([]);
  const emailValues = ref<CheckboxesValue[]>([]);
  const emailValuesDuplicate = ref<CheckboxesValue[]>([]);

  rows.forEach((i) => {
    loginFilterValues.value.push({
      label: `${i.last_name} ${i.first_name} ${i.patronymic}`,
      value: `${i.last_name} ${i.first_name} ${i.patronymic}`,
    });

    workEmailValues.value.push({
      label: i.work_email,
      value: i.work_email,
    });

    emailValues.value.push({
      label: i.email,
      value: i.email,
    });
  });

  loginFilterValuesDuplicate.value = [...loginFilterValues.value];
  workEmailValuesDuplicate.value = [...workEmailValues.value];
  emailValuesDuplicate.value = [...emailValues.value];

  // закладываем фильтра и их тип
  const filtersInfoArr: FiltersInfo = [
    {
      type: 7,
      filterName: 'ФИО',
      value: [],
      valuesDuplicate: loginFilterValues.value,
      values: loginFilterValuesDuplicate.value,
      showState: true,
      searchFilterValue: '',
      selectedFilterValues: [],
      filterKey: 'fio',
      itemKey: 'fio',
      itemsArrElementKey: '',
    },
    {
      type: 7,
      filterName: 'Рабочая почта',
      value: [],
      valuesDuplicate: workEmailValues.value,
      values: workEmailValuesDuplicate.value,
      showState: true,
      searchFilterValue: '',
      selectedFilterValues: [],
      filterKey: 'work_email',
      itemKey: 'work_email',
      itemsArrElementKey: '',
    },
    {
      type: 7,
      filterName: 'Почта',
      value: [],
      valuesDuplicate: emailValues.value,
      values: emailValuesDuplicate.value,
      showState: true,
      searchFilterValue: '',
      selectedFilterValues: [],
      filterKey: 'email',
      itemKey: 'email',
      itemsArrElementKey: '',
    },
  ];

  return filtersInfoArr;
};
