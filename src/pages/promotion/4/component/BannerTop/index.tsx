import bannerSrc from 'assets/images/pages/promotion/1/banner_top.png';
import AspectRatioImage from 'components/image/AspectRatioImage';

interface Props {
  onLoad: () => any;
}
const BannerTop = ({ onLoad }: Props) => {
  return <AspectRatioImage ratio={{ x: 1, y: 1 }} src={bannerSrc} onLoad={onLoad} />;
};

export default BannerTop;
