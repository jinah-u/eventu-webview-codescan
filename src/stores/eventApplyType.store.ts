import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

export interface EventApplyTypeAction {}
export interface EventApplyTypeState {
  eventApplyTypes: {
    label: string;
    value: number;
    displayOrder: number;
    displayYn: string;
  }[];
}
const eventApplyTypeStore = create<EventApplyTypeState & EventApplyTypeAction>()(
  devtools(
    persist(
      set => ({
        eventApplyTypes: [
          {
            label: '팔로우/구독',
            value: 1,
            displayOrder: 14,
            displayYn: 'Y',
          },
          {
            label: '단순응모',
            value: 2,
            displayOrder: 13,
            displayYn: 'Y',
          },
          {
            label: '체험단',
            value: 3,
            displayOrder: 12,
            displayYn: 'Y',
          },
          {
            label: '퀴즈',
            value: 4,
            displayOrder: 11,
            displayYn: 'Y',
          },
          {
            label: '즉석당첨',
            value: 5,
            displayOrder: 10,
            displayYn: 'Y',
          },
          {
            label: '선착순',
            value: 6,
            displayOrder: 9,
            displayYn: 'Y',
          },
        ],
      }),
      { name: 'event-apply-type' },
    ),
  ),
);
export default eventApplyTypeStore;
