import bannerSrc from 'assets/images/pages/promotion/2and3/banner_top.png';
import AspectRatioImage from 'components/image/AspectRatioImage';

const BannerTop = () => {
  return <AspectRatioImage ratio={{ x: 1, y: 1 }} src={bannerSrc} />;
};

export default BannerTop;
