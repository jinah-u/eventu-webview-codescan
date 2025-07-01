import { styled } from '@mui/material';

const S = {
  Container: styled('div')(({ theme }) => ({
    padding: 20,
    backgroundColor: 'rgba(0, 40, 129, 1)',
  })),
  Text: styled('p')(({ theme }) => ({
    margin: 0,
    color: theme.palette.black8.main,
    ...theme.typography.body3,
  })),
  Bold: styled('span')(({ theme }) => ({
    marginBottom: 4,
    color: theme.palette.black8.main,
    ...theme.typography.body3B,
  })),
};

const Footer = () => {
  return (
    <S.Container>
      <S.Text>
        <S.Bold>안내사항</S.Bold>
        <br />
        ·EVENT1 응모권은 친구가 추천코드 입력 완료 시 획득할 수 있으며, 응모 횟수가 많을 수록 당첨
        확률이 높아집니다.
        <br />
        ·EVENT1 응모권 및 EVENT2 달성현황은 매월 1일 초기화되며, 당월 말일까지 사용되지 않은
        응모권은 모두 소멸됩니다.
        <br />
        ·당첨자는 앱 푸시 및 MMS를 통해 고지되며, 사용자 환경 등에 따라 알림이 누락되는 경우 당사는
        별도 책임을 지지 않습니다.
        <br />
        ·당첨자가 개인정보수집 및 서류 제출 거부 혹은 당첨을 거부하거나 부정 참여한 경우 당첨은
        취소되며, 재당첨은 진행되지 않습니다.
        <br />
        ·당첨자와 경품 수령자는 동일해야 하며 경품은 다른 경품으로 변경 및 환불, 양도가 불가합니다.
        <br />
        ·이벤트 기간 내 이벤트 페이지에서 추천코드를 정확히 입력하여야 하며, 추천코드 오입력으로
        인한 보상은 제공되지 않습니다.
        <br />
        ·다른 유저가 이미 초대한 친구를 초대할 경우, 친구 초대로 인정되지 않습니다.
        <br />
        ·응모권 발급 및 친구 초대 현황은 실시간 업데이트되며, 당사 서비스 사정에 따라 지연이 발생할
        수 있습니다.
        <br />
        ·친구 초대는 본인인증 후 가입 완료한 유저 대상이므로 탈퇴 후 재가입하더라도 응모권 및
        리워드는 중복 지급되지 않습니다.
        <br />
        ·유효기간 내에 사용되지 않은 쿠폰에 대해 환불 및 기간 연장이 불가합니다.
        <br />
        ·응모권 및 100% 경품은 1인당 정해진 수량 내에서 지급되며, 경품 소진 시 이벤트가 조기 종료될
        수 있습니다.
        <br />
        ·프로모션이 완전히 종료된 후에는 응모권 및 100% 경품 수령이 불가합니다.
        <br />
        ·해당 프로모션은 당사 사정에 따라 사전 고지 없이 변경 및 종료될 수 있습니다.
        <br />
        ·이벤트U 고객센터 1877-7331 (운영시간: 평일 09:00-18:00)
      </S.Text>
    </S.Container>
  );
};

export default Footer;
