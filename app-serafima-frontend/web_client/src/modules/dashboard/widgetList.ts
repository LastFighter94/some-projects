import WidgetButtonPDF from 'src/components/dashboards/widgets/WidgetButtonPDF.vue';
import WidgetOpenOpeks from 'src/components/dashboards/widgets/WidgetOpenOpeks.vue';
import WidgetTimeLine from 'src/components/dashboards/widgets/WidgetTimeLine.vue';
import WidgetTimeLineNew from 'src/components/dashboards/widgets/WidgetTimeLineNew.vue';
import WidgetLinks from 'src/components/dashboards/widgets/WidgetLinks.vue';
import WidgetKgis from 'src/components/dashboards/widgets/WidgetKgis.vue';
import ChartCumulativeProductionOilMain from 'src/components/dashboards/charts/CumulativeProductionOil/ChartCumulativeProductionOilMain.vue';
import OsmChartMain from 'components/dashboards/charts/OsmChart/OsmChartMain.vue';
import WidgetClusterTableOne from 'components/dashboards/widgets/WidgetClusterTableOne.vue';
import WidgetClusterTableTwo from 'components/dashboards/widgets/WidgetClusterTableTwo.vue';
import WidgetClusterTableThree from 'components/dashboards/widgets/WidgetClusterTableThree.vue';
import WidgetTechnicalScheme from 'components/dashboards/widgets/WidgetTechnicalScheme.vue';
import WidgetOperNews from 'components/dashboards/widgets/WidgetOperNews.vue';
import WidgetFactorAnalysisTwoTable from 'components/dashboards/widgets/WidgetFactorAnalysisTwoTable.vue';
import WidgetMilestoneNews from 'components/dashboards/widgets/WidgetMilestoneNews.vue';
import WidgetProjectReady from 'components/dashboards/widgets/WidgetProjectReady.vue';
import WidgetEmpty from 'components/dashboards/widgets/WidgetEmpty.vue';
import WidgetAdditionalOpexTable from 'components/dashboards/widgets/WidgetAdditionalOpexTable.vue';
import WidgetChart from 'components/dashboards/widgets/WidgetChart.vue';
import WidgetCustomizeChart from 'components/dashboards/widgets/WidgetCustomizeChart.vue';
import WidgetTable from 'components/dashboards/widgets/WidgetTable.vue';
import WidgetTableFullTab from 'components/dashboards/widgets/WidgetTableFullTab.vue';
import DashboardIFrameBox from 'components/dashboards/widgets/WidgetIFrame.vue';
import DashboardIFrameBoxFullTab from 'components/dashboards/widgets/WidgetIFrameFullTab.vue';
import DashboardIFrameBIBoxFullTab from 'components/dashboards/widgets/DashboardIFrameBIBoxFullTab.vue';

const components = {
  WidgetButtonPDF,
  WidgetOpenOpeks,
  WidgetTimeLine,
  WidgetTimeLineNew,
  ChartCumulativeProductionOilMain,
  WidgetLinks,
  OsmChartMain,
  WidgetClusterTableOne,
  WidgetClusterTableTwo,
  WidgetClusterTableThree,
  WidgetTechnicalScheme,
  WidgetOperNews,
  WidgetFactorAnalysisTwoTable,
  WidgetMilestoneNews,
  WidgetProjectReady,
  WidgetKgis,
  WidgetAdditionalOpexTable,
  WidgetChart,
  WidgetEmpty,
  WidgetTable,
  WidgetTableFullTab,
  DashboardIFrameBox,
  DashboardIFrameBoxFullTab,
  DashboardIFrameBIBoxFullTab,
  WidgetCustomizeChart,
} as const;

type TComponent = keyof typeof components;

const widgetLabel: Record<TComponent, string> = {
  DashboardIFrameBox: 'IFrame superset',
  DashboardIFrameBoxFullTab: 'IFrame superset (широкий)',
  WidgetButtonPDF: 'Ссылки на PDF',
  WidgetOpenOpeks: 'Виджет OPEX/CAPEX',
  WidgetTimeLine: 'Виджет Таймлайн',
  ChartCumulativeProductionOilMain: 'График Профиля накопительный',
  WidgetOperNews: 'Виджет Новостная лента',
  WidgetFactorAnalysisTwoTable: 'Факторный анализ по добыче газа 2 (пояснение)',
  WidgetMilestoneNews: 'Виджет Новости по вехам',
  WidgetTechnicalScheme: 'Техническая схема проекта',
  WidgetProjectReady: 'Виджет Готовность проекта',
  OsmChartMain: 'График OSM',
  // ProjectsStatusMain: 'Статус реализации объектов',
  WidgetClusterTableOne: 'Короткая таблица',
  WidgetClusterTableTwo: 'Объекты строительства не влияющие на ПП',
  WidgetClusterTableThree: 'Объекты строительства влияющие на ПП',
  WidgetLinks: 'Ссылки',
  WidgetKgis: 'Тех. схема проекта (КГИС)',
  WidgetAdditionalOpexTable: 'OPEX Себестоимость - пояснение',
  WidgetChart: 'График',
  WidgetTimeLineNew: 'Виджет Таймлайн (новый)',
  WidgetTable: 'Таблица (стандартный размер)',
  WidgetTableFullTab: 'Таблица (широкая)',
  WidgetCustomizeChart: 'График универсальный',
  WidgetEmpty: 'Пустой виджет',
  DashboardIFrameBIBoxFullTab: 'IFrame BI (широкий)',
} as const;

const widgetOptions = Object.keys(components).map((key) => ({
  label: key in widgetLabel ? widgetLabel[key as TComponent] : key,
  value: key,
}));

export { components, widgetLabel, widgetOptions };
