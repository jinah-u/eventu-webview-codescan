import { usePostMessage } from 'hooks';
import { PostMessageService } from 'services';

const useModal = (service: PostMessageService) => {
  const { modal } = usePostMessage(service);
  const openAlert = async ({ title, description, btns }: Modal.AlertModalData) => {
    const result = await modal({
      modalType: 'alert',
      title,
      description,
      btns,
    });
    return result.payload.value ?? 'none';
  };
  const openConfirm = async ({ title, description, btns }: Modal.AlertModalData) => {
    const result = await modal({
      modalType: 'confirm',
      title,
      description,
      btns,
    });
    return result.payload.value ?? 'none';
  };
  const openSelect = async ({ selectOptions, selectedOption }: Modal.SelectModalData) => {
    const result = await modal({
      modalType: 'select',
      selectOptions,
      selectedOption,
    });
    return result.payload.value ?? 'none';
  };
  const openEvent = async ({ title, description, url }: Modal.EventModalData) => {
    const result = await modal({
      modalType: 'event',
      title,
      description,
      url,
    });
    return result.payload.value ?? 'none';
  };
  const openExit = async ({ title, description, btns }: Modal.ExitModalData) => {
    const result = await modal({
      modalType: 'exit',
      title,
      description,
      btns,
    });
    return result.payload.value ?? 'none';
  };
  const openNotification = async ({
    title,
    description,
    mainImg,
    btns,
  }: Modal.NotificationModalData) => {
    const result = await modal({
      modalType: 'notification',
      title,
      description,
      mainImg,
      btns,
    });
    return result.payload.value ?? 'none';
  };
  const openAdvertise = async ({ bannerList, btns }: Modal.AdvertiseModalData) => {
    const result = await modal({
      modalType: 'advertise',
      bannerList,
      btns,
    });
    return result.payload.value ?? 'none';
  };
  const openLuckPrize = async ({ title, luckyPrize }: Modal.LuckyPrizeModalData) => {
    const result = await modal({
      modalType: 'lucky-prize',
      title,
      luckyPrize,
    });
    return result.payload.luckyPrize ?? 'none';
  };
  const openDatePicker = async (datePickerProps: Modal.DatePickerModalData) => {
    const result = await modal({
      modalType: 'date-picker',
      ...datePickerProps,
    });
    return result.payload.value ?? 'none';
  };
  return {
    openAlert,
    openConfirm,
    openSelect,
    openEvent,
    openExit,
    openNotification,
    openAdvertise,
    openLuckPrize,
    openDatePicker,
  };
};
export default useModal;
