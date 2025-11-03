import api from './api';
import { Pagination } from '../types';
import Push from 'types/push';

export interface RequestReadNotification {
  sendIds?: number[];
  taskIds?: number[];
}

class NotificationService extends api {
  constructor() {
    super(`${process.env.REACT_APP_REST_API_URL}/v1/fcms`);
    // super(`http://localhost:8080`);
  }

  retrieveInfiniteNotifications = async (searchParams: URLSearchParams) => {
    const { code, result } = await this.get<Pagination.Page<Push.PushSendData>>(
      '/v1/fcms/notification/list',
      searchParams,
    );
    if (code === '000000') {
      return result;
    }
  };

  readNotifications = async (request: RequestReadNotification) =>
    await this.post<unknown, RequestReadNotification>('/v1/fcms/read/notifications', request);
}
export default NotificationService;
