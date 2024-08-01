import { styled } from '@mui/material';
import eventBox from 'assets/images/list/event_box.png';

interface NoEventContainerProps {
  minusHeight?: number;
}

const Background = styled('div')<{ minusHeight: number }>(({ theme, minusHeight }) => ({
  position: 'absolute',
  bottom: 0,
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  width: '100%',
  height: `calc(100vh - ${minusHeight || 0}px)`,
  backgroundColor: theme.palette.black2.main,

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
  opacity: 0.3,
});
const EventBoxImg = styled('img')({
  width: '54px',
  height: '54px',
  filter: 'grayScale(1)',
  opacity: 0.5,
});
const Info = styled('p')(({ theme }) => ({
  ...theme.typography.body2,
  margin: '12px 0 0',
  color: theme.palette.black50.main,
  lineHeight: '24px',
}));

const NoEventContainer = ({ minusHeight = 0 }: NoEventContainerProps) => {
  return (
    <Background minusHeight={minusHeight}>
      <Contents>
        <ImageWrapper>
          <EventBoxImg src={eventBox} alt={'no events'} />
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
