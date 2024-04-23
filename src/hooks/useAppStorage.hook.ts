import { PostMessageService } from 'services/messageService';

const useAppStorage = (message: PostMessageService) => {
  const setItem = (key: AppStorage.StorageKey, data: unknown) => {
    if (message.isWebView) {
    }
  };
  const getItem = (key: AppStorage.StorageKey) => {
    if (message.isWebView) {
    }
  };
  const removeItem = (key: AppStorage.StorageKey) => {
    if (message.isWebView) {
    }
  };
  const clear = () => {
    if (message.isWebView) {
    }
  };
  return { setItem, getItem, removeItem, clear };
};
export default useAppStorage;
