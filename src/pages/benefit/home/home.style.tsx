import { styled } from '@mui/material';
import { ReactComponent as RightArrowIcon } from 'assets/icons/benefit_mission_right_arrow.svg';
import { eventUColor } from '../../../constants/colors';
import giftbox from 'assets/images/pages/benefit/item_giftbox.png';
export const BenefitContainer = styled('div')({
  minHeight: '100dvh',
  backgroundColor: '#fafafa',
});
export const Container = styled('div')(() => ({
  display: 'flex',
  flexFlow: 'column',
  gap: '20px',
  padding: '20px 20px 20px 20px',
}));
export const HavePointBox = styled('div')(({ theme }) => ({
  display: 'flex',
  flexFlow: 'row nowrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '20px',
  borderRadius: '16px',
  backgroundColor: theme.palette.white.main,
  boxShadow: '0 0 4px 0 rgba(0, 0, 0, 0.1)',
}));
export const HavePointLabel = styled('span')(({ theme }) => ({
  ...theme.typography.body1,
  color: theme.palette.black60.main,
}));
export const HavePointValue = styled('span')(({ theme }) => ({
  ...theme.typography.subHeadingB,
  color: theme.palette.black100.main,
}));

export const LuckyPrizeContainer = styled('div')`
  display: flex;
  flex-flow: column;
  gap: 16px;
  padding: 20px 20px 24px 20px;
  border-radius: 16px;
  background-color: ${({ theme }) => theme.palette.white.main};
  box-shadow: 0 0 4px 0 rgba(0, 0, 0, 0.1);
`;
export const LuckyPrizeInner = styled('div')`
  display: flex;
  flex-flow: row nowrap;
  align-items: center;
  justify-content: space-between;
`;
export const LuckyPrizeDescContainer = styled('div')`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;
export const LuckyPrizeTitle = styled('span')(({ theme }) => ({
  ...theme.typography.body1B,
  color: eventUColor.brand50,
}));
export const LuckyPrizeSubTitle = styled('span')(({ theme }) => ({
  ...theme.typography.body1,
  color: eventUColor.brand90,
}));
export const LuckyPrizeIcon = styled('div')`
  width: 50px;
  height: 50px;
  background: url(${giftbox}) no-repeat;
  background-size: cover;
`;
export const ArrowIcon = RightArrowIcon;
export const ListHeader = styled('div')(({ theme }) => ({
  ...theme.typography.body2M,
  color: theme.palette.black50.main,
  marginBottom: 28,
}));
export const MenuList = styled('div')`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding: 20px;
  border-radius: 16px;
  background-color: ${({ theme }) => theme.palette.white.main};
  box-shadow: 0 0 4px 0 rgba(0, 0, 0, 0.1);
`;
export const LabelItemImg = styled('div')`
  width: 54px;
  height: 54px;
  background-color: ${({ theme }) => theme.palette.black2.main};
  border-radius: 16px;
  display: flex;
  flex-flow: row nowrap;
  align-items: center;
  justify-content: center;
  > img {
    width: 36px;
    height: 36px;
  }
`;

export const ListItemBox = styled('button')(() => ({
  display: 'grid',
  gridTemplateColumns: '54px auto 16px',
  alignItems: 'center',
  gap: 16,
  background: 'none',
  border: 'none',
  textAlign: 'left',
  padding: 0,
}));
export const ItemDescBox = styled('div')(() => ({
  display: 'flex',
  flexDirection: 'column',
  gap: 4,
}));
export const TopDesc = styled('span')(({ theme }) => ({
  color: theme.palette.black90.main,
  fontFamily: 'Noto Sans KR',
  fontSize: '16px',
  fontStyle: 'normal',
  fontWeight: '500',
  lineHeight: '24px',
}));
export const BottomDesc = styled('div')(({ theme }) => ({
  ...theme.typography.body2,
  color: theme.palette.black50.main,
}));
export const BannerContainer = styled('div')(({ theme }) => ({ padding: 20 }));
