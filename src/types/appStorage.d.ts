declare module AppStorage {
  type StorageKey =
    | 'user'
    | 'token'
    | 'language'
    | 'theme'
    | 'notification'
    | 'appVersion'
    | 'isFirstVisit'
    | 'isFirstLogin';
  type StorageEventType = 'set' | 'get' | 'remove' | 'clear';
}
