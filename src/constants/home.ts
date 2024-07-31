export const HOME_BANNER_APP_STORAGE_KEY = 'homeBanner';

export const HOME_BANNER_SESSION_STORAGE_KEY = 'is-opened-home-banner-on-this-session';

// todo: 실제 데이터 fetch
export const BANNER_LIST: Banner.Item[] = [
  {
    bannerId: 1,
    bannerImgUrl:
      'https://image.newsis.com/2023/07/12/NISI20230712_0001313626_web.jpg?rnd=20230712163021',
    bannerNm: '고양1',
    bannerTypeCd: '',
    linkUrl: 'https://www.datauniverse.co.kr',
    orderNum: 3,
  },

  {
    bannerId: 2,
    bannerImgUrl:
      'https://image.newsis.com/2023/07/12/NISI20230712_0001313626_web.jpg?rnd=20230712163021',
    bannerNm: '고양2',
    bannerTypeCd: '',
    linkUrl: 'https://naver.com',
    orderNum: 2,
  },
  {
    bannerId: 3,
    bannerImgUrl:
      'https://image.newsis.com/2023/07/12/NISI20230712_0001313626_web.jpg?rnd=20230712163021',
    bannerNm: '고양3',
    bannerTypeCd: '',
    linkUrl: 'https://google.com',
    orderNum: 1,
  },
].sort((a, b) => b.orderNum - a.orderNum);
