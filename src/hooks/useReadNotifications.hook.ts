import useAppStorage from './useAppStorage.hook';

const useReadNotificationsHook = () => {
  const { setItem, getItem } = useAppStorage();

  const retrieveReadPushIds = async () => (await getItem('notification')) as number[];

  const isRead = async (pushId: number) => {
    const ids = await retrieveReadPushIds();
    return ids.includes(pushId);
  };

  const updateRead = async (pushId: number) => {
    const ids = await retrieveReadPushIds();
    isRead(pushId)
      .then(async result => {
        if (!result) await setItem('notification', JSON.stringify(ids.push(pushId)));
      })
      .catch(error => console.error(error));
  };

  return {
    updateRead,
    isRead,
  };
};
export default useReadNotificationsHook;
