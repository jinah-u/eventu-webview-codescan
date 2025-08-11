import bannerSrc from 'assets/images/pages/promotion/memberInvite/banner_top_2508.png';
import AspectRatioImage from 'components/image/AspectRatioImage';

const BannerTop = () => {
  return <AspectRatioImage ratio={{ x: 1, y: 1 }} src={bannerSrc} />;
};

export default BannerTop;
