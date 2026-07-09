import { computed, watch, ComputedRef } from 'vue';

import { InvestmentProject } from 'src/api/models';
import { useStore } from 'src/stores/useStore';
import { nanoid } from 'nanoid';

export const useInvestmentProject = () => {
  const { mainStore, userStore } = useStore();

  const investmentList: ComputedRef<Array<InvestmentProject>> = computed(
    () => mainStore.investmentList,
  );

  const investmentProjectId: ComputedRef<number> = computed(
    () => mainStore.investmentProjectId,
  );

  const filledInvestmentList = computed(() =>
    investmentList.value
      ?.filter((el) => el.projects_count)
      ?.filter((el) => userStore.userInvestmentIds?.includes(el.id)),
  );

  // TODO: удалить после теста 753
  const mockChildren = [
    {
      id: '3',
      label: 'Разведка и добыча',
      level: 3,
      children: [
        {
          id: '4',
          label: 'Поддержание базы',
          level: 4,
          children: [
            {
              id: '5',
              label: 'Добыча УВС',
              level: 5,
              children: [
                {
                  id: '6',
                  label: 'КП-87',
                  level: 6,
                  children: [
                    {
                      id: '7',
                      label:
                        'Нефтегазопровод от КП-87 Большетирского НМ до УПН ИНМ ВтЛУ',
                      level: 7,
                      children: [
                        {
                          id: '8',
                          label: 'Нефтегазопровод от КП87-т.вр КП161',
                          level: 8,
                          children: [
                            {
                              id: '9',
                              label: 'МТР',
                              level: 9,
                              children: [],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: '4',
          label: 'ГРР',
          level: 4,
          children: [
            {
              id: '5',
              label: 'ГРР',
              level: 5,
              children: [
                {
                  id: '6',
                  label: 'КП-87',
                  level: 6,
                  children: [
                    {
                      id: '7',
                      label:
                        'Нефтегазопровод от КП-87 Большетирского НМ до УПН ИНМ ВтЛУ',
                      level: 7,
                      children: [
                        {
                          id: '8',
                          label: 'Нефтегазопровод от КП87-т.вр КП161',
                          level: 8,
                          children: [
                            {
                              id: '9',
                              label: 'МТР',
                              level: 9,
                              children: [],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              id: '5',
              label: 'Бурение',
              level: 5,
              children: [
                {
                  id: '6',
                  label: 'КП-87',
                  level: 6,
                  children: [
                    {
                      id: '7',
                      label:
                        'Нефтегазопровод от КП-87 Большетирского НМ до УПН ИНМ ВтЛУ',
                      level: 7,
                      children: [
                        {
                          id: '8',
                          label: 'Нефтегазопровод от КП87-т.вр КП161',
                          level: 8,
                          children: [
                            {
                              id: '9',
                              label: 'МТР',
                              level: 9,
                              children: [],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: '4',
          label: 'Развитие',
          level: 4,
          children: [
            {
              id: '5',
              label: 'Добыча УВС',
              level: 5,
              children: [
                {
                  id: '6',
                  label: 'КП-87',
                  level: 6,
                  children: [
                    {
                      id: '7',
                      label:
                        'Нефтегазопровод от КП-87 Большетирского НМ до УПН ИНМ ВтЛУ',
                      level: 7,
                      children: [
                        {
                          id: '8',
                          label: 'Нефтегазопровод от КП87-т.вр КП161',
                          level: 8,
                          children: [
                            {
                              id: '9',
                              label: 'МТР',
                              level: 9,
                              children: [],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              id: '5',
              label: 'Бурение',
              level: 5,
              children: [
                {
                  id: '6',
                  label: 'КП-87',
                  level: 6,
                  children: [
                    {
                      id: '7',
                      label:
                        'Нефтегазопровод от КП-87 Большетирского НМ до УПН ИНМ ВтЛУ',
                      level: 7,
                      children: [
                        {
                          id: '8',
                          label: 'Нефтегазопровод от КП87-т.вр КП161',
                          level: 8,
                          children: [
                            {
                              id: '9',
                              label: 'МТР',
                              level: 9,
                              children: [],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: '3',
      label: 'Газ',
      level: 3,
      children: [
        {
          id: '4',
          label: 'Поддержание базы',
          level: 4,
          children: [
            {
              id: '5',
              label: 'Добыча УВС',
              level: 5,
              children: [
                {
                  id: '6',
                  label: 'КП-87',
                  level: 6,
                  children: [
                    {
                      id: '7',
                      label:
                        'Нефтегазопровод от КП-87 Большетирского НМ до УПН ИНМ ВтЛУ',
                      level: 7,
                      children: [
                        {
                          id: '8',
                          label: 'Нефтегазопровод от КП87-т.вр КП161',
                          level: 8,
                          children: [
                            {
                              id: '9',
                              label: 'МТР',
                              level: 9,
                              children: [],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: '3',
      label: 'ГМС',
      level: 3,
      children: [
        {
          id: '4',
          label: 'Поддержание базы',
          level: 4,
          children: [
            {
              id: '5',
              label: 'Добыча УВС',
              level: 5,
              children: [
                {
                  id: '6',
                  label: 'КП-87',
                  level: 6,
                  children: [
                    {
                      id: '7',
                      label:
                        'Нефтегазопровод от КП-87 Большетирского НМ до УПН ИНМ ВтЛУ',
                      level: 7,
                      children: [
                        {
                          id: '8',
                          label: 'Нефтегазопровод от КП87-т.вр КП161',
                          level: 8,
                          children: [
                            {
                              id: '9',
                              label: 'МТР',
                              level: 9,
                              children: [],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ];

  interface MenuNode {
    key?: string | number;
    children: Array<MenuNode>;
    id: string | number;
    level: number;
  }
  function addKeyToNodes(
    nodes: Array<MenuNode>,
    prefix: string,
  ): Array<MenuNode> {
    return nodes.map((node: MenuNode) => ({
      ...node,
      key: `${prefix}-${node.level}-${node.id}-${nanoid(5)}`,
      children: node.children ? addKeyToNodes(node.children, prefix) : [],
      // children: [],
    }));
  }

  const investmentMenu = computed(() => {
    const nameMapping = {
      1: 'Мирнинский ЛУ',
      2: 'Марковский ЛУ',
      3: 'Ярактинское месторождение ЛУ',
      4: 'Кийский ЛУ',
      5: 'Верхнетирский ЛУ',
      6: 'Даниловский ЛУ',
      7: 'Большетирский ЛУ',
      8: 'Аянский ЛУ',
      9: 'Западно-Ярактинский ЛУ',
      10: 'Аянский (Западный) ЛУ',
      11: 'Токминский ЛУ',
      12: 'Западно-Аянский ЛУ',
      13: 'Иктехский ЛУ',
      14: 'Верхненепский ЛУ',
      58: 'Ярактинский ЛУ',
    } as const;

    const clusterMap = new Map();

    filledInvestmentList.value.forEach((item) => {
      const { cluster } = item;
      const child = {
        id: item.id,
        name: item.name,
        label: nameMapping[item.id as keyof typeof nameMapping] ?? item.name,
        level: 1,
        key: `invest-${item.id}`,
        children: addKeyToNodes(mockChildren as Array<MenuNode>, 'deep'),
      };

      if (cluster) {
        if (clusterMap.has(cluster.id)) {
          clusterMap.get(cluster.id).children.push(child);
        } else {
          clusterMap.set(cluster.id, {
            id: cluster.id,
            name: cluster.name,
            label: cluster.name,
            children: [child],
            level: 0,
            key: `cluster-${item.id}`,
          });
        }
      } else {
        const noClusterKey = 'null';
        if (clusterMap.has(noClusterKey)) {
          clusterMap.get(noClusterKey).children.push(child);
        } else {
          clusterMap.set(noClusterKey, {
            id: null,
            name: 'Без кластера',
            children: [child],
          });
        }
      }
    });

    return Array.from(clusterMap.values());
  });

  const clusterList = computed(() =>
    filledInvestmentList.value?.reduce(
      (accum: { [key: string]: InvestmentProject[] }, item) => {
        const { cluster } = item;
        const name = cluster?.name || 'Без кластера';

        const exist = accum[name];

        if (exist) {
          return {
            ...accum,
            [name]: [...exist, item],
          };
        }

        return {
          ...accum,
          [name]: [item],
        };
      },
      {},
    ),
  );

  const currentInvestmentProject = computed(() =>
    investmentList.value.find((item) => item.id === investmentProjectId.value),
  );

  const currentCluster = computed(() => {
    if (!currentInvestmentProject.value) {
      return null;
    }

    return currentInvestmentProject.value.cluster;
  });

  const isCorrectProjectId = computed(() => mainStore.investmentProjectId > 0);

  function watchProjectId(callbackFx: () => Promise<void>) {
    watch(
      () => mainStore.investmentProjectId,
      async () => {
        if (mainStore.investmentProjectId > 0) {
          await callbackFx();
        }
      },
      { immediate: true },
    );
  }

  return {
    investmentList,
    filledInvestmentList,
    clusterList,
    investmentMenu,
    isCorrectProjectId,
    currentCluster,
    watchProjectId,
  };
};
