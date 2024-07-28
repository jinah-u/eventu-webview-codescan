import { usePostMessage } from 'hooks';
import { PostMessageService } from 'services';
import { eventUColor } from '../constants/colors';

export type TakePointModalType =
  | 'attendance'
  | 'attendance3'
  | 'attendance5'
  | 'attendance7'
  | 'eachMission'
  | 'missionAllComplete';
export interface TakePointModalData {
  title: Modal.DescriptionType[];
  description: Modal.DescriptionType[];
}
export type RequestTakePointModal = Record<TakePointModalType, TakePointModalData>;

const useModal = (service: PostMessageService) => {
  const { modal } = usePostMessage(service);
  const openAlert = async ({ title, description, btns }: Modal.AlertModalData) => {
    /*description.map(item => {
      if (!item.fontWeight) item.fontWeight = '700';
      if (!item.fontSize) item.fontSize = '18px';
      if (!item.color) item.color = 'eventUColor.black90';
      if (!item.fontFamily) item.fontFamily = 'Noto Sans KR';
    });*/
    const result = await modal({
      modalType: 'alert',
      title,
      description,
      btns,
    });
    return result.payload.value ?? 'none';
  };
  const openConfirm = async ({ title, description, btns }: Modal.AlertModalData) => {
    /*description.map(item => {
      if (!item.fontWeight) item.fontWeight = '700';
      if (!item.fontSize) item.fontSize = '18px';
      if (!item.color) item.color = 'eventUColor.black90';
      if (!item.fontFamily) item.fontFamily = 'Noto Sans KR';
    });*/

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
  const openTakePoint = async (takePointModalType: TakePointModalType) => {
    const modalData: RequestTakePointModal = {
      attendance: {
        title: [{ content: '출석완료!' }],
        description: [{ content: '+5P' }, { content: '적립!' }, { content: 'coin1' }],
      },
      attendance3: {
        title: [{ content: '3회연속 출석완료!' }],
        description: [{ content: '+20P' }, { content: '적립!' }, { content: 'coin2' }],
      },
      attendance5: {
        title: [{ content: '5회연속 출석완료!' }],
        description: [{ content: '+50P' }, { content: '적립!' }, { content: 'coin3' }],
      },
      attendance7: {
        title: [{ content: '7회연속 출석완료!' }],
        description: [{ content: '+100P' }, { content: '적립!' }, { content: 'coin4' }],
      },
      eachMission: {
        title: [{ content: '오늘의 미션 추가 적립' }],
        description: [{ content: '+20P' }, { content: '적립!' }, { content: 'coin2' }],
      },
      missionAllComplete: {
        title: [{ content: '오늘의 미션 추가 적립' }],
        description: [{ content: '+50P' }, { content: '적립!' }, { content: 'coin2' }],
      },
    };
    return await modal({
      modalType: 'point',
      btns: [{ title: '확인', btnType: 'primaryFilled' }],
      ...modalData[takePointModalType],
    });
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
    openTakePoint,
  };
};
export default useModal;
