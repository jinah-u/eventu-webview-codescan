import Api, { ERROR_CODE, EventURestResponse } from './api';
import {
  InviteCodeRequest,
  InviteCodeResponse,
  MyProfile,
  ModifyProfile,
  MemberProfile,
  ReportSelections,
  Report,
  PassCertRequest,
} from 'types/member';
import RequestQueue, { TokenType } from './RequestQueue';
import { AxiosError, AxiosResponse } from 'axios';
import { PostMessageService } from './messageService';
import { Page } from 'types/pagination';

let isRefreshing = false;
const requestQueue = new RequestQueue();

class MonthlyEventService extends Api {
  constructor() {
    const service = new PostMessageService();
    super(`${process.env.REACT_APP_REST_API_URL}`);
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

  checkSession = () => {
    return this.get<MyProfile>(`/v1/members/check-session`);
  };

  getMyInviteCode = () => {
    return this.get<InviteCodeResponse>(`/v1/members/invite-code`);
  };

  registerInviteCode = (request: InviteCodeRequest) => {
    return this.post<undefined, InviteCodeRequest>(`/v1/members/invite-code`, request);
  };

  checkNickname = async (nickname: string) => {
    return this.get(`/v1/members/check-nickname/${nickname}`);
  };

  updateProfile = async (request: ModifyProfile) => {
    return this.post<undefined, ModifyProfile>(`/v1/members/profile`, request);
  };

  getMemberProfile = async (memberId: number) => {
    return this.get<MemberProfile>(`/v1/members/profile/${memberId}`);
  };

  getReportSelections = async () => {
    return this.get<Page<ReportSelections>>(`/v1/members/report/selections`);
  };

  reportMember = async (report: Report) => {
    return this.post<undefined, Report>(`/v1/members/report`, report);
  };

  isReportMember = async (reportMemberId: number) => {
    return this.get(`/v1/members/report`, { reportMemberId: reportMemberId });
  };

  requestPassPhone = async () => {
    return this.post<PassCertRequest, undefined>('/v1/members/phone');
  };

  withdrawMember = async () => {
    return this.delete('/v1/members/withdraw');
  };

  logout = async () => {
    return this.post(`/v1/members/logout`);
  };
}

export default MonthlyEventService;
