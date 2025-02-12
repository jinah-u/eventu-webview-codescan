import { styled } from '@mui/material';
import noResultIconSrc from 'assets/images/pages/mypage/no_result_apply.png';

export const PageContainer = styled('div')({
  minHeight: '100dvh',
  padding: '20px 20px 40px',
});

export const TitleWrapper = styled('div')({
  display: 'flex',
  alignItems: 'center',
  height: '64px',
  marginBottom: '20px',
});

export const BannerWrapper = styled('div')({
  paddingBottom: '10px',
});

export const EmptyContentContainer = styled('div')<{ minusHeight: number }>(
  ({ theme, minusHeight }) => ({
    ...theme.typography.body1,
    color: theme.palette.black50.main,
    height: `calc(100dvh - ${minusHeight}px)`,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  }),
);

export const NoResultIcon = styled((props: any) => (
  <img src={noResultIconSrc} alt="결과없음 아이콘" {...props} />
))`
  width: 70px;
  opacity: 0.4;
`;
