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
    | 'eventWriteFormValues';
  type StorageEventType = 'set' | 'get' | 'remove' | 'clear';
  namespace Request {
    interface SetStorageItem {
      key: StorageKey;
      value: string;
    }
    interface GetStorageItem {
      key: StorageKey;
    }
    interface RemoveStorageItem {
      key: StorageKey;
    }
    interface ClearStorage {}
  }
  namespace Response {
    interface SetStorageItem extends Request.SetStorageItem {
      value: boolean;
    }
    interface GetStorageItem extends Request.GetStorageItem {
      value: string;
    }
    interface RemoveStorageItem extends Request.RemoveStorageItem {
      value: boolean;
    }
    interface ClearStorage extends Request.ClearStorage {
      value: boolean;
    }
  }
}
