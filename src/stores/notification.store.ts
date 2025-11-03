import { create } from 'zustand';
import { Pagination } from '../types';
import { InfiniteData } from '@tanstack/react-query';
import Push from 'types/push';

interface NotificationState {
  notifications: InfiniteData<Pagination.Page<Push.PushSendData>>;
  notificationCategory: Push.Category;
}

interface NotificationAction {
  setNotifications: (notifications: InfiniteData<Pagination.Page<Push.PushSendData>>) => void;
  setNotificationCategory: (category: Push.Category) => void;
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
  notificationCategory: 'all',
  setNotifications: notifications => set({ notifications: notifications }),
  setNotificationCategory: category => set({ notificationCategory: category }),
}));
