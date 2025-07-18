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

  const openEvent1ConfirmApply = async (phoneNum: string) => {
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

  const openEvent1NoTicket = async (maxObtainableTicketCount: number) => {
    if (service.isWebView) {
      const result = await openConfirm({
        title: [{ content: `보유한 응모권이 없어요` }],
        description: [
          {
            content: `친구가 초대를 수락할 때마다\n응모권을 받을 수 있어요\n(최대 ${maxObtainableTicketCount.toLocaleString()}개)`,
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

  const openEvent1Winner = async () => {
    if (service.isWebView) {
      const result = await openAlert({
        title: [{ content: `🎉 당첨을 축하합니다!` }],
        description: [
          {
            content: '3일 이내에 경품이 발송될 예정입니다.\n문자메시지를 통해 경품을 확인해주세요',
          },
        ],
        btns: [{ title: '확인', btnType: 'primaryFilled' }],
      });

      return result === 'pressConfirm';
    } else {
      window.alert(`3일 이내에 경품이 발송될 예정입니다.\n문자메시지를 통해 경품을 확인해주세요`);
      return true;
    }
  };

  const openEvent1NotWinner = async () => {
    if (service.isWebView) {
      const result = await openConfirm({
        title: [{ content: `아쉽지만 당첨되지 않았어요` }],
        description: [
          {
            content: '새로운 친구가 초대를 수락하면 다시 한 번 응모 기회가 생겨요',
          },
        ],
        btns: [
          { title: '닫기', btnType: 'primaryOutline' },
          { title: '친구 초대', btnType: 'primaryFilled' },
        ],
      });

      return result === 'pressConfirm';
    } else {
      window.alert(`아쉽지만 당첨되지 않았어요`);
      return true;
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
            content: `내가 받을 수 있는 경품 : ${canWinningCount.toLocaleString()}개`,
          },
        ],
        description: [
          {
            content: `‘설정’> ‘계정관리’ 에 등록된 휴대폰 번호로 쿠폰을 발송해드릴게요\n*1인 최대 ${maxApplicationCountPerMember.toLocaleString()}개까지의 쿠폰만 받을 수 있어요`,
          },
        ],
        btns: [
          { title: '닫기', btnType: 'primaryOutline' },
          { title: '받기', btnType: 'primaryFilled' },
        ],
      });

      return result === 'pressConfirm';
    } else {
      return window.confirm(`내가 받을 수 있는 경품 : ${canWinningCount}개`);
    }
  };

  const openEvent2ApplySucceed = async () => {
    if (service.isWebView) {
      const result = await openAlert({
        title: [
          {
            content: `경품 발송 완료!`,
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
    openEvent1NoTicket,
    openEvent1ConfirmApply,
    openEvent1Winner,
    openEvent1NotWinner,
    openEvent2ApplyInfo,
    openEvent2ApplySucceed,
    openAlertUnknownError,
    openConfirmMarketingPush,
    openAlertMarketingPush,
    openInviteCodeRegistered,
  };
};
export default usePromotionModal;
