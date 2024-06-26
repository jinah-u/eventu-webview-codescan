import Api from './api';
import { InviteCodeRequest, InviteCodeResponse, MemberProfile } from 'types/member';

class MonthlyEventService extends Api {
  constructor() {
    super(`${process.env.REACT_APP_REST_API_URL}`);
    this.instance.interceptors.request.use(config => {
      const accessToken = localStorage.getItem('accessToken');
      config.headers.set('Authorization', `Bearer ${accessToken}`);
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

  checkSession = () => {
    return this.get<MemberProfile>(`/v1/members/check-session`);
  };

  getMyInviteCode = () => {
    return this.get<InviteCodeResponse>(`/v1/members/invite-code`);
  };

  registerInviteCode = (request: InviteCodeRequest) => {
    return this.post<undefined, InviteCodeRequest>(`/v1/members/invite-code`, request);
  };
}

export default MonthlyEventService;
