import { computed } from 'vue';
import { Precision } from 'src/components/ganttCore/model';
import { useUrl } from 'src/composables/useUrl';

interface Props {
  modelValue: {
    monitoring: string;
    monitoring2?: string;
    zoom: Precision;
    from: string;
    to: string;
    lead?: boolean;
  };
}

type Emit = (event: 'update:modelValue', ...args: unknown[]) => void;

export function useGanttHeader(props: Props, emit: Emit) {
  const { changeQueryParams, queryParams } = useUrl();

  // Range
  const rangeValue = computed({
    get: () => ({ from: props.modelValue.from, to: props.modelValue.to }),
    set: ({ from, to }) =>
      emit('update:modelValue', { ...props.modelValue, from, to }),
  });

  // Zoom
  const zoomValue = computed({
    get: () => props.modelValue.zoom,
    set: (value) =>
      emit('update:modelValue', { ...props.modelValue, zoom: value }),
  });

  // Monitoring
  const monitoringValue = computed({
    get: () => props.modelValue.monitoring,
    set: (value) => {
      emit('update:modelValue', { ...props.modelValue, monitoring: value });
    },
  });

  function updateQueryParams() {
    const listParams = [
      'monitoring',
      'monitoring2',
      'zoom',
      'from',
      'to',
      'lead',
    ] as const;
    const newParams: Partial<Record<(typeof listParams)[number], string>> = {};
    listParams.forEach((paramKey) => {
      if (
        props.modelValue[paramKey] !== '' &&
        props.modelValue[paramKey] !== queryParams.value[paramKey]
      ) {
        newParams[paramKey] = props.modelValue[paramKey] as string;
      }
    });

    changeQueryParams(newParams);
  }

  return {
    rangeValue,
    zoomValue,
    monitoringValue,

    updateQueryParams,
  };
}
