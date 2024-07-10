import Api from './api';
import {
  ApplyResponse,
  MonthlyEventResponse,
  MyAddress,
  MyEventAddress,
  WinningAddress,
} from 'types/monthlyEvent';
import { Page } from '../types/pagination';

class MonthlyEventService extends Api {
  constructor() {
    super(`${process.env.REACT_APP_REST_API_URL}`);
    this.instance.interceptors.request.use(config => {
      const accessToken = localStorage.getItem('accessToken');
      config.headers.set('Authorization', `Bearer ${accessToken}`);

      if (process.env.REACT_APP_REST_ENV === 'LOCAL') {
        config.headers.set('Authorization', 'KJOR756465');
      }

      return config;
    });

    this.instance.interceptors.response.use(
      response => {
        return response;
      },
      error => {
        return Promise.reject(error);
      },
    );
  }

  getMonthlyEventList = () => {
    return this.get<Page<MonthlyEventResponse>>(`/v1/monthly-events/inprogress`);
  };

  getHomeMonthlyEventList = () => {
    const platformId = 4;
    return this.get<MonthlyEventResponse>(`/v1/platforms/${platformId}/event`);
  };

  getMonthlyEvent = (status: string, eventId: number) => {
    return this.get<MonthlyEventResponse>(`/v1/monthly-events/${status}/${eventId}`);
  };

  applyMonthlyEvent = (eventId: number) => {
    return this.post<ApplyResponse, undefined>(`/v1/monthly-events/${eventId}`);
  };

  getMyAddress = () => {
    return this.get<MyAddress>(`/v1/my/monthly-events/address`);
  };

  getMyEventWinningAddress = (applicantId: number) => {
    return this.get<MyEventAddress>(`/v1/my/monthly-events/${applicantId}/address`);
  };

  registerWinningAddress = (address: WinningAddress) => {
    return this.post<undefined, WinningAddress>(`/v1/my/monthly-events/address`, address);
  };
}

export default MonthlyEventService;
