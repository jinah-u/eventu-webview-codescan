import { VALID_UNTIL_SECONDS, APP_STORAGE_KEY } from 'constants/tempSave';
import dayjs from 'dayjs';
import { useAppStorage } from 'hooks';
import { PostMessageService } from 'services';
import { snackbarStore } from 'stores';
import { Event } from 'types/event';
import { TempSaveData } from 'types/tempSave';
import { parserUtils } from 'utils';
import { create } from 'zustand';

interface EventWriteFormStore {
  formValues?: Event.Write.DetailFormValues;
  setFormValues: (formValues: Event.Write.DetailFormValues) => unknown;
}
const eventWriteFormStore = create<EventWriteFormStore>()(set => ({
  formValues: undefined,
  setFormValues: formValues => set({ formValues }),
}));

const useTempSave = () => {
  const { setItem, getItem } = useAppStorage();
  const { formValues, setFormValues } = eventWriteFormStore();
  const { openToSnackbar } = snackbarStore();
  const { utfBase64Serialize: serialize, utfBase64Deserialize: deserialize } = parserUtils;

  const { isWebView } = new PostMessageService();

  const setValue = async () => {
    const isSaveSuccess = await (async () => {
      if (!formValues) {
        return false;
      }
      const data: TempSaveData = {
        timestamp: dayjs().unix(),
        value: { ...formValues, eventApplyUrl: '' },
      };
      const serialized = serialize(JSON.stringify(data));
      const result = isWebView
        ? await setItem(APP_STORAGE_KEY, serialized)
        : () => {
            localStorage.setItem(APP_STORAGE_KEY, serialized);
            return true;
          };

      return !!result;
    })();

    isSaveSuccess
      ? openToSnackbar('임시 저장이 완료되었어요')
      : openToSnackbar('잠시 후 다시 시도해주세요');
  };

  const clearValue = async () => await setItem(APP_STORAGE_KEY, '');

  const getValue = async () => {
    const storageValue = isWebView
      ? await getItem(APP_STORAGE_KEY)
      : localStorage.getItem(APP_STORAGE_KEY);

    if (!storageValue) {
      return;
    }

    const tempSaveData = JSON.parse(deserialize(storageValue as string)) as TempSaveData;
    if (dayjs().isAfter(dayjs.unix(tempSaveData.timestamp + VALID_UNTIL_SECONDS))) {
      return;
    }

    return tempSaveData.value;
  };

  // 이벤트 작성 폼 데이터를 전역 store에 저장
  const onFormChange = (values: Event.Write.DetailFormValues) => setFormValues(values);

  const isEqual = (
    { eventApplyUrl: _, ...values1 }: Event.Write.DetailFormValues,
    { eventApplyUrl: __, ...values2 }: Event.Write.DetailFormValues,
  ) => {
    return JSON.stringify(values1) === JSON.stringify(values2);
  };

  return { setValue, getValue, clearValue, onFormChange, isEqual };
};

export default useTempSave;
