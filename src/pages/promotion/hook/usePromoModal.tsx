import { useModal } from 'hooks';
import { PostMessageService } from 'services';

const usePromotionModal = (service: PostMessageService) => {
  const { openAlert } = useModal(service);

  const openPromotionEnded = async () => {
    if (service.isWebView) {
      const result = await openAlert({
        title: [{ content: '종료된 이벤트입니다' }],
        description: [],
        btns: [{ title: '확인', btnType: 'primaryFilled' }],
      });

      return result === 'pressConfirm';
    } else {
      window.alert('종료된 이벤트입니다');
      return true;
    }
  };

  const openPromo1ApplySucceed = async () => {
    if (service.isWebView) {
      const result = await openAlert({
        title: [{ content: '커피 제작 성공!' }],
        description: [
          {
            content:
              "'설정'> '계정관리' 에 등록된 휴대폰 번호로 쿠폰을 문자로 발송해드릴게요\n(발송에 시간이 소요될 수 있어요)",
          },
        ],
        btns: [{ title: '확인', btnType: 'primaryFilled' }],
      });

      return result === 'pressConfirm';
    } else {
      window.alert(
        "'설정'> '계정관리' 에 등록된 휴대폰 번호로 쿠폰을 문자로 발송해드릴게요\n(발송에 시간이 소요될 수 있어요)",
      );
      return true;
    }
  };

  const openPromo1ApplyFailedByQty = async () => {
    if (service.isWebView) {
      const result = await openAlert({
        title: [{ content: '커피 소진 안내' }],
        description: [
          {
            content:
              '이번 달 커피 재고가 모두 소진되었어요\n다음 달에 커피 받기를 다시 시도해주세요.',
          },
        ],
        btns: [{ title: '확인', btnType: 'primaryFilled' }],
      });

      return result === 'pressConfirm';
    } else {
      window.alert(
        '이번 달 커피 재고가 모두 소진되었어요\n다음 달에 커피 받기를 다시 시도해주세요.',
      );
      return true;
    }
  };

  const openAlertUnknownError = async () => {
    if (service.isWebView) {
      const result = await openAlert({
        title: [{ content: '알 수 없는 오류로 응모에 실패했습니다.' }],
        description: [],
        btns: [{ title: '확인', btnType: 'primaryFilled' }],
      });

      return result === 'pressConfirm';
    } else {
      window.alert('알 수 없는 오류로 응모에 실패했습니다.');
      return true;
    }
  };

  return {
    openPromotionEnded,
    openPromo1ApplySucceed,
    openPromo1ApplyFailedByQty,
    openAlertUnknownError,
  };
};
export default usePromotionModal;
