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

  const openEvent1ApplySucceed = async () => {
    if (service.isWebView) {
      const result = await openAlert({
        title: [{ content: `응모 완료!` }],
        description: [
          {
            content: '당첨자는 개별 연락드리니\n내 정보를 꼭 확인해주세요',
          },
        ],
        btns: [{ title: '닫기', btnType: 'primaryFilled' }],
      });

      return result === 'pressConfirm';
    } else {
      window.alert(`응모 완료!`);
      return true;
    }
  };

  const openEvent1ApplyFailedByTicket = async (maxObtainableTicketCount: number) => {
    if (service.isWebView) {
      const result = await openConfirm({
        title: [{ content: `보유한 응모권이 없어요` }],
        description: [
          {
            content: `친구를 초대할 때마다\n응모권을 받을 수 있어요\n*1인 최대 ${maxObtainableTicketCount}개까지의 응모권만 받을 수 있어요`,
          },
        ],
        btns: [
          { title: '닫기', btnType: 'primaryOutline' },
          { title: '친구 초대', btnType: 'primaryFilled' },
        ],
      });

      return result === 'pressConfirm';
    } else {
      return window.confirm(`보유한 응모권이 없어요`);
    }
  };

  const openEvent2ApplyInfo = async ({
    maxApplicationCountPerMember,
    canWinningCount,
  }: {
    maxApplicationCountPerMember: number;
    canWinningCount: number;
  }) => {
    if (service.isWebView) {
      const result = await openConfirm({
        title: [
          {
            content: `받을 수 있는 경품 : ${canWinningCount}개`,
          },
        ],
        description: [
          {
            content: `‘설정’> ‘계정관리’ 에 등록된 휴대폰 번호로 쿠폰을 발송해드릴게요\n*1인 최대 ${maxApplicationCountPerMember}개까지의 쿠폰만 받을 수 있어요`,
          },
        ],
        btns: [
          { title: '닫기', btnType: 'primaryOutline' },
          { title: '받기', btnType: 'primaryFilled' },
        ],
      });

      return result === 'pressConfirm';
    } else {
      return window.confirm(`받을 수 있는 경품 : ${canWinningCount}개`);
    }
  };

  const openEvent2ApplySucceed = async (canWinningCount: number) => {
    if (service.isWebView) {
      const result = await openAlert({
        title: [
          {
            content: `경품 발송 완료!${canWinningCount >= 1 ? `\n(받을 수 있는 경품 : ${canWinningCount}개)` : ``}`,
          },
        ],
        description: [
          {
            content:
              '경품이 발송되었어요\n문자메시지를 확인해주세요\n(발송까지 시간이 소요될 수 있어요)',
          },
        ],
        btns: [{ title: '확인', btnType: 'primaryFilled' }],
      });
      return result === 'pressConfirm';
    } else {
      window.alert('경품 발송 완료!');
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

  const openConfirmMarketingPush = async () => {
    if (service.isWebView) {
      const result = await openConfirm({
        title: [{ content: '이벤트 소식과 혜택을 알림으로 받아보시겠어요?' }],
        description: [],
        btns: [
          { title: '취소', btnType: 'primaryOutline' },
          { title: '확인', btnType: 'primaryFilled' },
        ],
      });

      return result === 'pressConfirm';
    } else {
      window.alert('이벤트 소식과 혜택을 알림으로 받아보시겠어요?');
      return true;
    }
  };

  const openAlertMarketingPush = async () => {
    if (service.isWebView) {
      const result = await openAlert({
        title: [{ content: '이벤트 소식 알림이 설정되었습니다.' }],
        description: [],
        btns: [{ title: '확인', btnType: 'primaryFilled' }],
      });

      return result === 'pressConfirm';
    } else {
      window.alert('이벤트 소식 알림이 설정되었습니다.');
      return true;
    }
  };

  const openInviteCodeRegistered = async () => {
    if (service.isWebView) {
      const result = await openAlert({
        title: [{ content: '추천코드 입력 완료!' }],
        description: [
          {
            content: '응모권이 발급되었어요.\n지금 이벤트에 참여해보세요!',
          },
        ],
        btns: [{ title: '확인', btnType: 'primaryFilled' }],
      });

      return result === 'pressConfirm';
    } else {
      window.alert('추천코드 입력 완료!');
      return true;
    }
  };

  return {
    openPromotionEnded,
    openEvent1ApplySucceed,
    openEvent1ApplyFailedByTicket,
    openEvent2ApplyInfo,
    openEvent2ApplySucceed,
    openAlertUnknownError,
    openConfirmMarketingPush,
    openAlertMarketingPush,
    openInviteCodeRegistered,
  };
};
export default usePromotionModal;
