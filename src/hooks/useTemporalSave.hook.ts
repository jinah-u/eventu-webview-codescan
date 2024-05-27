import { PostMessageService } from 'services';
import usePostMessage from './usePostMessage.hook';
import { Event } from 'types/event';
import { EventState, storageKey as eventStoreStorageKey } from 'stores/event.store';

const useTemporalSave = (service: PostMessageService) => {
  const { storage } = usePostMessage(service);

  const APP_STORAGE_KEY: AppStorage.StorageKey = 'eventWriteFormValues';

  const save = async () => {
    const eventStoreValues = JSON.parse(localStorage.getItem(eventStoreStorageKey) || '{}')
      .state as EventState;
    const valuesWillSave = JSON.stringify({
      ...eventStoreValues.writeFormValues,
      // 이벤트 임시저장 시, 응모 URL은 저장하지 않아야 함.
      eventApplyUrl: '',
    });

    if (service.isWebView) {
      await storage({ eventType: 'set', key: APP_STORAGE_KEY, value: valuesWillSave });
    } else {
      localStorage.setItem(APP_STORAGE_KEY, valuesWillSave);
    }

    return true;
  };

  const load = async () => {
    let values;

    if (service.isWebView) {
      const result = await storage({ eventType: 'get', key: APP_STORAGE_KEY });
      if (!!result.payload.value) {
        values = JSON.parse(result.payload.value.toString()) as Event.Write.DetailFormValues;
      }
    } else {
      const result = localStorage.getItem(APP_STORAGE_KEY);
      if (!!result) {
        values = JSON.parse(result) as Event.Write.DetailFormValues;
      }
    }

    return values;
  };

  return { save, load };
};

export default useTemporalSave;
