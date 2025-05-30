import { eventUColor } from 'constants/colors';
import { usePostMessage } from 'hooks';
import { PostMessageService } from 'services';
import { Modal } from 'types';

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
  const openAlert = async ({ title, description, btns, imgUrl }: Modal.AlertModalData) => {
    const result = await modal({
      modalType: 'alert',
      title,
      description,
      btns,
      imgUrl,
    });
    return result.payload.value ?? 'none';
  };
  const openConfirm = async ({ title, description, btns, imgUrl }: Modal.AlertModalData) => {
    const result = await modal({
      modalType: 'confirm',
      title,
      description,
      btns,
      imgUrl,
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
  const openTakePoint = async (takePointModalType: TakePointModalType, point?: number) => {
    const modalData: RequestTakePointModal = {
      attendance: {
        title: [{ content: '출석완료!' }],
        description: [{ content: `+${point}P` }, { content: '적립!' }, { content: 'coin1' }],
      },
      attendance3: {
        title: [{ content: '3회연속 출석완료!' }],
        description: [{ content: `+${point}P` }, { content: '적립!' }, { content: 'coin2' }],
      },
      attendance5: {
        title: [{ content: '5회연속 출석완료!' }],
        description: [{ content: `+${point}P` }, { content: '적립!' }, { content: 'coin3' }],
      },
      attendance7: {
        title: [{ content: '7회연속 출석완료!' }],
        description: [{ content: `+${point}P` }, { content: '적립!' }, { content: 'coin4' }],
      },
      eachMission: {
        title: [{ content: '오늘의 미션 추가 적립' }],
        description: [{ content: `+${point}P` }, { content: '적립!' }, { content: 'coin2' }],
      },
      missionAllComplete: {
        title: [{ content: '오늘의 미션 완료' }],
        description: [{ content: `+${point}P` }, { content: '적립!' }, { content: 'coin2' }],
      },
    };
    return await modal({
      modalType: 'point',
      btns: [{ title: '확인', btnType: 'primaryFilled' }],
      ...modalData[takePointModalType],
    });
  };
  const openApplyComplete = async () => {
    return await modal({
      modalType: 'apply-complete',
      title: [
        { content: '이벤트 응모 완료!' },
        {
          content: '다음달 이벤트U 앱 내에서\n 당첨 결과를 확인하세요!',
          fontSize: 14,
          fontWeight: 400,
        },
      ],
      description: [
        {
          content:
            '*당첨 결과를 꼭 확인하세요. 결과 확인 및 배송지 등 추가 정보 미입력 시 당첨이 취소될 수 있어요.\n',
          fontSize: 10,
          fontWeight: 400,
          color: eventUColor.black50,
        },
        {
          content:
            '*(주)데이터유니버스는 통신판매 당사자가 아닌 통신판매중개자로 입점 판매자가 등록한 상품정보 및 거래에 대해 일체 책임을 지지 않습니다.',
          fontSize: 10,
          fontWeight: 400,
          color: eventUColor.black50,
        },
      ],
      btns: [{ title: '확인', btnType: 'primaryFilled' }],
    });
  };
  const openExpiredContent = async () => {
    if (service.isWebView) {
      const result = await openAlert({
        title: [{ content: '만료된 콘텐츠는 열람이 불가합니다.' }],
        description: [],
        btns: [{ title: '확인', btnType: 'primaryFilled' }],
      });

      return result === 'pressConfirm';
    } else {
      window.alert('만료된 콘텐츠는 열람이 불가합니다.');
      return true;
    }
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
    openApplyComplete,
    openExpiredContent,
  };
};
export default useModal;
