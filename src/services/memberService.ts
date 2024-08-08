import axios, { AxiosRequestConfig } from 'axios';
import Api, { EventURestResponse } from './api';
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
import { Page } from 'types/pagination';

class MonthlyEventService extends Api {
  constructor() {
    super(`${process.env.REACT_APP_REST_API_URL}`);
  }

  checkSession = () => {
    return this.get<MyProfile>(`/v1/members/check-session`);
  };

  checkSessionWithoutIntercept = () => {
    const headers: { [key: string]: string } = {};
    const accessToken = localStorage.getItem('accessToken');
    headers['Authorization'] = `Bearer ${accessToken}`;
    if (process.env.REACT_APP_REST_ENV === 'LOCAL') {
      const refreshToken = localStorage.getItem('refreshToken');
      if (refreshToken) {
        headers['RefreshToken'] = refreshToken;
      }
    }

    const config: AxiosRequestConfig = {
      withCredentials: true,
      headers,
    };
    return axios.get<EventURestResponse<MyProfile>>(
      `${process.env.REACT_APP_REST_API_URL}/v1/members/check-session`,
      config,
    );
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
