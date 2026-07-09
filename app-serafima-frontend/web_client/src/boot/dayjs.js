import { boot } from 'quasar/wrappers';
import dayjs from 'dayjs';
import isToday from 'dayjs/plugin/isToday';
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import 'dayjs/locale/ru';

dayjs.extend(customParseFormat);
dayjs.extend(isSameOrBefore);
dayjs.extend(isToday);

dayjs.locale('ru');

export default boot(({ app }) => {
  app.config.globalProperties.$dayjs = dayjs;
});
