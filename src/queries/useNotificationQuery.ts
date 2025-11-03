import { useInfiniteQuery, useMutation } from '@tanstack/react-query';
import NotificationService from '../services/NotificationService';
import { Pagination } from '../types';
import Push from 'types/push';

const notificationService = new NotificationService();

export const useReadNotificationMutation = () => {
  return useMutation({
    mutationKey: ['readNotification'],
    mutationFn: notificationService.readNotifications,
  });
};
export const useNotificationInfiniteQuery = (notificationCategory: Push.Category) => {
  return useInfiniteQuery<Pagination.Page<Push.PushSendData>>({
    queryKey: ['infiniteNotificationList', notificationCategory],
    queryFn: async ({ pageParam }) => {
      await new Promise(resolve => setTimeout(resolve, 500));
      const searchParams: URLSearchParams = new URLSearchParams();
      searchParams.set('perPage', '10');
      searchParams.set('page', `${pageParam}`);
      searchParams.set('sortField', notificationCategory);
      return await notificationService.retrieveInfiniteNotifications(searchParams);
    },
    initialPageParam: 1,
    getNextPageParam: ({ pagination: { page, totalPage } }) => {
      return page < 10 && page < totalPage ? page + 1 : undefined;
    },
    staleTime: 1000 * 60 * 10,
  });
};
