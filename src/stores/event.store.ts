import { EventService } from 'services/eventService';
import { Event, Keyword } from 'types';
import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

export interface EventState {
  // constant
  announcementTypes: Event.AnnouncementType[];
  eventHubTypes: Event.EventHubType[];
  // load from server
  applyTypes: Event.ApplyType[];
  applyPlatforms: Event.ApplyPlatform[];
  keywordCategories: Keyword.KeywordCategory[];
  reportSelections: Event.ReportSelection[];
}
export interface EventAction {
  fetchCodes: () => void;
}
export const storageKey = 'event';

const service = new EventService();
const eventStore = create<EventState & EventAction>()(
  devtools(
    persist(
      set => ({
        // states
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
        eventHubTypes: [
          {
            label: '전체',
            value: 0,
            displayOrder: 0,
            displayYn: 'Y',
          },
          {
            label: '진행 중인 이벤트',
            value: 1,
            displayOrder: 1,
            displayYn: 'Y',
          },
          {
            label: '종료된 이벤트',
            value: 2,
            displayOrder: 2,
            displayYn: 'Y',
          },
        ],
        applyTypes: [],
        applyPlatforms: [],
        keywordCategories: [],
        reportSelections: [],

        // actions
        fetchCodes: () => {
          service
            .requestGetEventCodes()
            .then(result => {
              set({
                applyTypes: result?.eventApplyTypeList,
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
            })
            .catch(ex => {
              console.error(ex);
            });
        },
      }),
      { name: storageKey },
    ),
  ),
);

export default eventStore;
