import { Push } from 'types';
import { create } from 'zustand';

interface NotificationState {
  notifications: Push.PushData[];
  notificationClassification: Push.NotificationClassification;
}

interface NotificationAction {
  setNotifications: (notifications: Push.PushData[]) => void;
  setNotificationClassification: (classification: Push.NotificationClassification) => void;
}

export const notificationStore = create<NotificationState & NotificationAction>()(set => ({
  notifications: [],
  notificationClassification: 'interest',
  setNotifications: notifications => set({ notifications: notifications }),
  setNotificationClassification: classification =>
    set({ notificationClassification: classification }),
}));
