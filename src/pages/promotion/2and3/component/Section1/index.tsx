import { PurpleChip, RedChip, YellowChip } from 'pages/promotion/component/chips/PromotionChips';
import giftSrc from 'assets/images/pages/promotion/2and3/gift_1.png';
import * as S from './index.style';
import BlackBtn from 'pages/promotion/component/inputs/BlackBtn';

const Section1 = () => {
  return (
    <S.Container>
      <div style={{ textAlign: 'center', marginBottom: 20 }}>
        <div style={{ marginBottom: 14 }}>
          <YellowChip>EVENT 1</YellowChip>
        </div>
        <S.Title>
          친구 초대하고
          <br />
          <RedChip>100만원 상품권</RedChip> 받아가세요
        </S.Title>
      </div>
      <S.Card>
        <S.GiftCard>
          <S.GiftImage src={giftSrc} />
          <PurpleChip>1명</PurpleChip>
        </S.GiftCard>
        <S.GiftText>백화점 상품권 100만원</S.GiftText>
        <BlackBtn>응모하기</BlackBtn>
      </S.Card>
    </S.Container>
  );
};

export default Section1;
