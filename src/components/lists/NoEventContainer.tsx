import { styled, Theme } from '@mui/material';
import { ReactComponent as EventBox } from 'assets/images/list/gray_event_box.svg';

interface NoEventContainerProps {
  minusHeight?: number;
}
interface ThemeProps {
  theme: Theme;
}

const Background = styled('div', {
  shouldForwardProp: prop => prop !== 'minusHeight',
})<NoEventContainerProps>(({ theme, minusHeight }: NoEventContainerProps & ThemeProps) => ({
  position: 'absolute',
  bottom: 0,
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  width: '100%',
  height: `calc(100vh - ${minusHeight || 0}px)`,
  backgroundColor: theme.palette.black2.main,
  zIndex: -10,

  [theme.breakpoints.up('lg')]: {
    maxWidth: '884px',
  },
}));
const Contents = styled('div')({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  textAlign: 'center',
});
const ImageWrapper = styled('div')({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  width: '70px',
  height: '70px',
});
const Info = styled('p')(({ theme }) => ({
  ...theme.typography.body2,
  margin: '12px 0 0',
  color: theme.palette.black50.main,
  lineHeight: '24px',
}));

const NoEventContainer = ({ minusHeight }: NoEventContainerProps) => {
  return (
    <Background minusHeight={minusHeight}>
      <Contents>
        <ImageWrapper>
          <EventBox width={54} height={54} />
        </ImageWrapper>
        <Info>
          이벤트가 없어요
          <br />
          이벤트 공유하고 포인트도 적립해보세요
        </Info>
      </Contents>
    </Background>
  );
};

export default NoEventContainer;
