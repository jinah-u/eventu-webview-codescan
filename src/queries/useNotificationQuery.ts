import { useInfiniteQuery, useMutation, useQuery } from '@tanstack/react-query';
import notificationQueryKeys from './queryKeys/notificationQueryKeys';
import NotificationService from '../services/NotificationService';
import { Pagination, Push } from '../types';

const notificationService = new NotificationService();
export const useMyNotifications = () => {
  return useQuery({ ...notificationQueryKeys.retrieveMyNotifications() });
};

export const useReadNotificationMutation = () => {
  return useMutation({
    mutationKey: ['readNotification'],
    mutationFn: notificationService.readNotifications,
  });
};
export const useNotificationInfiniteQuery = (
  notificationClassification: Push.NotificationClassification,
) => {
  return useInfiniteQuery<Pagination.Page<Push.PushData>>({
    queryKey: ['infiniteNotificationList', notificationClassification],
    queryFn: async ({ pageParam }) => {
      await new Promise(resolve => setTimeout(resolve, 500));
      const searchParams: URLSearchParams = new URLSearchParams();
      searchParams.set('perPage', '10');
      searchParams.set('page', `${pageParam}`);
      searchParams.set('sortField', notificationClassification);
      return await notificationService.retrieveInfiniteNotifications(searchParams);
    },
    initialPageParam: 1,
    getNextPageParam: ({ pagination: { page, totalPage } }) => {
      return page < 10 && page < totalPage ? page + 1 : undefined;
    },
    staleTime: 1000 * 60 * 10,
  });
};
