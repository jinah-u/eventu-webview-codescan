import useAppStorage from './useAppStorage.hook';
import dayjs from 'dayjs';

type StorageData = {
  lastVideoMissionAttemptAt: number;
  lastTodayMission2XAttemptAt: number;
};

const STORAGE_KEY = 'todayMissionVideoAttempts';

const useTodayMissionVideoAttempts = (isWebview: boolean) => {
  const storage = useAppStorage();

  const get = async () => {
    const stored = isWebview
      ? await storage.getItem(STORAGE_KEY)
      : localStorage.getItem(STORAGE_KEY);

    if (stored) {
      return JSON.parse(`${stored}`) as unknown as StorageData;
    } else {
      return { lastVideoMissionAttemptAt: 0, lastTodayMission2XAttemptAt: 0 };
    }
  };

  const update = async (missionType: 'videoMission' | 'todayMission2X') => {
    const timestamp = dayjs().unix();
    const storageData = await get();
    const newData: StorageData =
      missionType === 'videoMission'
        ? { ...storageData, lastVideoMissionAttemptAt: timestamp }
        : { ...storageData, lastTodayMission2XAttemptAt: timestamp };
    const serialized = JSON.stringify(newData);

    isWebview
      ? await storage.setItem(STORAGE_KEY, serialized)
      : localStorage.setItem(STORAGE_KEY, serialized);
  };

  return { get, update };
};

export default useTodayMissionVideoAttempts;
