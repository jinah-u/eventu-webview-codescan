import {
  RedChip,
  TransparentChip,
  YellowChip,
} from 'pages/promotion/component/chips/PromotionChips';
import * as S from './index.style';
import giftSrc from 'assets/images/pages/promotion/2and3/gift_2.png';
import flagSrc from 'assets/images/pages/promotion/2and3/ic_flag.png';
import BlackBtn from 'pages/promotion/component/inputs/BlackBtn';
import DottedProgressBar from 'components/progressBar/DottedProgressBar';

const Section2 = () => {
  return (
    <S.Container>
      <div style={{ textAlign: 'center', marginBottom: 20 }}>
        <div style={{ marginBottom: 14 }}>
          <YellowChip>EVENT 2</YellowChip>
        </div>
        <S.Title>
          <RedChip>5명</RedChip> 초대하면 <S.TitleUnderline>100%</S.TitleUnderline>
          당첨
        </S.Title>
      </div>
      <S.Card>
        <S.GiftCard>
          <S.GiftImage src={giftSrc} />
          <TransparentChip>9,999개 남음</TransparentChip>
        </S.GiftCard>
        <S.GiftText>경품 달성 현황</S.GiftText>
        <DottedProgressBar
          trackSize={5}
          currentCheckpoint={0}
          renderCheckpoint={index => (
            <S.CheckpointText key={index}>
              {index === 0 ? <S.FlagIcon src={flagSrc} /> : index + '명'}
            </S.CheckpointText>
          )}
        />
        <BlackBtn>100% 당첨 경품 받기</BlackBtn>
      </S.Card>
    </S.Container>
  );
};

export default Section2;
