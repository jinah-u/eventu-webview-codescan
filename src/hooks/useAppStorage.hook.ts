import { PostMessageService } from 'services/messageService';

const useAppStorage = (message: PostMessageService) => {
  const setItem = (key: AppStorage.StorageKey, data: unknown) => {
    if (message.isWebView) {
      message.storage({ type: 'set', key: key, data });
    }
  };
  const getItem = (key: AppStorage.StorageKey) => {
    if (message.isWebView) {
      message.storage({ type: 'get', key: key });
    }
  };
  const removeItem = (key: AppStorage.StorageKey) => {
    if (message.isWebView) {
      message.storage({ type: 'remove', key: key });
    }
  };
  const clear = () => {
    if (message.isWebView) {
      message.storage({ type: 'clear' });
    }
  };
  return { setItem, getItem, removeItem, clear };
};
export default useAppStorage;
