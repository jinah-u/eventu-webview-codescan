import Api from './api';
import {
  ApplyResponse,
  MonthlyEventResponse,
  MyAddress,
  MyEventAddress,
  WinningAddress,
} from 'types/monthlyEvent';
import { Page } from '../types/pagination';
import { InviteCodeRequest, InviteCodeResponse } from '../types/member';

class MonthlyEventService extends Api {
  constructor() {
    const accessToken =
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3MTg3ODc5MTgsImV4cCI6MTcyNTc4NzkxOCwibWVtYmVySWQiOjE1NCwibWVtYmVyTmFtZSI6bnVsbCwicGhvbmUiOm51bGwsInBsYXRmb3JtSWQiOjQsInJvbGUiOltdfQ.JXeaVLU7O6zlTBwhps9B72oaH35-WfQS_Yb1U5G-NZs';
    const refreshToken =
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3MTg3ODc3MjEsImV4cCI6MTcyNjU2MzcyMSwibWVtYmVySWQiOjE1NCwibWVtYmVyTmFtZSI6bnVsbCwicGhvbmUiOm51bGwsInBsYXRmb3JtSWQiOjMsInJvbGUiOlsiUk9MRV9VU0VSIl19.1j8ToRaUdUYqTYrILhcsuH4HxQNkGIpga7DBNgBFh5c';

    super(`${process.env.REACT_APP_REST_API_URL}`);
    this.instance.interceptors.request.use(config => {
      // TODO token injection
      config.headers.set('Authorization', `Bearer ${accessToken}`);
      config.headers.set('Cookie', `refreshToken=${refreshToken}`);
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

  getMyInviteCode = () => {
    return this.get<InviteCodeResponse>(`/v1/members/invite-code`);
  };

  registerInviteCode = (request: InviteCodeRequest) => {
    return this.post<undefined, InviteCodeRequest>(`/v1/members/invite-code`, request);
  };
}

export default MonthlyEventService;
