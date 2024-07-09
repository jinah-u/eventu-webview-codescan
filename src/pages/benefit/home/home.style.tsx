import { styled } from '@mui/material';
import { ReactComponent as RightArrowIcon } from 'assets/icons/primary_outline2_right_arrow.svg';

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
  border: `1px solid ${theme.palette.brand50.main}`,
  background: theme.palette.white.main,
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '16px 20px',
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
  '& > span': {
    margin: '0',
  },
}));
export const TopText = styled('span')(({ theme }) => ({
  ...theme.typography.body1M,
  color: theme.palette.black80.main,
}));
export const BottomText = styled('span')(({ theme }) => ({
  ...theme.typography.body2,
  color: theme.palette.black60.main,
}));
export const ArrowIcon = RightArrowIcon;
export const ListHeader = styled('div')(({ theme }) => ({
  ...theme.typography.body2M,
  color: theme.palette.black50.main,
  marginBottom: 20,
}));
export const ItemImg = styled('img')(() => ({}));
export const ListItemBox = styled('button')(() => ({
  display: 'grid',
  gridTemplateColumns: '64px auto 24px',
  alignItems: 'center',
  gap: 16,
  background: 'none',
  border: 'none',
  textAlign: 'left',
}));
export const ItemDescBox = styled('div')(() => ({
  display: 'flex',
  flexDirection: 'column',
  gap: 8,
}));
export const TopDesc = styled('span')(({ theme }) => ({
  ...theme.typography.body2,
  color: theme.palette.black90.main,
}));
export const BottomDesc = styled('span')(({ theme }) => ({
  ...theme.typography.body2,
  color: theme.palette.black50.main,
}));
