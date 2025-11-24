import axios, { AxiosRequestConfig } from 'axios';
import Api, { EventURestResponse } from './api';
import { Pagination, Member } from 'types';

class MemberService extends Api {
  constructor() {
    super(`${process.env.REACT_APP_REST_API_URL}`);
  }

  checkSession = () => {
    return this.get<Member.MyProfile>(`/v1/members/check-session`);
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
    return axios.get<EventURestResponse<Member.MyProfile>>(
      `${process.env.REACT_APP_REST_API_URL}/v1/members/check-session`,
      config,
    );
  };

  getMyInviteCode = () => {
    return this.get<Member.InviteCodeResponse>(`/v1/members/invite-code`);
  };

  registerInviteCode = (request: Member.InviteCodeRequest) => {
    return this.post<undefined, Member.InviteCodeRequest>(`/v1/members/invite-code`, request);
  };

  checkNickname = async (nickname: string) => {
    return this.get(`/v1/members/check-nickname/${nickname}`);
  };

  updateProfile = async (request: Member.ModifyProfile) => {
    return this.post<undefined, Member.ModifyProfile>(`/v1/members/profile`, request);
  };

  getMemberProfile = async (memberId: number) => {
    return this.get<Member.MemberProfile>(`/v1/members/profile/${memberId}`);
  };

  getReportSelections = async () => {
    return this.get<Pagination.Page<Member.ReportSelections>>(`/v1/members/report/selections`);
  };

  reportMember = async (report: Member.Report) => {
    return this.post<undefined, Member.Report>(`/v1/members/report`, report);
  };

  isReportMember = async (reportMemberId: number) => {
    return this.get(`/v1/members/report`, { reportMemberId: reportMemberId });
  };

  requestPassPhone = async () => {
    return this.post<Member.PassCertRequest, undefined>('/v1/members/phone');
  };

  withdrawMember = async () => {
    return this.delete('/v1/members/withdraw');
  };

  getMyDi = async () => {
    return this.get<Member.DiResponse>(`/v1/members/me/di`);
  };

  logout = async () => {
    return this.post(`/v1/members/logout`);
  };

  getMemberPushSetting = async () => {
    return this.get<Pagination.Page<Member.MemberPush>>(`/v1/members/push/settings`);
  };

  updateMemberPushSetting = async (params: Member.MemberPush[]) => {
    return this.post<number, Member.MemberPush[]>(`/v1/members/push/settings`, params);
  };
}

export default MemberService;
