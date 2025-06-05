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

  const openPromo2ApplySucceed = async () => {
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

  const openPromo2ApplyFailedByTicket = async (maxObtainableTicketCount: number) => {
    if (service.isWebView) {
      const result = await openAlert({
        title: [{ content: `보유한 응모권이 없어요` }],
        description: [
          {
            content: `친구를 초대할 때마다\n응모권을 받을 수 있어요\n*1인 최대 ${maxObtainableTicketCount}개까지의 응모권만 받을 수 있어요`,
          },
        ],
        btns: [{ title: '친구 초대하기', btnType: 'primaryFilled' }],
      });

      return result === 'pressConfirm';
    } else {
      window.alert(`보유한 응모권이 없어요`);
      return true;
    }
  };

  const openPromo3ApplyInfo = async ({
    maxApplicationCountPerMember,
    canWinningCount,
  }: {
    maxApplicationCountPerMember: number;
    canWinningCount: number;
  }) => {
    if (service.isWebView) {
      const result = await openAlert({
        title: [
          {
            content: `${canWinningCount > 1 ? `` : `내가 `}받을 수 있는 경품 : ${canWinningCount}개`,
          },
        ],
        description: [
          {
            content: `‘설정’> ‘계정관리’ 에 등록된 휴대폰 번호로 쿠폰을 발송해드릴게요\n*1인 최대 ${maxApplicationCountPerMember}개까지의 쿠폰만 받을 수 있어요`,
          },
        ],
        btns: [{ title: '확인', btnType: 'primaryFilled' }],
      });

      return result === 'pressConfirm';
    } else {
      window.alert(`내가 받을 수 있는 경품 : ${canWinningCount}개`);
      return true;
    }
  };

  const openPromo3ApplySucceed = async (canWinningCount: number) => {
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
    openPromo1ApplySucceed,
    openPromo1ApplyFailedByQty,
    openPromo2ApplySucceed,
    openPromo2ApplyFailedByTicket,
    openPromo3ApplyInfo,
    openPromo3ApplySucceed,
    openAlertUnknownError,
    openConfirmMarketingPush,
    openAlertMarketingPush,
    openInviteCodeRegistered,
  };
};
export default usePromotionModal;
