import { useModal } from 'hooks';
import { PostMessageService } from 'services';

const usePromotionModal = (service: PostMessageService) => {
  const { openAlert } = useModal(service);

  const openAlertPromotionEnded = async () => {
    if (service.isWebView) {
      const result = await openAlert({
        title: [],
        description: [{ content: '종료된 이벤트입니다' }],
        btns: [{ title: '확인', btnType: 'primaryFilled' }],
      });

      return result === 'pressConfirm';
    } else {
      window.alert('종료된 이벤트입니다');
      return true;
    }
  };

  const openAlertApplySucceed = async () => {
    if (service.isWebView) {
      const result = await openAlert({
        title: [{ content: '커피 제작 성공!' }],
        description: [
          {
            content:
              "'설정'> '계정관리' 에 등록된 휴대폰 번호로 쿠폰을 발송해드릴게요\n(문자메시지를 확인해주세요)",
          },
        ],
        btns: [{ title: '확인', btnType: 'primaryFilled' }],
      });

      return result === 'pressConfirm';
    } else {
      window.alert(
        "'설정'> '계정관리' 에 등록된 휴대폰 번호로 쿠폰을 발송해드릴게요\n(문자메시지를 확인해주세요)",
      );
      return true;
    }
  };

  const openAlertApplyFailedByQty = async () => {
    if (service.isWebView) {
      const result = await openAlert({
        title: [{ content: '커피 제작 실패' }],
        description: [{ content: '아쉽게도 커피 잔여 수령이\n모두 소진되었어요' }],
        btns: [{ title: '확인', btnType: 'primaryFilled' }],
      });

      return result === 'pressConfirm';
    } else {
      window.alert('아쉽게도 커피 잔여 수령이\n모두 소진되었어요');
      return true;
    }
  };

  const openAlertUnknownError = async () => {
    if (service.isWebView) {
      const result = await openAlert({
        title: [{ content: '' }],
        description: [{ content: '알 수 없는 오류로 응모에 실패했습니다.' }],
        btns: [{ title: '확인', btnType: 'primaryFilled' }],
      });

      return result === 'pressConfirm';
    } else {
      window.alert('알 수 없는 오류로 응모에 실패했습니다.');
      return true;
    }
  };

  return {
    openAlertPromotionEnded,
    openAlertApplySucceed,
    openAlertApplyFailedByQty,
    openAlertUnknownError,
  };
};
export default usePromotionModal;
