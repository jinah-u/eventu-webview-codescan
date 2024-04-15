import { PostMessageService } from 'services/messageService';

const useAppStorage = () => {
  const { isWebView, storage } = new PostMessageService();
  const setItem = (key: AppStorage.StorageKey, data: unknown) => {
    if (isWebView) {
      storage({ type: 'set', storageKey: key, data });
    }
  };
  const getItem = (key: AppStorage.StorageKey) => {
    if (isWebView) {
      storage({ type: 'get', storageKey: key });
    }
  };
  const removeItem = (key: AppStorage.StorageKey) => {
    if (isWebView) {
      storage({ type: 'remove', storageKey: key });
    }
  };
  const clear = () => {
    if (isWebView) {
      storage({ type: 'clear' });
    }
  };
  return { setItem, getItem, removeItem, clear };
};
export default useAppStorage;
