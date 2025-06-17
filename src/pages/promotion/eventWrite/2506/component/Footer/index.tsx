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
        ·이벤트 등록 후 검수 완료된 글이 5개를 달성할 경우 경품 지급 대상이 되며, 이벤트 페이지 내
        ‘지금 커피 받기’ 버튼을 클릭하여 경품을 수령할 수 있습니다.
        <br />
        ·이벤트와 관련 없는 내용을 작성하거나 부정확한 정보를 기재할 경우 당사 정책에 따라 등록한
        게시물이 삭제될 수 있으며, 삭제된 이벤트는 참여 건수로 인정되지 않습니다.
        <br />
        ·이벤트 등록 및 경품 현황은 실시간으로 업데이트되나, 당사 서비스 사정에 따라 지연이 발생할
        수 있습니다.
        <br />
        ·준비된 경품이 모두 소진될 경우, 이벤트 참여 및 경품 수령이 불가합니다. 미수령한 경품은 익월
        경품이 추가되는 경우에 한해 수령하실 수 있습니다.
        <br />
        ·본 프로모션은 당사 사정에 따라 사전 고지 없이 변경 및 종료될 수 있으며, 프로모션이 완전히
        종료된 후에는 경품 수령이 불가합니다.
        <br />
        ·유효기간 내에 사용되지 않은 쿠폰에 대해 환불 및 기간 연장이 불가합니다.
        <br />
        ·이벤트U 고객센터 1877-7331 (운영시간: 평일 09:00-18:00)
      </S.Text>
    </S.Container>
  );
};

export default Footer;
