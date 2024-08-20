import { eventUColor } from './colors';

export const MODAL = {
  APPLY_COMPLETE_DESC: [
    {
      content: '이벤트U 카카오 채널을 통해\n' + '당첨 결과를 알려드릴게요!',
      color: eventUColor.black90,
      fontFamily: 'Noto Sans KR',
      fontSize: '16px',
      fontStyle: 'normal',
      fontWeight: 400,
      lineHeight: '24px',
    },
    {
      content:
        '당첨 결과를 꼭 확인하세요.\n' +
        '결과 확인 및 배송지 등 추가 정보 미입력\n' +
        '시 당첨이 취소될 수 있어요.',
      color: eventUColor.red50,
      fontFamily: 'Noto Sans KR',
      fontSize: '14px',
      fontStyle: 'normal',
      fontWeight: 400,
      lineHeight: '24ps',
    },
  ],
  APPLY_CONFIRM_NOT_WINNING_DESC: [
    { content: '이번달 월간 이벤트 당첨을 노려보세요!' },
    { content: '* 응모한 이벤트의 당첨 결과를 꼭 확인해주세요', color: eventUColor.red50 },
  ],
  APPLY_CONFIRM_WINNING_DESC: [
    { content: '이번달 월간 이벤트 당첨을 노려보세요!' },
    { content: '* 응모한 이벤트의 당첨 결과를 꼭 확인해주세요', color: eventUColor.red50 },
  ],
};
