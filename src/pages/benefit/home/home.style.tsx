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
export const HavePoint = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: '5px',
}));
export const HavePointBox = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '20px',
  borderRadius: '16px',
  backgroundColor: theme.palette.white.main,
  boxShadow: '0 0 4px 0 rgba(0, 0, 0, 0.1)',
  height: '104px',
}));
export const HavePointLabel = styled('div')(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  ...theme.typography.body2M,
  color: theme.palette.black70.main,
}));
export const HavePointValue = styled('div')(({ theme }) => ({
  ...theme.typography.number1B,
  lineHeight: '32px',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '4px',
}));
export const RechargeButtonLottieBox = styled('div')({
  display: 'flex',
  alignItems: 'center',
  flexDirection: 'column',
  marginBottom: 17,
});
export const RechargeButton = styled('button')(({ theme }) => ({
  display: 'flex',
  height: '40px',
  padding: '10px 14px',
  justifyContent: 'center',
  alignItems: 'center',
  borderRadius: '12px',
  background: 'linear-gradient(270deg, #476BD7 0%, #6331DC 100%)',
  border: 'none',
  outline: 'none',
  color: theme.palette.white.main,
  ...theme.typography.body2B,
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
  border-radius: 16px;
  display: flex;
  flex-flow: row nowrap;
  overflow: hidden;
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
