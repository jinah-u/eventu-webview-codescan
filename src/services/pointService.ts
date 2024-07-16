import Api from './api';
import { InformationOfMemberClassState } from '../pages/mypage/memberClass/MemberClass';

export interface HavePointResponse {
  point: number;
}
export interface PointType {
  pointTypeId: number;
  pointTypeCode: number;
  pointTypeName: string;
  occurrenceType: string;
  occurrenceDescription: string;
  occurrenceCondition: string;
  point: number;
  applyTime: number;
  extinctYn: string;
  extinctTime: number;
  getFigureLimit: number;
  getLimitUnit: string;
  accumulationPointApplyYn: string;
  registerDtm: string;
  memberId: number;
  memberClassId: number;
  eventParticipantAchievePointId: number;
}
export interface PointHistory {
  pointHistoryId: number;
  pointTypeId: number;
  pointTypeCode: number;
  memberId: number;
  occurrenceType: string;
  point: number;
  getScheduleDtm: string;
  extinctScheduleDtm: string;
  occurrenceDtm: string;
}
export interface InformationOfPointState {
  havePoint: number;
  getSchedulePoint: number;
  extinctSchedulePoint: number;
  pointHistoryList: PointHistory[];
}

class PointService extends Api {
  path = '/v1/points';
  constructor() {
    super(`${process.env.REACT_APP_REST_API_URL}`);
    this.instance.interceptors.request.use(config => {
      const accessToken = localStorage.getItem('accessToken');
      config.headers.set('Authorization', `Bearer ${accessToken}`);

      if (process.env.REACT_APP_REST_ENV === 'DEV') {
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

  getPointTypes = () => this.get<PointType[]>(`${this.path}/types`);

  getInformationOfPoint = () => {
    return this.get<InformationOfPointState>(this.path);
  };

  getCurrentHavePoint = () => {
    return this.get<HavePointResponse>(`${this.path}/have-points`);
  };

  getInformationOfMemberClass = () =>
    this.get<InformationOfMemberClassState>(`${this.path}/member-class`);
}

export default PointService;
