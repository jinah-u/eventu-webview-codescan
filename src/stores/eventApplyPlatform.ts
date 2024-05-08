import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

export interface EventApplyPlatformAction {}
export interface EventApplyPlatformState {
  eventApplyPlatforms: {
    label: string;
    value: number;
    iconUrl: string;
    displayOrder: number;
    displayYn: 'Y' | 'N';
  }[];
}
const eventApplyPlatformStore = create<EventApplyPlatformState & EventApplyPlatformAction>()(
  devtools(
    persist(
      set => ({
        eventApplyPlatforms: [
          {
            label: '웹사이트',
            value: 1,
            iconUrl: '',
            displayOrder: 6,
            displayYn: 'Y',
          },
          {
            label: '유튜브',
            value: 2,
            iconUrl: '',
            displayOrder: 5,
            displayYn: 'Y',
          },
          {
            label: '인스타그램',
            value: 3,
            iconUrl: '',
            displayOrder: 4,
            displayYn: 'Y',
          },
          {
            label: '블로그/카페',
            value: 4,
            iconUrl: '',
            displayOrder: 3,
            displayYn: 'Y',
          },
          {
            label: '페이스북',
            value: 5,
            iconUrl: '',
            displayOrder: 2,
            displayYn: 'Y',
          },
          {
            label: '기타',
            value: 6,
            iconUrl: '',
            displayOrder: 1,
            displayYn: 'Y',
          },
        ],
      }),
      { name: 'event-apply-platform' },
    ),
  ),
);
export default eventApplyPlatformStore;
