import api from './api';
import { PushData } from '../types/push';

export interface ReadNotificationProps {
  pushIds: number[];
}

class NotificationService extends api {
  constructor() {
    super(`${process.env.REACT_APP_REST_API_URL}/v1/fcms`);
  }

  retrieveMyNotifications = async () => this.get<PushData[]>('notification');

  readNotifications = async (pushIds: ReadNotificationProps) =>
    this.post<unknown, ReadNotificationProps>('read', pushIds);
}
export default NotificationService;
