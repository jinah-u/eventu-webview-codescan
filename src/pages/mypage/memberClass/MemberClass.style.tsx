import { styled } from '@mui/material';

export const Container = styled('div')(({ theme }) => ({
  height: '100vh',
  background: theme.palette.black2.main,
}));
export const CurrentMemberClassBox = styled('div')(({ theme }) => ({
  background: theme.palette.common.white,
  padding: 20,
  display: 'grid',
  gap: 14,
}));
export const TitleBox = styled('div')(({ theme }) => ({
  padding: '12px 20px',
  background: theme.palette.black2.main,
  borderRadius: 16,
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
}));
export const CurrentMemberClassTitle = styled('span')(({ theme }) => ({
  ...theme.typography.body2,
  color: theme.palette.black60.main,
}));
export const CurrentMemberClassLv = styled('span')(({ theme }) => ({
  ...theme.typography.subHeadingB,
  color: theme.palette.black90.main,
  '& .number': {
    fontSize: 24,
    fontWeight: 700,
    fontFamily: 'Roboto',
  },
}));
export const BenefitOfMemberClassContainer = styled('div')(({ theme }) => ({
  background: theme.palette.black2.main,
  padding: 20,
}));
export const BenefitOfMemberClassBox = styled('div')(({ theme }) => ({
  background: theme.palette.common.white,
  padding: '16px 20px',
  borderRadius: 16,
}));
export const BenefitOfMemberClassTitle = styled('span')(({ theme }) => ({
  ...theme.typography.body1B,
  color: theme.palette.black90.main,
  textAlign: 'center',
}));
export const ContentsBox = styled('div')(() => ({
  display: 'grid',
  gap: 20,
}));
export const ContentTitle = styled('span')(({ theme }) => ({
  ...theme.typography.body2B,
  color: theme.palette.black90.main,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 4,
  '& .multiple': {
    ...theme.typography.number1B,
    color: theme.palette.brand50.main,
  },
}));
export const ContentFooter = styled('span')(({ theme }) => ({
  ...theme.typography.body2,
  color: theme.palette.black90.main,
  textAlign: 'center',
  '& .main-color': {
    color: theme.palette.brand50.main,
  },
}));
export const ClassGrid = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  gap: 12,
}));
type MemberClassHighlight = {
  active: boolean;
  current: boolean;
};
export const ClassGridItemBox = styled('button')<MemberClassHighlight>(
  ({ theme, active, current }) => ({
    width: '100%',
    border: 'none',
    background: current ? theme.palette.brand5.main : theme.palette.black2.main,
    outline: active ? `2px solid ${theme.palette.brand50.main}` : 'none',
    borderRadius: 20,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: 10,
  }),
);
export const ClassGridItemImg = styled('img')(({ theme }) => ({}));
export const ClassGridItemLv = styled('span')<MemberClassHighlight>(
  ({ theme, active, current }) => ({
    ...theme.typography.body2B,
    color: current ? theme.palette.brand50.main : theme.palette.black40.main,
    '& .number': {
      ...theme.typography.number1B,
    },
  }),
);
