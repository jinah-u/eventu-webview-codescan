import bannerSrc from 'assets/images/pages/promotion/timeAttack/banner_top_2509.png';
import AspectRatioImage from 'components/image/AspectRatioImage';

const BannerTop = () => {
  return <AspectRatioImage ratio={{ x: 1.3, y: 1 }} src={bannerSrc} />;
};

export default BannerTop;
