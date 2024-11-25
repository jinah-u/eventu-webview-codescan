import api from './api';
import { Push } from 'types';
import { Pagination } from '../types';

export interface ReadNotificationProps {
  pushIds: number[];
}

class NotificationService extends api {
  constructor() {
    super(`${process.env.REACT_APP_REST_API_URL}/v1/fcms`);
  }

  retrieveMyNotifications = async () => this.get<Push.PushData[]>('notification');

  retrieveInfiniteNotifications = async (searchParams: URLSearchParams) => {
    const { code, result } = await this.get<Pagination.Page<Push.PushData>>(
      'notification',
      searchParams,
    );
    if (code === '000000') {
      return result;
    }
  };

  readNotifications = async (pushIds: ReadNotificationProps) =>
    this.post<unknown, ReadNotificationProps>('read', pushIds);
}
export default NotificationService;
