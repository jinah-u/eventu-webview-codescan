namespace Banner {
  export interface Common {
    bannerId: number;
    bannerNm: string;
    bannerTypeCd: string;
    bannerImgUrl: string;
    linkUrl?: string;
    orderNum: number;
  }

  export interface Feed extends Common {
    point: number;
    pointApplyOverYn: 'Y' | 'N';
  }
}
export default Banner;
