import NotificationService from '../../services/NotificationService';
import { createQueryKeys } from '@lukemorales/query-key-factory';
import dayjs from 'dayjs';

const service = new NotificationService();

const notificationQueryKeys = createQueryKeys('notification', {
  retrieveMyNotifications: () => ({
    queryKey: ['retrieveMyNotifications', dayjs().unix()],
    queryFn: async () => await service.retrieveMyNotifications(),
  }),
});
export default notificationQueryKeys;
