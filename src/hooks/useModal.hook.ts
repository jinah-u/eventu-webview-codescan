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

  // 공통 모달 제스처 제어 함수
  const modalGestureControl = async (modalFn: () => Promise<any>) => {
    // 1. 앱에 제스처 차단 요청
    if (service.isWebView) {
      service.postMessage({ type: 'page-block', payload: {} });
    }

    const result = await modalFn();
    // 2. 모달이 닫히면 제스처 차단 해제 요청
    if (service.isWebView) {
      service.postMessage({ type: 'page-unblock', payload: {} });
    }
    return result;
  };
  const openAlert = async ({ title, description, btns, imgUrl }: Modal.AlertModalData) => {
    return await modalGestureControl(async () => {
      const result = await modal({
        modalType: 'alert',
        title,
        description,
        btns,
        imgUrl,
      });
      return result.payload.value ?? 'none';
    });
  };
  const openConfirm = async ({ title, description, btns, imgUrl }: Modal.AlertModalData) => {
    return await modalGestureControl(async () => {
      const result = await modal({
        modalType: 'confirm',
        title,
        description,
        btns,
        imgUrl,
      });
      return result.payload.value ?? 'none';
    });
  };
  const openConfirmWithoutGesture = async ({
    title,
    description,
    btns,
    imgUrl,
  }: Modal.AlertModalData) => {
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
    return await modalGestureControl(async () => {
      const result = await modal({
        modalType: 'select',
        selectOptions,
        selectedOption,
      });
      return result.payload.value ?? 'none';
    });
  };
  const openEvent = async ({ title, description, url }: Modal.EventModalData) => {
    return await modalGestureControl(async () => {
      const result = await modal({
        modalType: 'event',
        title,
        description,
        url,
      });
      return result.payload.value ?? 'none';
    });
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
    return await modalGestureControl(async () => {
      return await modal({
        modalType: 'point',
        btns: [{ title: '확인', btnType: 'primaryFilled' }],
        ...modalData[takePointModalType],
      });
    });
  };
  const openNoAd = async () => {
    return await modal({
      modalType: 'alert',
      title: [],
      description: [{ content: '현재 재생할 광고가 없습니다.\n잠시 후 다시 시도해주세요' }],
      btns: [{ title: '확인', btnType: 'primaryFilled' }],
    });
  };
  const openApplyComplete = async () => {
    return await modalGestureControl(async () => {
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
    });
  };
  const openExpiredContent = async () => {
    if (service.isWebView) {
      const result = await openAlert({
        title: [{ content: '만료된 콘텐츠는 열람이 불가합니다.' }],
        description: [],
        btns: [{ title: '확인', btnType: 'primaryFilled' }],
      });

      /**
       * openAlert에서 pressConfirm 돌아오지 않는 경우가 없을 것처럼 예상되지만,
       * postMessage의 messageStore 관련한 state 관리 버그 때문에(예상), result 없이 promise가 resolve되는 현상 있음.
       *
       * 예상치 못하게 promise가 resolve 되는 경우 다시 await 걸 수 있도록 재귀 호출. (임시방편 처리)
       */
      if (result === 'pressConfirm') {
        return true;
      } else {
        // return await openExpiredContent();
      }
    } else {
      window.alert('만료된 콘텐츠는 열람이 불가합니다.');
      return true;
    }
  };
  const openMarketingAgree = async () => {
    return await modalGestureControl(async () => {
      const result = await modal({
        modalType: 'marketing-agree',
        title: [],
        description: [],
        btns: [
          { title: '뒤로가기', btnType: 'primaryOutline' },
          { title: '참여하기', btnType: 'primaryFilled' },
        ],
      });
      return result.payload.value ?? 'none';
    });
  };
  return {
    openAlert,
    openConfirm,
    openConfirmWithoutGesture,
    openSelect,
    openEvent,
    openExit,
    openNotification,
    openAdvertise,
    openLuckPrize,
    openDatePicker,
    openTakePoint,
    openNoAd,
    openApplyComplete,
    openExpiredContent,
    openMarketingAgree,
  };
};
export default useModal;
