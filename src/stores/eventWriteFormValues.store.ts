import { Event } from 'types/event';
import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

export interface EventWriteFormValuesState {
  eventWriteFormValues: Event.Write.DetailFormValues;
}
export interface EventWriteFormValuesAction {
  setEventWriteFormValues: (values: Event.Write.DetailFormValues) => void;
}
const eventWriteFormValuesStore = create<EventWriteFormValuesState & EventWriteFormValuesAction>()(
  devtools(
    persist(
      set => ({
        eventWriteFormValues: {
          eventApplyUrl: '',
          eventApplyTypeId: 0,
          eventHost: '',
          eventImageFile: '',
          eventApplyPlatformId: 0,
          eventNm: '',
          eventContent: '',
          keywordList: [],
          eventDtRange: {
            eventStartDt: '',
            eventEndDt: '',
          },
          eventAnnouncementTypeId: 0,
          isGuidelineChecked: false,
        },
        setEventWriteFormValues: values => {
          set(() => ({ eventWriteFormValues: { ...values } }));
        },
      }),
      { name: 'event-write-form-values' },
    ),
  ),
);
export default eventWriteFormValuesStore;
