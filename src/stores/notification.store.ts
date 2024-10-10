import { NotificationClassification, PushData } from 'types/push';
import { create } from 'zustand';

interface NotificationState {
  notifications: PushData[];
  notificationClassification: NotificationClassification;
}

interface NotificationAction {
  setNotifications: (notifications: PushData[]) => void;
  setNotificationClassification: (classification: NotificationClassification) => void;
}

export const notificationStore = create<NotificationState & NotificationAction>()(set => ({
  notifications: [],
  notificationClassification: 'interest',
  setNotifications: notifications => set({ notifications: notifications }),
  setNotificationClassification: classification =>
    set({ notificationClassification: classification }),
}));
