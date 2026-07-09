import { Mindbox } from '@/shared/services/model.ts';
import { IJivoApi, IUXS, IUxsSettings } from '@/features/feedback/model.ts';

declare module '*.vue' {
  import { defineComponent } from 'vue';

  const component: ReturnType<typeof defineComponent>;
  export default component;
}

declare global {
  interface Window {
    mindbox: Mindbox;
    dataLayer?: unknown[];
    jivo_api?: IJivoApi;
    UXS?: IUXS;
    _uxsSettings?: IUxsSettings;
  }
}
