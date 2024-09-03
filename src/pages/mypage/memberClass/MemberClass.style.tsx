import { styled } from '@mui/material';
import bg from 'assets/images/pages/mypage/memberClass/bg.png';

export const Container = styled('div')(() => ({
  height: '100vh',
}));
export const CurrentMemberClassBox = styled('div')(() => ({
  background: `center center / contain no-repeat url(${bg}), linear-gradient(0deg, #FFF 0%, #F8F3FD 100%)`,
  padding: 20,
  display: 'flex',
  justifyContent: 'space-between',
  flexDirection: 'column',
  minHeight: 280,
}));
export const TitleBox = styled('div')(({ theme }) => ({
  padding: '12px 20px',
  display: 'flex',
  justifyContent: 'center',
  gap: 8,
  alignItems: 'center',
}));
export const CurrentMemberClassTitle = styled('span')(({ theme }) => ({
  ...theme.typography.body3,
  color: theme.palette.black60.main,
}));
export const CurrentMemberClassLv = styled('span')(({ theme }) => ({
  ...theme.typography.number1B,
  color: theme.palette.black90.main,
}));
export const BenefitOfMemberClassContainer = styled('div')(({ theme }) => ({
  background: theme.palette.white.main,
}));
export const BenefitOfMemberClassBox = styled('div')(({ theme }) => ({
  background: theme.palette.common.white,
  padding: '16px 20px',
  borderRadius: 16,
  display: 'grid',
  justifyContent: 'center',
  gap: 20,
}));
export const BenefitOfMemberClassTitle = styled('span')(({ theme }) => ({
  ...theme.typography.body2,
  color: theme.palette.black70.main,
  textAlign: 'center',
  borderRadius: '50px',
  background: theme.palette.black4.main,
  padding: '5px 10px',
}));
export const ContentsBox = styled('div')(() => ({
  display: 'flex',
  justifyContent: 'center',
  gap: 8,
}));
export const ContentTitle = styled('span')(({ theme }) => ({
  ...theme.typography.body1M,
  color: theme.palette.black90.main,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 4,
}));
export const ContentFooter = styled('span')(({ theme }) => ({
  ...theme.typography.subHeadingB,
  color: theme.palette.black90.main,
  textAlign: 'center',
  '& .main-color': {
    color: theme.palette.brand50.main,
  },
}));
export const ClassGrid = styled('div')(() => ({
  display: 'grid',
  maxWidth: 360,
  gridTemplateColumns: 'repeat(3, 1fr)',
  gap: 12,
}));
type MemberClassHighlight = {
  active: boolean;
  current: boolean;
};
export const ClassGridItemBox = styled('button')<MemberClassHighlight & { url: string }>(
  ({ theme, active, current, url }) => ({
    width: 98,
    height: 98,
    border: 'none',
    background: `center / contain url(${url})`,
    outline: `1.5px solid ${
      active
        ? theme.palette.brand50.main
        : current
          ? theme.palette.brand40.main
          : theme.palette.black8.main
    }`,
    borderRadius: 20,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'end',
    padding: 0,
  }),
);
export const UpperImgBox = styled('div')({
  width: '100%',
  display: 'flex',
  justifyContent: 'center',
});
export const LevelImg = styled('img')(() => ({
  width: 150,
  height: 100,
}));
export const ClassGridItemLv = styled('div')<MemberClassHighlight>(
  ({ theme, active, current }) => ({
    ...theme.typography.body2M,
    width: '100%',
    height: 26,
    color: active
      ? theme.palette.white.main
      : current
        ? theme.palette.white.main
        : theme.palette.black50.main,
    background: active
      ? theme.palette.brand50.main
      : current
        ? theme.palette.brand40.main
        : theme.palette.black8.main,
    borderRadius: '0 0 20px 20px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  }),
);
export const BotBox = styled('div')({});

export const ProgressBox = styled('div')({
  width: '100%',
});
