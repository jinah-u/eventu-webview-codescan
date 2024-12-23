import { styled } from '@mui/material';
import bellImage from 'assets/images/pages/mypage/interestBrandPrize/interest_brand_prize_bell.png';
import { ArrowIcon } from 'assets/icons/ArrowIcon';
import { EventUBtn } from '../../../../components';

const S = {
  Container: styled('div')(({ theme }) => ({
    backgroundColor: theme.palette.black2.main,
    padding: 20,
  })),
  ContentContainer: styled('div')`
    display: flex;
    justify-content: space-between;
    margin-bottom: 18px;
  `,
  DescContainer: styled('div')`
    display: flex;
    flex-direction: column;
  `,
  SubTitle: styled('span')(({ theme }) => ({
    ...theme.typography.body3,
    color: theme.palette.black50.main,
  })),
  Title: styled('span')(({ theme }) => ({
    ...theme.typography.body1B,
    color: theme.palette.black90.main,
  })),
  Image: styled('img')`
    width: 70px;
    height: 68px;
  `,
  Button: styled(EventUBtn)(({ theme }) => ({
    ...theme.typography.body2M,
    color: theme.palette.white.main,
    backgroundColor: theme.palette.brand50.main,
    width: '100%',
    borderRadius: 10,
    padding: '8px 16px',
    display: 'flex',
    gap: 8,
    height: '40px',
  })),
};

interface Props {
  onClickButton: () => unknown;
}
export const InterestBrandPrizeBanner = ({ onClickButton }: Props) => {
  return (
    <S.Container>
      <S.ContentContainer>
        <S.DescContainer>
          <S.SubTitle>(최대 5개)</S.SubTitle>
          <S.Title>
            관심 브랜드/경품은 이벤트가
            <br />
            등록되면 알림을 받아볼 수 있어요!
          </S.Title>
        </S.DescContainer>
        <S.Image src={bellImage} />
      </S.ContentContainer>
      <S.Button buttontype="primaryFilled" onClick={onClickButton}>
        관심경품 등록 <ArrowIcon tail width={14} height={14} />
      </S.Button>
    </S.Container>
  );
};
