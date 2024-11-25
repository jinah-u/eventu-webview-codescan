import { Push } from 'types';
import { create } from 'zustand';
import { Pagination } from '../types';
import { InfiniteData } from '@tanstack/react-query';

interface NotificationState {
  notifications: InfiniteData<Pagination.Page<Push.PushData>>;
  notificationClassification: Push.NotificationClassification;
}

interface NotificationAction {
  setNotifications: (notifications: InfiniteData<Pagination.Page<Push.PushData>>) => void;
  setNotificationClassification: (classification: Push.NotificationClassification) => void;
}

export const notificationStore = create<NotificationState & NotificationAction>()(set => ({
  notifications: {
    pages: [
      {
        list: [],
        pagination: {
          page: 1,
          perPage: 10,
          totalPage: 0,
          total: 0,
          sortType: '',
          sortField: '',
          offset: 0,
        },
      },
    ],
    pageParams: [],
  },
  notificationClassification: 'interest',
  setNotifications: notifications => set({ notifications: notifications }),
  setNotificationClassification: classification =>
    set({ notificationClassification: classification }),
}));
