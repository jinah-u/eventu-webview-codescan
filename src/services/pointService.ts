import Api from './api';
import { InformationOfMemberClassState } from '../pages/mypage/memberClass/MemberClass';
import { Pagination } from '../types';

export interface HavePointResponse {
  point: number;
}
export interface PointType {
  pointTypeId: number;
  pageCode: string;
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
}
export interface MaxRewardPoint {
  pointTypeCode: number;
  point: number;
}

class PointService extends Api {
  constructor() {
    super(`${process.env.REACT_APP_REST_API_URL}/v1/points`);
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

  getPointTypes = () => this.get<PointType[]>(`/types`);

  getInformationOfPoint = () => {
    return this.get<InformationOfPointState>('');
  };

  getCurrentHavePoint = () => {
    return this.get<HavePointResponse>(`/have-points`);
  };

  getInformationOfMemberClass = () => this.get<InformationOfMemberClassState>(`/member-class`);

  getInformationOfOtherMemberClass = (memberId: number) =>
    this.get<InformationOfMemberClassState>(`/member-class/${memberId}`);

  checkExpirePoints = async () => {
    return await this.get<number>('/expire-points');
  };

  async getInfinitePointHistories(searchParams: URLSearchParams) {
    const { code, result } = await this.get<Pagination.Page<PointHistory>>(
      `histories`,
      searchParams,
    );
    if (code === '000000') {
      return result;
    }
  }

  validateCanReceivePoint = (pointTypeCode: number) => {
    return this.get<void>(`can-receive?pointTypeCode=${pointTypeCode}`);
  };
  getMaxRewardPoints = () => {
    return this.get<MaxRewardPoint[]>('max-reward');
  };
}

export default PointService;
