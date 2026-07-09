import WidgetLinks from 'src/modules/dashboard/components/editor/widgets/DashboardEditorWidgetLinks.vue';
import WidgetKgis from 'src/modules/dashboard/components/editor/widgets/DashboardEditorWidgetKgis.vue';
import WidgetChart from 'src/modules/dashboard/components/editor/widgets/DashboardEditorWidgetChart.vue';
import WidgetTable from 'src/modules/dashboard/components/editor/widgets/DashboardEditorWidgetTable.vue';
import DashboardIFrameBox from 'src/modules/dashboard/components/editor/widgets/DashboardEditorWidgetIFrame.vue';
import WidgetCustomizeChart from 'src/modules/dashboard/components/editor/widgets/DashboardEditorWidgetCustomizeChart.vue';

const components = {
  WidgetLinks,
  WidgetKgis,
  WidgetChart,
  DashboardIFrameBox,
  DashboardIFrameBoxFullTab: DashboardIFrameBox,
  DashboardIFrameBIBoxFullTab: DashboardIFrameBox,
  WidgetTable,
  WidgetTableFullTab: WidgetTable,
  WidgetCustomizeChart,
};

export default components;
