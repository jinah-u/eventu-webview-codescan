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
  Bold: styled('div')(({ theme }) => ({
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
        ·캐스퍼 경품에 대한 제세 공과금은 본인 부담이며 제세공과금 처리를 위해 주민등록증 사본 등
        개인 정보를 요청할 수 있습니다.
        <br /> 캐스퍼 경품은 제세공과금 납부 완료 확인 후 지급됩니다.
        <br />
        ·해당 프로모션은 당사 사정에 따라 사전 고지 없이 변경 및 종료될 수 있습니다.
        <br />
        ·초대 코드는 신규 가입 시 1회만 등록 가능하며, ~~~~ ·스타벅스 아메리카노 쿠폰은 현금 교환 및
        타인 양도가 불가하며, 유효기간 내에 사용되지 않은 쿠폰에 대해 환불 및 기간 연장이
        불가합니다.
        <br />
        ·이벤트U 고객센터 1213-1231 (운영시간: 평일 09:00-18:00)
      </S.Text>
    </S.Container>
  );
};

export default Footer;
