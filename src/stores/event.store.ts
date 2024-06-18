import { EventService } from 'services/eventService';
import { Event } from 'types/event';
import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

export interface EventState {
  writeFormValues?: Event.Write.DetailFormValues;
  // constant
  announcementTypes: Event.AnnouncementType[];
  // load from server
  applyTypes: Event.ApplyType[];
  applyPlatforms: Event.ApplyPlatform[];
  keywordCategories: Keyword.KeywordCategory[];
  reportSelections: Event.ReportSelection[];
}
export interface EventAction {
  setWriteFormValues: (formValues?: Event.Write.DetailFormValues) => void;
  fetchCodes: () => void;
}
export const storageKey = 'event';

const service = new EventService();
const eventStore = create<EventState & EventAction>()(
  devtools(
    persist(
      set => ({
        // states
        writeFormValues: undefined,
        announcementTypes: [
          {
            label: '홈페이지 발표',
            value: 1,
            displayOrder: 2,
            displayYn: 'Y',
          },
          {
            label: '개별 발표',
            value: 2,
            displayOrder: 1,
            displayYn: 'Y',
          },
        ],
        applyTypes: [],
        applyPlatforms: [],
        keywordCategories: [],
        reportSelections: [],

        // actions
        setWriteFormValues(values) {
          set(prev =>
            JSON.stringify(values) === JSON.stringify(prev.writeFormValues)
              ? prev
              : { writeFormValues: values },
          );
        },
        fetchCodes: () => {
          service.requestGetEventCodes().then(result => {
            set({
              applyTypes: result?.eventApplyTypeList.sort(
                (a, b) => b.displayOrder - a.displayOrder,
              ),
              applyPlatforms: result?.eventApplyPlatformList.sort(
                (a, b) => b.displayOrder - a.displayOrder,
              ),
              keywordCategories: result?.keywordCategoryList.sort(
                (a, b) => b.displayOrder - a.displayOrder,
              ),
              reportSelections: result?.reportSelectionList.sort(
                (a, b) => b.displayOrder - a.displayOrder,
              ),
            });
          });
        },
      }),
      { name: storageKey },
    ),
  ),
);

export default eventStore;
