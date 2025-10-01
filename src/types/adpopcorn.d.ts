export interface AdpopcornInitConfig {
  app_key: string;
  placement_id: string;
  [key: string]: any;
}

export interface AdpopcornSetConfig {
  adid: string;
  idfa: string;
  [key: string]: any;
}

export type AdpopcornEventName =
  | 'sdkError'
  | 'adInventoryRendered'
  | 'adClosed'
  | 'adClicked'
  | 'adClickthrough'
  | 'adPlaybackCompleted'
  | 'adLoadCompleted';

export type AdpopcornEvent = {
  code: string;
  message: string;
  isNoAd: boolean;
  adData?: AdData;
  clickthroughURL?: string;
};

export type AdData = {
  ctaText: string;
  desc: string;
  iconImageURL: string;
  landingURL: string;
  mainImageURL: string;
  privacyPolicyImageURL: string;
  privacyPolicyURL: string;
  title: string;
};

export type InstanceCommonAttributes = {
  addEventListener: (eventName: AdpopcornEventName, callback: (e?: AdpopcornEvent) => void) => void;
};

export interface BannerAdInstance extends InstanceCommonAttributes {
  display: (elementId: string) => void;
}

export interface NativeBannerAdInstance extends InstanceCommonAttributes {
  loadAd: () => void;
  reportImpression: () => void;
  reportClick: () => void;
}

export interface RewardVideoAdInstance extends InstanceCommonAttributes {
  setUserId: (userId: string) => void;
  display: (elementId: string) => void;
  terminateAd: (elementId: string) => void;
}

export interface AdpopcornSSPWebSDKType {
  cmd: Array<() => void>;

  init: (config: Partial<AdpopcornInitConfig>) => void;
  setConfig: (config: Partial<AdpopcornSetConfig>) => void;

  createBannerSize300x250: (config?: Partial<AdpopcornInitConfig>) => BannerAdInstance;
  createBannerSize320x50: (config?: Partial<AdpopcornInitConfig>) => BannerAdInstance;
  createBannerSize320x100: (config?: Partial<AdpopcornInitConfig>) => BannerAdInstance;
  createRewardVideo: (config?: Partial<AdpopcornInitConfig>) => RewardVideoAdInstance;
  createNative: (config?: Partial<AdpopcornInitConfig>) => NativeBannerAdInstance;
}

declare global {
  interface Window {
    AdPopcornSSPWebSDK: AdpopcornSSPWebSDKType;
  }
}
