import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import {
  defaultLegalEntityOrderSteps,
  defaultIndividualOrderSteps,
  type OrderStep,
} from '~/entities/checkout/model/store-model';

export const useOrderRegistrationStore = defineStore(
  'orderRegistration',
  () => {
    // state
    const isIndividual = ref(true);
    const individualOrderSteps = ref([...defaultIndividualOrderSteps]);
    const legalEntityOrderSteps = ref([...defaultLegalEntityOrderSteps]);
    const isShopInfoShow = ref(false);
    const isPhoneConfirmation = ref(false);

    // getters
    const getActiveIndividualOrderStep = computed(() => {
      const active = individualOrderSteps.value.find((i) => i.isActive);
      return active?.stepNum ?? defaultIndividualOrderSteps[0].stepNum;
    });

    const getActiveLegalEntityOrderStep = computed(() => {
      const active = legalEntityOrderSteps.value.find((i) => i.isActive);
      return active?.stepNum ?? defaultLegalEntityOrderSteps[0].stepNum;
    });

    const getCurrentSteps = computed<
      Array<
        OrderStep & {
          state: {
            active: boolean;
            undone: boolean;
            done: boolean;
          };
        }
      >
    >(() => {
      const steps = isIndividual.value
        ? individualOrderSteps.value
        : legalEntityOrderSteps.value;

      const defaultSteps = isIndividual.value
        ? defaultIndividualOrderSteps
        : defaultLegalEntityOrderSteps;

      const activeStep =
        steps.find((s) => s.isActive)?.stepNum ?? defaultSteps[0].stepNum;

      return steps.map((step) => ({
        ...step,
        state: {
          active: step.stepNum === activeStep,
          undone: step.stepNum > activeStep,
          done: step.stepNum < activeStep,
        },
      }));
    });

    // actions
    function setIsIndividual(val: boolean) {
      isIndividual.value = val;
    }

    function setDefaultIndividualOrderSteps() {
      individualOrderSteps.value = [...defaultIndividualOrderSteps];
    }

    function setDefaultLegalEntityOrderSteps() {
      legalEntityOrderSteps.value = [...defaultLegalEntityOrderSteps];
    }

    function setIsShopInfoShow(val: boolean) {
      isShopInfoShow.value = val;
    }

    function setIsPhoneConfirmation(val: boolean) {
      isPhoneConfirmation.value = val;
    }

    return {
      // state
      isIndividual,
      individualOrderSteps,
      legalEntityOrderSteps,
      isShopInfoShow,
      isPhoneConfirmation,

      // getters
      getActiveIndividualOrderStep,
      getActiveLegalEntityOrderStep,
      getCurrentSteps,

      // actions
      setIsIndividual,
      setDefaultIndividualOrderSteps,
      setDefaultLegalEntityOrderSteps,
      setIsShopInfoShow,
      setIsPhoneConfirmation,
    };
  },
);
