import { ResponsibleUser } from 'src/api/responsibleUsers/models';
import { ref } from 'vue';
import { CheckboxesValue, FiltersInfo } from 'components/common/filter/models';
import { useMainStore } from 'stores/mainStore';

export const initializeFiltersData = (rows: ResponsibleUser[]) => {
  const mainStore = useMainStore();

  const workingEmailFilterValues = ref<CheckboxesValue[]>([]);
  const workingEmailFilterValuesDuplicate = ref<CheckboxesValue[]>([]);
  const loginFilterValues = ref<CheckboxesValue[]>([]);
  const investmentProjectsFilterValues = ref<CheckboxesValue[]>([]);
  const roleFilterValues = ref<CheckboxesValue[]>([]);

  mainStore.investmentList.forEach((i) => {
    investmentProjectsFilterValues.value.push({
      label: i.name,
      value: String(i.id),
    });
  });

  mainStore.rolesList.forEach((i) => {
    roleFilterValues.value.push({
      label: i.name,
      value: String(i.id),
    });
  });

  rows.forEach((i) => {
    workingEmailFilterValues.value.push({
      label: i.work_email,
      value: i.work_email,
    });

    loginFilterValues.value.push({
      label: i.login,
      value: i.login,
    });
  });

  workingEmailFilterValuesDuplicate.value = [...workingEmailFilterValues.value];

  // закладываем фильтра и их тип
  const filtersInfoArr: FiltersInfo = [
    {
      type: 3,
      filterName: 'Логин',
      value: [],
      values: loginFilterValues.value,
      showState: true,
      filterKey: 'login',
      itemKey: 'login',
      itemsArrElementKey: '',
    },
    {
      type: 6,
      filterName: 'Инвестиционный проект',
      value: [],
      values: investmentProjectsFilterValues.value,
      showState: true,
      filterKey: 'investment_projects',
      itemKey: 'investment_projects',
      itemsArrElementKey: 'id',
    },
    {
      type: 6,
      filterName: 'Роли',
      value: [],
      values: roleFilterValues.value,
      showState: true,
      filterKey: 'roles',
      itemKey: 'roles',
      itemsArrElementKey: 'id',
    },
    {
      type: 1,
      filterName: 'Рабочая почта',
      value: [],
      valuesDuplicate: workingEmailFilterValuesDuplicate.value,
      values: workingEmailFilterValues.value,
      showState: true,
      searchFilterValue: '',
      filterKey: 'work_email',
      itemKey: 'work_email',
      itemsArrElementKey: '',
    },
  ];

  return filtersInfoArr;
};
