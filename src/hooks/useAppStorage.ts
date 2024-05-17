import { usePostMessage } from 'hooks';
import { PostMessageService } from 'services';

const useAppStorage = (service: PostMessageService) => {
  const { storage } = usePostMessage(service);

  const setItem = async (key: string, value: string) => {
    await storage({
      type: 'set',
      data: { key, value },
    });

    return true;
  };
  const getItem = async (key: string) => {
    const result = await storage({ type: 'get', data: { key } });

    return result.payload.data.value;
  };
  const removeItem = async (key: string) => {
    await storage({ type: 'remove', data: { key } });

    return true;
  };
  const clearItem = async () => {
    await storage({ type: 'clear', data: {} });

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
