import Api, { ERROR_CODE, EventURestResponse } from './api';
import {
  ApplyResponse,
  MonthlyEventResponse,
  MyAddress,
  MyEventAddress,
  WinningAddress,
} from 'types/monthlyEvent';
import { Page } from '../types/pagination';
import { AxiosError, AxiosResponse } from 'axios';
import RequestQueue, { TokenType } from './RequestQueue';
import { PostMessageService } from './messageService';

let isRefreshing = false;
const requestQueue = new RequestQueue();

class MonthlyEventService extends Api {
  constructor() {
    const service = new PostMessageService();
    super(`${process.env.REACT_APP_REST_API_URL}`);
    this.instance.interceptors.request.use(config => {
      const accessToken = localStorage.getItem('accessToken');
      config.headers.set('Authorization', `Bearer ${accessToken}`);

      /*if (process.env.REACT_APP_REST_ENV === 'DEV') {
        config.headers.set('Authorization', 'KJOR756465');
      }*/

      return config;
    });

    this.instance.interceptors.response.use(
      (response: AxiosResponse) => {
        return response;
      },
      (error: AxiosError) => {
        const errorStatus = error.response?.status;
        const errorData = error.response
          ? (error.response.data as EventURestResponse<undefined>)
          : null;
        const originalRequest = error.config;

        if (
          (errorStatus === 401 && errorData?.code === ERROR_CODE.INVALID_REFRESH_TOKEN) ||
          errorData?.code === ERROR_CODE.INVALID_ACCESS_TOKEN
        ) {
          console.warn('error code :: ', errorData?.code);
          localStorage.removeItem('accessToken');

          if (!isRefreshing) {
            isRefreshing = true;
            const payload = {};
            if (errorData?.code === ERROR_CODE.INVALID_ACCESS_TOKEN) {
              service.postMessage({ type: 'refresh-token', payload });
            } else {
              service.postMessage({ type: 'log-in', payload });
            }
          }

          window.eventTarget.addEventListener(
            'access-token',
            e => {
              console.warn('access-token!');
              isRefreshing = false;
              const tokenEvent = e as CustomEvent<{ key: string; value: string }>;
              const _accessToken = tokenEvent.detail.value;

              console.warn(_accessToken);
              localStorage.setItem('accessToken', _accessToken);
              requestQueue.resolveQueue({ accessToken: _accessToken });
            },
            { once: true },
          );

          return new Promise((resolve: (token?: TokenType) => void, reject) => {
            requestQueue.enqueue({ resolve, reject });
          }).then(token => {
            if (!!originalRequest && !!token) {
              originalRequest.headers?.set('Authorization', `Bearer ${token.accessToken}`);
            }
            return originalRequest && this.instance(originalRequest);
          });
        }

        return Promise.resolve(error.response);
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
