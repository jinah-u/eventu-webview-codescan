import BaseBanner from './BaseBanner';
import mockBannerImg1 from 'assets/images/banners/mock_banner_320_1.png';

const OneClickComponentBanner = () => {
  // todo: data fetch
  const bannerInfo = [
    {
      bannerId: 1,
      bannerImgUrl: mockBannerImg1,
      bannerNm: '',
      bannerTypeCd: '',
      linkUrl: '',
      orderNum: 1,
    },
  ];

  return <BaseBanner ratio={{ x: 640, y: 204 }} bannerInfo={bannerInfo} />;
};
export default OneClickComponentBanner;
