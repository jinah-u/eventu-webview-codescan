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
    | 'dontShowBannerUntil'
    | 'eventWriteFormValues';
  type StorageEventType = 'set' | 'get' | 'remove' | 'clear' | 'temp-save';
  interface Request {
    eventType: StorageEventType;
    key: StorageKey;
    value?: string;
  }

  interface Response {
    eventType: StorageEventType;
    key: StorageKey;
    value?: boolean | string;
  }
}
