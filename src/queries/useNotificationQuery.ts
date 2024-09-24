import { useMutation, useQuery } from '@tanstack/react-query';
import notificationQueryKeys from './queryKeys/notificationQueryKeys';
import NotificationService from '../services/NotificationService';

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
