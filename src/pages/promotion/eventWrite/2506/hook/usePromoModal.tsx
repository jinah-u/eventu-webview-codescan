import { eventUColor } from 'constants/colors';
import { useModal } from 'hooks';
import { PostMessageService } from 'services';

const usePromotionModal = (service: PostMessageService) => {
  const { openAlert, openConfirm } = useModal(service);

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

  const openConfirmApply = async (phoneNum: string) => {
    if (service.isWebView) {
      const result = await openConfirm({
        title: [
          {
            content: `미리 확인해주세요🖐️`,
          },
        ],
        description: [
          {
            content: `경품을 받으실 연락처를\n꼭! 확인하고 진행해주세요\n(연락처 : ${phoneNum})`,
            highlightWord: `(연락처 : ${phoneNum})`,
            highlightColor: eventUColor.red50,
          },
        ],
        btns: [
          { title: '연락처 변경', btnType: 'primaryOutline' },
          { title: '진행', btnType: 'primaryFilled' },
        ],
      });

      return result;
    } else {
      return window.confirm(
        `경품을 받으실 연락처를\n꼭! 확인하고 진행해주세요\n(연락처 : ${phoneNum})`,
      );
    }
  };

  const openApplySucceed = async () => {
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

  const openApplyFailedByQty = async () => {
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

  const openUnknownError = async () => {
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
    openConfirmApply,
    openApplySucceed,
    openApplyFailedByQty,
    openUnknownError,
  };
};
export default usePromotionModal;
