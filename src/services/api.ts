import axios, { AxiosError, AxiosInstance, AxiosResponse } from 'axios';
import { PostMessageService } from './messageService';
import RequestQueue, { TokenType } from './RequestQueue';
import { v4 } from 'uuid';
import { Token } from '../types/member';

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

let isRefreshing = false;

const requestQueue = new RequestQueue();

const postMessageService = new PostMessageService();

const clearToken = () => {
  localStorage.removeItem('accessToken');
  localStorage.removeItem('refreshToken');
  requestQueue.clear();
  isRefreshing = false;
};

class Api {
  instance: AxiosInstance;
  constructor(baseUrl: string) {
    this.instance = axios.create({
      baseURL: baseUrl,
      withCredentials: true,
    });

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
        if (originalRequest?.url?.includes('/v1/members/refresh-token')) {
          return Promise.resolve(error.response);
        }

        if (
          (errorStatus === 401 && errorData?.code === ERROR_CODE.INVALID_REFRESH_TOKEN) ||
          errorData?.code === ERROR_CODE.INVALID_ACCESS_TOKEN
        ) {
          if (!isRefreshing) {
            isRefreshing = true;
            const payload = {};
            if (errorData?.code === ERROR_CODE.INVALID_ACCESS_TOKEN) {
              if (postMessageService.isWebView) {
                postMessageService.postMessage({ type: 'refresh-token', payload });
              } else {
                this.refreshToken()
                  .then(response => {
                    if (response.code === '000000') {
                      const _accessToken = response.result.accessToken;
                      const _refreshToken = response.result.refreshToken;

                      window.eventTarget.dispatchEvent(
                        new CustomEvent<{ accessToken: string; refreshToken: string }>(
                          'access-token',
                          {
                            detail: {
                              accessToken: _accessToken,
                              refreshToken: _refreshToken,
                            },
                          },
                        ),
                      );
                    } else {
                      alert(response.messages.join('\n'));
                      clearToken();
                    }
                  })
                  .catch(() => {
                    clearToken();
                  });
              }
            } else {
              if (postMessageService.isWebView) {
                postMessageService.postMessage({ type: 'log-in', payload });
              } else {
                // TODO
                const uuid = v4();
                window.open(
                  `${process.env.REACT_APP_REST_API_URL}/oauth2/authorization/kakao?uuid=${uuid}&platformId=4`,
                  '_blank',
                );
                const listener: EventListener = () => {
                  if (document.visibilityState === 'visible') {
                    this.getToken(uuid)
                      .then(response => {
                        if (response.code === '000000') {
                          const _accessToken = response.result.accessToken;
                          const _refreshToken = response.result.refreshToken;

                          window.eventTarget.dispatchEvent(
                            new CustomEvent<{ accessToken: string; refreshToken: string }>(
                              'access-token',
                              {
                                detail: {
                                  accessToken: _accessToken,
                                  refreshToken: _refreshToken,
                                },
                              },
                            ),
                          );
                        } else {
                          alert(response.messages.join('\n'));
                          clearToken();
                        }
                      })
                      .finally(() => {
                        window.removeEventListener('visibilitychange', listener);
                      })
                      .catch(() => {
                        clearToken();
                      });
                  }
                };

                window.addEventListener('visibilitychange', listener);
              }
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

        /*
        // TODO
        if (errorData && errorData.code !== '000000') {
          // 공통 에러 처리, 에러 코드 반환 시 에러 메세지 팝업 모달 노출
          let modalData: Modal.ModalData = {
            modalType: 'alert',
            title: [{ content: errorData.messages.join(', ') }],
            btns: [{ btnType: 'primaryFilled', title: '확인' }],
          };
          postMessageService.postMessage({
            type: 'modal',
            payload: modalData,
          });
        }*/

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

  getToken = async (uuid: string) => {
    return this.get<Token>(`${process.env.REACT_APP_REST_API_URL}/v1/members/token/${uuid}`);
  };

  refreshToken = async () => {
    return this.post<Token, undefined>(
      `${process.env.REACT_APP_REST_API_URL}/v1/members/refresh-token`,
    );
  };
}

export default Api;
