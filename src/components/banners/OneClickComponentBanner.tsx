import { styled } from '@mui/material';
import defaultImg from 'assets/images/banners/default_one_click_banner.png';

const BannerContainer = styled('div')({ margin: '0 0 20px 0', width: '100%' });
const BannerImg = styled('img')({ width: '100%' });
const OneClickComponentBanner = () => {
  return (
    <BannerContainer>
      <BannerImg src={defaultImg} />
    </BannerContainer>
  );
};
export default OneClickComponentBanner;
