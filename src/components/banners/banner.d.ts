declare module Banner {
  type BannerType =
    | 'homeFrontPopup'
    | 'appExitPopup'
    | 'homeTabLogin360'
    | 'homeTabLogin100'
    | 'homeTab360'
    | 'homeTab100'
    | 'eventTab'
    | 'feedHiddenCard'
    | 'BrandPrize';
  interface Data {
    bannerType: BannerType;
    bannerId: number;
    title?: string;
    imgUrl?: string;
    description?: string;
    linkUrl?: string;
  }
  type List = Data[];
}
