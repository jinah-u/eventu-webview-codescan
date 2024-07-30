import axios, { AxiosError, AxiosInstance, AxiosResponse } from 'axios';
import { PostMessageService } from './messageService';
import RequestQueue, { TokenType } from './RequestQueue';

type RequestQueryParams = {
  [key: string]: any;
};
type HttpHeaders = {
  [key: string]: string;
};
export interface EventURestResponse<T> {
  code: string;
  messages: string[];
  result: T;
}
type ServerResponse<Response, Request> = AxiosResponse<EventURestResponse<Response>, Request>;

export const ERROR_CODE = {
  INVALID_ACCESS_TOKEN: '900201',
  INVALID_REFRESH_TOKEN: '900202',
  INVALID_TOKEN: '100001',
} as const;

export interface Page<T> {
  list: T[];
  pagination: {
    page: number;
    perPage: number;
    totalPage: number;
    offset: number;
    total: number;
  };
}
let isRefreshing = false;
const requestQueue = new RequestQueue();

class Api {
  instance: AxiosInstance;
  constructor(baseUrl: string) {
    this.instance = axios.create({
      baseURL: baseUrl,
      withCredentials: true,
    });

    const service = new PostMessageService();
    this.instance.interceptors.request.use(config => {
      const accessToken = localStorage.getItem('accessToken');
      config.headers.set('Authorization', `Bearer ${accessToken}`);

      if (process.env.REACT_APP_REST_ENV === 'LOCAL') {
        const refreshToken = localStorage.getItem('refreshToken');
        refreshToken && config.headers.set('RefreshToken', `${refreshToken}`);
      }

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
          localStorage.removeItem('accessToken');
          localStorage.removeItem('refreshToken');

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
              isRefreshing = false;
              const tokenEvent = e as CustomEvent<{ accessToken: string; refreshToken: string }>;
              const _accessToken = tokenEvent.detail.accessToken;
              const _refreshToken = tokenEvent.detail.refreshToken;

              localStorage.setItem('accessToken', _accessToken);
              if (process.env.REACT_APP_REST_ENV === 'LOCAL') {
                localStorage.setItem('refreshToken', _refreshToken);
              } else {
                localStorage.removeItem('refreshToken');
              }
              requestQueue.resolveQueue({ accessToken: _accessToken });
            },
            { once: true },
          );

          return new Promise((resolve: (token?: TokenType) => void, reject) => {
            requestQueue.enqueue({ resolve, reject });
          }).then(token => {
            if (!!originalRequest && !!token) {
              originalRequest.headers?.set('Authorization', `Bearer ${token.accessToken}`);
              if (process.env.REACT_APP_REST_ENV === 'LOCAL' && token.refreshToken) {
                originalRequest.headers?.set('RefreshToken', `${token.refreshToken}`);
              }
            }
            return originalRequest && this.instance(originalRequest);
          });
        }

        return Promise.resolve(error.response);
      },
    );
  }

  async get<Response>(
    url: string,
    params?: RequestQueryParams,
  ): Promise<EventURestResponse<Response>> {
    const response = await this.instance.get<Response, ServerResponse<Response, unknown>>(url, {
      params,
    });
    return response.data;
  }
  async post<Response, Request>(
    url: string,
    data?: Request,
    header?: HttpHeaders,
  ): Promise<EventURestResponse<Response>> {
    const response = await this.instance.post<Response, ServerResponse<Response, Request>, Request>(
      url,
      data,
      { headers: header },
    );
    return response.data;
  }
  async put<Response, Request>(url: string, data?: Request): Promise<EventURestResponse<Response>> {
    const response = await this.instance.put<Response, ServerResponse<Response, Request>, Request>(
      url,
      data,
    );
    return response.data;
  }
  async delete<Response>(
    url: string,
    params?: RequestQueryParams,
  ): Promise<EventURestResponse<Response>> {
    const response = await this.instance.delete<Response, ServerResponse<Response, unknown>>(url, {
      params,
    });
    return response.data;
  }
}
export default Api;
