export const HOME_BANNER_APP_STORAGE_KEY = 'homeBanner';

export const HOME_BANNER_SESSION_STORAGE_KEY = 'is-opened-home-banner-on-this-session';

// todo: 실제 데이터 fetch
export const BANNER_LIST: Banner.Item[] = [
  {
    bannerId: 1,
    bannerImgUrl: 'https://dev-bimg.eventu.co.kr/images/banner/app_home_pop/1.png',
    bannerNm: '배너1',
    bannerTypeCd: '',
    linkUrl: 'https://www.datauniverse.co.kr',
    orderNum: 3,
  },

  {
    bannerId: 2,
    bannerImgUrl: 'https://dev-bimg.eventu.co.kr/images/banner/app_home_pop/1.png',
    bannerNm: '배너2',
    bannerTypeCd: '',
    linkUrl: 'https://naver.com',
    orderNum: 2,
  },
  {
    bannerId: 3,
    bannerImgUrl: 'https://dev-bimg.eventu.co.kr/images/banner/app_home_pop/1.png',
    bannerNm: '배너3',
    bannerTypeCd: '',
    linkUrl: 'https://google.com',
    orderNum: 1,
  },
].sort((a, b) => b.orderNum - a.orderNum);
