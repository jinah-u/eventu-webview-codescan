declare module AppStorage {
  type StorageKey =
    | 'user'
    | 'token'
    | 'language'
    | 'theme'
    | 'notification'
    | 'appVersion'
    | 'isFirstVisit'
    | 'isFirstLogin'
    | 'homeBanner'
    | 'eventLink'
    | 'tempSave';
  type StorageEventType = 'set' | 'get' | 'remove' | 'clear' | 'temp-save';

  interface Request {
    eventType: StorageEventType;
    key: StorageKey;
    value?: string;
  }

  interface Response {
    eventType: StorageEventType;
    key: StorageKey;
    value?: boolean | string | object;
  }

  type Data = { timestamp: number };

  interface TempSaveData extends Data {
    value: Event.Write.DetailFormValues;
  }

  interface HomeBannerData extends Data {}
  interface EventLinkData extends Data {
    linkCount: number;
  }
}
