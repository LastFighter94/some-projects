import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export const useAuthModalStore = defineStore('authModal', () => {
  // state
  const isShowMobilePreLogic = ref(false);
  const isShowAuthLogic = ref(false);
  const isShowPhoneAuthModal = ref(false);
  const isShowPhoneConfirmModal = ref(false);
  const isShowEmailAuthModal = ref(false);
  const isShowRecoverPasswordModalStepOne = ref(false);
  const isShowRecoverPasswordModalStepTwo = ref(false);
  const isShowRecoverPasswordModalStepThree = ref(false);

  // getters
  const isShowPswRecoverModal = computed(
    () =>
      isShowRecoverPasswordModalStepOne.value ||
      isShowRecoverPasswordModalStepTwo.value ||
      isShowRecoverPasswordModalStepThree.value,
  );

  // actions
  function setIsShowMobilePreLogic(isShow: boolean) {
    isShowMobilePreLogic.value = isShow;
  }

  function setIsShowAuthLogic(isShow: boolean) {
    isShowAuthLogic.value = isShow;
  }

  function setIsShowPhoneAuthModal(isShow: boolean) {
    isShowPhoneAuthModal.value = isShow;
  }

  function setIsShowPhoneConfirmModal(isShow: boolean) {
    isShowPhoneConfirmModal.value = isShow;
  }

  function setIsShowEmailAuthModal(isShow: boolean) {
    isShowEmailAuthModal.value = isShow;
  }

  function setIsShowRecoverPasswordModalStepOne(isShow: boolean) {
    isShowRecoverPasswordModalStepOne.value = isShow;
  }

  function setIsShowRecoverPasswordModalStepTwo(isShow: boolean) {
    isShowRecoverPasswordModalStepTwo.value = isShow;
  }

  function setIsShowRecoverPasswordModalStepThree(isShow: boolean) {
    isShowRecoverPasswordModalStepThree.value = isShow;
  }

  function closeAuthModals() {
    isShowMobilePreLogic.value = false;
    isShowAuthLogic.value = false;
    isShowPhoneAuthModal.value = false;
    isShowPhoneConfirmModal.value = false;
    isShowEmailAuthModal.value = false;
    isShowRecoverPasswordModalStepOne.value = false;
    isShowRecoverPasswordModalStepTwo.value = false;
    isShowRecoverPasswordModalStepThree.value = false;
  }

  return {
    // state
    isShowMobilePreLogic,
    isShowAuthLogic,
    isShowPhoneAuthModal,
    isShowPhoneConfirmModal,
    isShowEmailAuthModal,
    isShowRecoverPasswordModalStepOne,
    isShowRecoverPasswordModalStepTwo,
    isShowRecoverPasswordModalStepThree,

    // getters
    isShowPswRecoverModal,

    // actions
    setIsShowMobilePreLogic,
    setIsShowAuthLogic,
    setIsShowPhoneAuthModal,
    setIsShowPhoneConfirmModal,
    setIsShowEmailAuthModal,
    setIsShowRecoverPasswordModalStepOne,
    setIsShowRecoverPasswordModalStepTwo,
    setIsShowRecoverPasswordModalStepThree,
    closeAuthModals,
  };
});
