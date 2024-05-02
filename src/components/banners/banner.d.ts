declare module Banner {
  type BannerType =
    | 'homeFrontPopup'
    | 'appExitPopup'
    | 'homeTapLogin360'
    | 'homeTapLogin100'
    | 'homeTap360'
    | 'homeTap100'
    | 'eventTap'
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
