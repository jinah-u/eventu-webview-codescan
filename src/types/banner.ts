export interface Banner {
  bannerId: number;
  bannerNm: string;
  bannerTypeCd: string;
  bannerImgUrl: string;
  linkUrl: string;
  orderNum: number;
}

export interface FeedBanner extends Banner {
  point: number;
  pointApplyOverYn: 'Y' | 'N';
}
