import { Event } from 'types/event';
import useAppStorage from './useAppStorage.hook';
import dayjs from 'dayjs';
import { PostMessageService } from 'services';

const TEMP_SAVE_STORAGE_KEY = 'tempSave' as const;
const TEMP_SAVE_STALE_TIME = 60 * 60 * 24 * 30; // seconds

export type TempSaveData = {
  timestamp: number;
  value: Event.Write.DetailFormValues;
};

export const useTempSave = ({ isWebView }: PostMessageService) => {
  const appStorage = useAppStorage();

  const get = async () => {
    const storageValue = isWebView
      ? await appStorage.getItem(TEMP_SAVE_STORAGE_KEY)
      : localStorage.getItem(TEMP_SAVE_STORAGE_KEY);

    // 저장된 데이터가 없는 경우
    if (!storageValue) {
      return undefined;
    }

    const tempSaveData = JSON.parse(String(storageValue)) as TempSaveData;
    // 저장된 데이터의 유효기간이 지난 경우
    if (tempSaveData.timestamp + TEMP_SAVE_STALE_TIME < dayjs().unix()) {
      return undefined;
    }

    return tempSaveData;
  };

  const set = async (formValues: Event.Write.DetailFormValues) => {
    const tempSaveData: TempSaveData = {
      timestamp: dayjs().unix(),
      value: formValues,
    };

    let result;
    if (isWebView) {
      result = await appStorage.setItem(TEMP_SAVE_STORAGE_KEY, JSON.stringify(tempSaveData));
    } else {
      localStorage.setItem(TEMP_SAVE_STORAGE_KEY, JSON.stringify(tempSaveData));
      result = true;
    }

    return !!result;
  };

  const clear = async () => {
    let result;
    if (isWebView) {
      result = await appStorage.removeItem(TEMP_SAVE_STORAGE_KEY);
    } else {
      localStorage.removeItem(TEMP_SAVE_STORAGE_KEY);
      result = true;
    }

    return !!result;
  };

  return { get, set, clear };
};
