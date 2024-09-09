import { NotificationClassification, PushData } from 'types/push';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import dayjs from 'dayjs';

interface NotificationState {
  notifications: PushData[];
  notificationClassification: NotificationClassification;
}

interface NotificationAction {
  setNotifications: (notifications: PushData[]) => void;
  setNotificationClassification: (classification: NotificationClassification) => void;
}

export const notificationStore = create<NotificationState & NotificationAction>()(
  persist(
    set => ({
      notifications: [],
      notificationClassification: 'interest',
      setNotifications: notifications => set({ notifications: notifications }),
      setNotificationClassification: classification =>
        set({ notificationClassification: classification }),
    }),
    { name: 'notifications' },
  ),
);

export const filteredNotifications = () =>
  notificationStore(state => {
    state.notifications
      .filter(
        notification =>
          notification.notificationClassification === state.notificationClassification,
      )
      .sort((a, b) => dayjs(b.deliveredDtm).diff(dayjs(a.deliveredDtm)));
  });
