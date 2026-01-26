import { styled } from '@mui/material';
import noResultIconSrc from 'assets/images/pages/mypage/no_result_apply.png';

export const PageContainer = styled('div')({
  minHeight: '100dvh',
});

export const EventListWrap = styled('div')({
  padding: '20px 20px 0px',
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

export const EmptyContentContainerForTotal = styled('div')(({ theme }) => ({
  position: 'absolute',
  top: 0,
  left: 0,
  width: '100%',
  height: '90%',

  ...theme.typography.body3M,
  color: theme.palette.black50.main,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
}));

export const NoResultIcon = styled((props: any) => (
  <img src={noResultIconSrc} alt="결과없음 아이콘" {...props} />
))`
  width: 70px;
  opacity: 0.6;
`;

export const AspectRatioContainer = styled('div')<{
  ratio?: {
    x: number;
    y: number;
  };
}>`
  position: relative;
  padding-bottom: ${({ ratio }) => !!ratio && ((ratio.y / ratio.x) * 100).toFixed(2)}%;
  overflow: hidden;
`;
