import { styled } from '@mui/material';

export const Container = styled('div')(() => ({
  height: '100%',
  minHeight: '100dvh',
  backgroundColor: '#fafafa',
}));
export const PointParts = styled('div')(() => ({
  display: 'grid',
  gap: 20,
  padding: 20,
}));
export const CurrentPointContainer = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'flex',
  flexFlow: 'row nowrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '20px',
  borderRadius: '16px',
  backgroundColor: theme.palette.white.main,
  boxShadow: '0 0 4px 0 rgba(0, 0, 0, 0.1)',
}));
export const Label = styled('span')(({ theme }) => ({
  ...theme.typography.body2,
  color: theme.palette.black60.main,
}));
export const PointBox = styled('div')(() => ({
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
  width: '100%',
  display: 'grid',
  gridTemplateColumns: '120px auto 120px',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '20px',
  borderRadius: '16px',
  backgroundColor: theme.palette.white.main,
  boxShadow: '0 0 4px 0 rgba(0, 0, 0, 0.1)',
}));
export const SchedulePointDivider = styled('div')(({ theme }) => ({
  width: '1px',
  height: '30px',
  backgroundColor: '#e6e6e6',
}));
export const SchedulePointBox = styled('div')(({ theme }) => ({
  position: 'relative',
  width: '100%',
  maxWidth: '120px',
  display: 'flex',
  flexFlow: 'column',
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
export const PointHistoryListContainer = styled('div')(() => ({}));
export const ListTitle = styled('div')(({ theme }) => ({
  ...theme.typography.subHeadingB,
  color: theme.palette.black90.main,
  margin: '0 20px 12px',
}));
export const ListItem = styled('div')(({ theme }) => ({
  padding: '20px 0',
  borderBottom: `1px solid ${theme.palette.black6.main}`,
}));
export const ItemContainer = styled('div')(() => ({
  padding: '0 20px',
  display: 'flex',
  justifyContent: 'space-between',
}));
export const ItemLabelBox = styled('div')(() => ({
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
