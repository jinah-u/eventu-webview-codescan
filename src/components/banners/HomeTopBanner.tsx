import { CSSProperties } from 'react';
import BaseBanner from './BaseBanner';
import mockBannerImg1 from 'assets/images/banners/mock_banner_360_1.png';

const style: CSSProperties = {
  marginBottom: 20,
};

const HomeTopBanner = () => {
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
    {
      bannerId: 2,
      bannerImgUrl: mockBannerImg1,
      bannerNm: '',
      bannerTypeCd: '',
      linkUrl: '',
      orderNum: 1,
    },
    {
      bannerId: 3,
      bannerImgUrl: mockBannerImg1,
      bannerNm: '',
      bannerTypeCd: '',
      linkUrl: '',
      orderNum: 1,
    },
    {
      bannerId: 4,
      bannerImgUrl: mockBannerImg1,
      bannerNm: '',
      bannerTypeCd: '',
      linkUrl: '',
      orderNum: 1,
    },
    {
      bannerId: 5,
      bannerImgUrl: mockBannerImg1,
      bannerNm: '',
      bannerTypeCd: '',
      linkUrl: '',
      orderNum: 1,
    },
  ].sort((a, b) => b.orderNum - a.orderNum);

  return <BaseBanner ratio={{ x: 720, y: 400 }} bannerInfo={bannerInfo} style={style} />;
};
export default HomeTopBanner;
