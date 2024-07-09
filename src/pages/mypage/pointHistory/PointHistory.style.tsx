import { styled } from '@mui/material';

export const Container = styled('div')(({ theme }) => ({}));
export const PointParts = styled('div')(({ theme }) => ({
  display: 'grid',
  gap: 14,
  padding: 20,
  marginBottom: 7,
}));
export const CurrentPointContainer = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
}));
export const Label = styled('span')(({ theme }) => ({
  ...theme.typography.body2,
  color: theme.palette.black60.main,
}));
export const PointBox = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: 8,
}));
export const Point = styled('span')(({ theme }) => ({
  ...theme.typography.number1B,
  color: theme.palette.black90.main,
  lineHeight: '24px',
}));
export const SchedulePointContainer = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, 1fr)',
  gap: 14,
}));
export const SchedulePointBox = styled('div')(({ theme }) => ({
  padding: '12px 20px',
  background: theme.palette.black2.main,
  borderRadius: 16,
  display: 'flex',
  flexDirection: 'column',
  gap: 4,
}));
export const SchedulePointLabel = styled('span')(({ theme }) => ({
  ...theme.typography.body2,
  color: theme.palette.black60.main,
}));
export const SchedulePoint = styled('span')(({ theme }) => ({
  ...theme.typography.subHeadingB,
  color: theme.palette.black90.main,
  display: 'flex',
  gap: 4,
  alignItems: 'center',
}));
export const PointHistoryListContainer = styled('div')(({ theme }) => ({}));
export const ListTitle = styled('div')(({ theme }) => ({
  ...theme.typography.subHeadingB,
  color: theme.palette.black90.main,
  margin: '0 0 20px 20px',
}));
export const ListItem = styled('div')(({ theme }) => ({
  padding: '20px 0',
  borderBottom: `1px solid ${theme.palette.black6.main}`,
}));
export const ItemContainer = styled('div')(({ theme }) => ({
  padding: '0 20px',
  display: 'flex',
  justifyContent: 'space-between',
}));
export const ItemLabelBox = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: 4,
}));
export const ItemLabel = styled('span')(({ theme }) => ({
  ...theme.typography.body1M,
  color: theme.palette.black90.main,
}));
export const ItemDate = styled('span')(({ theme }) => ({
  ...theme.typography.number4,
  color: theme.palette.black50.main,
}));
export const ItemPoint = styled('span')<{ isMinus: boolean }>(({ theme, isMinus = false }) => ({
  ...theme.typography.number1B,
  display: 'flex',
  alignItems: 'center',
  color: isMinus ? theme.palette.black40.main : theme.palette.brand50.main,
}));
