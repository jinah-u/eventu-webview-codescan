import { styled } from '@mui/material';

const S = {
  Container: styled('div')(({ theme }) => ({
    padding: 20,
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
        ·이벤트 등록 후 검수 완료된 글이 5개일 경우 경품 지급 대상이 되며, 이벤트 페이지에서 경품을
        직접 수령할 수 있습니다.
        <br />
        ·미션을 완료하여 경품 수령 대상인 경우 앱 푸시를 통해 고지되며, 사용자 환경 등에 따라 알림이
        누락되는 경우 당사는 별도 책임을 지지 않습니다.
        <br />
        ·이벤트 등록 및 경품 지급 현황은 실시간 업데이트되며, 당사 서비스 사정에 따라 지연이 발생할
        수 있습니다.
        <br />
        ·해당 프로모션은 당사 사정에 따라 사전 고지 없이 변경 및 종료될 수 있습니다.
        <br />
        ·유효기간 내에 사용되지 않은 쿠폰에 대해 환불 및 기간 연장이 불가합니다.
        <br />
        ·이벤트U 고객센터 1213-1231 (운영시간: 평일 09:00-18:00)
      </S.Text>
    </S.Container>
  );
};

export default Footer;
