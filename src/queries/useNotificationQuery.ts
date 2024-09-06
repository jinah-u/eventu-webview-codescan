import { useQuery } from '@tanstack/react-query';
import notificationQueryKeys from './queryKeys/notificationQueryKeys';

export const useMyNotifications = () => {
  return useQuery({ ...notificationQueryKeys.retrieveMyNotifications() });
};
