import { styled } from '@mui/material';

const S = {
  Container: styled('div')({
    display: 'flex',
    padding: '0 20px 100px 20px',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'flex-start',
    background: '#191923',
  }),
  Text: styled('p')(({ theme }) => ({
    margin: 0,
    color: theme.palette.black8.main,
    fontFamily: '"Noto Sans KR"',
    fontSize: '11px',
    fontStyle: 'normal',
    fontWeight: 400,
    lineHeight: '18px',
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
        ·프로모션별 유의사항은 해당 이벤트 페이지 내에서 확인할 수 있습니다.
        <br />
        ·앱 삭제 혹은 서비스 탈퇴 시 참여 대상에서 제외됩니다.
        <br />
        ·당첨자는 앱 푸시 또는 MMS를 통해 고지되며, 사용자 환경 등에 따라 알림이 누락되는 경우
        당사는 별도 책임을 지지 않습니다.
        <br />
        ·당첨자가 당첨을 거부하거나 부정 참여한 경우 당첨은 취소되며, 재당첨은 진행되지 않습니다.
        <br />
        ·당첨자와 경품 수령자는 동일해야 하며 경품은 다른 경품으로 변경 및 환불, 양도가 불가합니다.
        <br />
        ·유효기간 내에 사용되지 않은 쿠폰에 대해 환불 및 기간 연장이 불가합니다.
        <br />
        ·해당 프로모션은 당사 사정에 따라 사전 고지 없이 변경 및 종료될 수 있습니다.
        <br />
        ·이벤트U 고객센터 1877-7331 (운영시간: 평일 09:00-18:00)
      </S.Text>
    </S.Container>
  );
};

export default Footer;
