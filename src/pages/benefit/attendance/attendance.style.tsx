import { styled } from '@mui/material';

export const HeadTitle = styled('span')(({ theme }) => ({
  ...theme.typography.subHeadingB,
  color: theme.palette.black100.main,
  paddingTop: '20px',
}));
export const HeadDateRange = styled('span')(({ theme }) => ({
  ...theme.typography.body2,
  color: theme.palette.black90.main,
}));
export const ThisWeekAttendanceContainer = styled('div')(({ theme }) => ({
  background: theme.palette.black2.main,
  borderRadius: 20,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  gap: 12,
  padding: 20,
  marginBottom: 10,
}));
export const ThisWeekAttendanceText = styled('span')(({ theme }) => ({
  ...theme.typography.body2M,
  color: theme.palette.black90.main,
  '.number': {
    color: theme.palette.brand50.main,
  },
}));
export const ContinualAttendanceBox = styled('div')(() => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: '1fr 1fr 1fr',
  gap: 14,
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: 30,
}));
export const IconBtn = styled('button')(() => ({
  border: 'none',
  background: 'none',
  textAlign: 'center',
  display: 'grid',
  gap: 10,
}));
export const ContinualAttendanceIconBox = styled('div')<{ activate?: boolean }>(
  ({ theme, activate = false }) => ({
    borderRadius: 20,
    ...(activate && { outline: `2px solid ${theme.palette.brand50.main}` }),
    height: 96,
  }),
);
export const ContinualAttendanceIconLabel = styled('span')(({ theme }) => ({
  ...theme.typography.body2,
  color: theme.palette.black100.main,
}));
export const Img = styled('img')({});
