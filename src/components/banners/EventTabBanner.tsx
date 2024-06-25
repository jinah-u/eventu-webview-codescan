import { styled } from '@mui/material';
import defaultImg from 'assets/images/banners/default_event_tab_banner.png';
import AspectRatioImage from 'components/image/AspectRatioImage';

const Container = styled('div')({ width: '100%' });
const EventTabBanner = () => {
  return (
    <Container>
      <AspectRatioImage ratio={{ x: 640, y: 204 }} src={defaultImg} />
    </Container>
  );
};
export default EventTabBanner;
