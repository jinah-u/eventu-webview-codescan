import { styled } from '@mui/material';
import { ReactComponent as RightArrowIcon } from 'assets/icons/benefit_mission_right_arrow.svg';
import btnBg from 'assets/images/pages/benefit/lucky_prize_bg.png';
import { eventUColor } from '../../../constants/colors';

export const BenefitContainer = styled('div')({
  minHeight: '101vh',
});
export const Container = styled('div')(() => ({ padding: '0 20px' }));
export const HavePointBox = styled('div')(() => ({
  padding: '20px 0',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
}));
export const HavePointLabel = styled('span')(({ theme }) => ({
  ...theme.typography.body1,
  color: theme.palette.black60.main,
}));
export const HavePointValue = styled('span')(({ theme }) => ({
  ...theme.typography.subHeadingB,
  color: theme.palette.black100.main,
}));
export const LuckyPrizeButton = styled('button')(({ theme }) => ({
  width: '100%',
  borderRadius: 16,
  border: 'none',
  background: `right / contain no-repeat url(${btnBg}), ${theme.palette.brand5.main}`,
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '25px 20px 25px 20px',
  cursor: 'pointer',
}));
export const ButtonLabelBox = styled('div')(() => ({
  width: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
}));
export const LabelTextBox = styled('div')(() => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  justifyContent: 'center',
  gap: '6px',
  '& > span': {
    margin: '0',
  },
}));
export const TopText = styled('span')(({ theme }) => ({
  ...theme.typography.body1B,
  color: theme.palette.brand50.main,
  fontFamily: 'Noto Sans KR',
  fontSize: '16px',
  fontStyle: 'normal',
  fontWeight: '700',
  lineHeight: '24px',
}));
export const BottomText = styled('span')(({ theme }) => ({
  ...theme.typography.body2M,
  color: theme.palette.black90.main,
  fontFamily: 'Noto Sans KR',
  fontSize: '14px',
  fontStyle: 'normal',
  fontWeight: '500',
  lineHeight: '24px',
}));
export const ArrowIcon = RightArrowIcon;
export const ListHeader = styled('div')(({ theme }) => ({
  ...theme.typography.body2M,
  color: theme.palette.black50.main,
  marginBottom: 28,
}));

export const ItemImg = styled('img')(() => ({}));

export const LabelItemImg = styled('img')(() => ({
  width: '64px',
  height: '64px',
  borderRadius: '12px',
  padding: '14px',
  background: eventUColor.black2,
}));
export const ListItemBox = styled('button')(() => ({
  display: 'grid',
  gridTemplateColumns: '64px auto 24px',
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
  gap: 8,
}));
export const TopDesc = styled('span')(({ theme }) => ({
  color: theme.palette.black90.main,
  fontFamily: 'Noto Sans KR',
  fontSize: '16px',
  fontStyle: 'normal',
  fontWeight: '500',
  lineHeight: '24px',
}));
export const BottomDesc = styled('span')(({ theme }) => ({
  ...theme.typography.body2,
  color: theme.palette.black50.main,
}));
