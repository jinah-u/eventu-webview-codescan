import { styled } from '@mui/material';

const S = {
  Container: styled('div')(({ theme }) => ({
    padding: 20,
    backgroundColor: theme.palette.brand90.main,
  })),
  Text: styled('p')(({ theme }) => ({
    margin: 0,
    color: theme.palette.brand40.main,
    ...theme.typography.body3,
  })),
  Bold: styled('span')(({ theme }) => ({
    marginBottom: 4,
    color: theme.palette.brand40.main,
    ...theme.typography.body3B,
  })),
};

const Footer = () => {
  return (
    <S.Container>
      <S.Text>
        <S.Bold>안내사항</S.Bold>
        <br />
        ·5만원 초과 경품에 대한 제세공과금(22%)은 본인 부담이며 제세공과금 처리를 위해 신분증 사본
        등 개인 정보를 요청할 수 있습니다.
        <br />
        ·제세공과금 처리를 위한 서류 요청 후 기간 내에 회신이 없을 경우, 경품 지급이 불가합니다.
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
