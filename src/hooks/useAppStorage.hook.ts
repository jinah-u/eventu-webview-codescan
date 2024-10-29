import { usePostMessage } from 'hooks';
import { PostMessageService } from 'services';
import { AppStorage } from 'types';
import { debounce } from '@mui/material';

const useAppStorage = () => {
  const service = new PostMessageService();
  const { storage } = usePostMessage(service);

  const setItem = async (key: AppStorage.StorageKey, value: string) => {
    const result = await storage({
      eventType: 'set',
      key,
      value,
    });

    return result.payload.value;
  };
  const getItem = debounce(async (key: AppStorage.StorageKey) => {
    const result = await storage({ eventType: 'get', key });
    return result.payload.value;
  }, 500);
  const removeItem = async (key: AppStorage.StorageKey) => {
    await storage({ eventType: 'remove', key });

    return true;
  };
  const clearItem = async () => {
    await storage({ eventType: 'clear', key: 'user' });

    return true;
  };

  return {
    setItem,
    getItem,
    removeItem,
    clearItem,
  };
};
export default useAppStorage;
