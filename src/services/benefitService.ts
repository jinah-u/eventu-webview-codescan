import Api, { Page } from './api';
import { HavePointResponse } from './pointService';
import { MagazineItem, MagazineListRequest } from '../types/magazine';

export interface InformationOfAttendance {
  attendanceCount: number;
  attendanceToday: boolean;
  attendance3Days: boolean;
  attendance5Days: boolean;
  attendance7Days: boolean;
}

export interface RecordHistoryRequest {
  pointTypeCode: number;
}

export interface Mission {
  rewardReceived: boolean;
  completed: boolean;
}
export interface InformationOfMission {
  attendance: Mission;
  event: Mission;
  feed: Mission;
  todayOfMission: Mission;
}

interface FindHiddenCardRequest {
  feedId: number;
  pointTypeCode: number;
}

interface ViewMagazineRequest {
  magazineId: number;
  pointTypeCode: number;
}

interface FeedCheckResponse {
  feedCheck: boolean;
}

class BenefitService extends Api {
  constructor() {
    // super(`${process.env.REACT_APP_REST_API_URL}/v1/benefits`);
    super(`http://localhost:8080/v1/benefits`);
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
  getInformationOfAttendance = async () => this.get<InformationOfAttendance>(`/attendance`);
  requestTodayOfAttendance = async () =>
    this.post<InformationOfAttendance, RecordHistoryRequest>('attendance/check', {
      pointTypeCode: 5,
    });
  requestConsecutiveReward = async (request: RecordHistoryRequest) =>
    this.post<InformationOfAttendance, RecordHistoryRequest>('attendance/consecutive', request);

  getInformationOfMission = async () => this.get<InformationOfMission>('/mission');

  requestMissionReward = async (request: RecordHistoryRequest) =>
    this.post<InformationOfMission, RecordHistoryRequest>('/mission/reward', request);
  checkViewFeedToday = async () => this.get<FeedCheckResponse>(`/feed/check`);
  viewFeed = async () => this.post<HavePointResponse, unknown>('/feed');

  findHiddenCard = async (request: FindHiddenCardRequest) =>
    this.post<HavePointResponse, FindHiddenCardRequest>(`/feed/hidden-card`, request);
  viewMagazine = async (request: ViewMagazineRequest) =>
    this.get<HavePointResponse>(`/magazine`, request);

  getMagazineList = async (params: MagazineListRequest) => {
    const { page, perPage } = params;
    const response = await this.get<Page<MagazineItem>>(
      `/magazine?displayYnDate=${Date.now() / 1000}&page=${page}&perPage=${perPage}`,
    );
    if (response.code === '000000') {
      return response.result;
    } else {
      throw new Error(response.messages.join(', '));
    }
  };
}
export default BenefitService;
