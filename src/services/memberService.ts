import Api from './api';
import { InviteCodeRequest, InviteCodeResponse, MemberProfile, ModifyProfile } from 'types/member';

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
        return Promise.resolve(error.response);
      },
    );
  }

  checkSession = () => {
    return this.get<MemberProfile>(`/v1/members/check-session`);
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

  withdrawMember = async () => {
    return this.delete('/v1/members/withdraw');
  };

  logout = async () => {
    return this.post(`/v1/members/logout`);
  };
}

export default MonthlyEventService;
