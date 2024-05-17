import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

export interface EventAnnouncementTypeAction {}
export interface EventAnnouncementTypeState {
  eventAnnouncementTypes: {
    label: string;
    value: number;
    displayOrder: number;
    displayYn: string;
  }[];
}
const eventAnnouncementTypeStore = create<
  EventAnnouncementTypeState & EventAnnouncementTypeAction
>()(
  devtools(set => ({
    eventAnnouncementTypes: [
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
  })),
);
export default eventAnnouncementTypeStore;
