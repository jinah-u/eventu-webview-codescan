import Event from './event';
namespace AppStorage {
  export type StorageKey =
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
    | 'tempSave'
    | 'popularTotal'
    | 'todayExpirePoint'
    | 'marketing-popup'
    | 'todayMissionVideoAttempts';
  export type StorageEventType = 'set' | 'get' | 'remove' | 'clear' | 'temp-save';

  export interface Request {
    eventType: StorageEventType;
    key: StorageKey;
    value?: string;
  }

  export interface Response {
    eventType: StorageEventType;
    key: StorageKey;
    value?: boolean | string | object;
  }

  export type Data = { timestamp: number };

  export interface TempSaveData extends Data {
    value: Event.WriteRenewal.EventWriteFormValues & { step: any };
  }

  export interface HomeBannerData extends Data {}
  export interface EventLinkData extends Data {
    linkCount: number;
  }
}
export default AppStorage;
