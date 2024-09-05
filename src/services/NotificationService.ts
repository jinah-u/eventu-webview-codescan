import api from './api';
import * as process from 'node:process';
import { PushData } from '../types/push';

class NotificationService extends api {
  constructor() {
    super(`${process.env.REACT_APP_REST_API_URL}/v1/fcms`);
  }

  retrieveMyNotifications = async () => this.get<PushData[]>('notification');
}
export default NotificationService;
