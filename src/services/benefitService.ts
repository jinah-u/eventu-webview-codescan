import Api from './api';
import { HavePointResponse } from './pointService';
import { MagazineCategory, MagazineItem, MagazineListRequest } from '../types/magazine';
import { Page } from '../types/pagination';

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
    super(`${process.env.REACT_APP_REST_API_URL}/v1/benefits`);
  }
  getInformationOfAttendance = async () => this.get<InformationOfAttendance>(`/attendance`);
  requestTodayOfAttendance = async () => this.get<InformationOfAttendance>('attendance/check');
  requestConsecutiveReward = async (request: RecordHistoryRequest) =>
    this.post<InformationOfAttendance, RecordHistoryRequest>('attendance/consecutive', request);

  getInformationOfMission = async () => this.get<InformationOfMission>('/mission');

  requestMissionReward = async (request: RecordHistoryRequest) =>
    this.post<InformationOfMission, RecordHistoryRequest>('/mission/reward', request);
  checkViewFeedToday = async () => this.get<FeedCheckResponse>(`/feed/check`);
  //viewFeed = async () => this.post<HavePointResponse, unknown>('/feed');
  viewFeed = async () => this.post('/feed/view');
  findHiddenCard = async (request: FindHiddenCardRequest) =>
    this.post<HavePointResponse, FindHiddenCardRequest>(`/feed/hidden-card`, request);
  viewMagazine = async (request: ViewMagazineRequest) =>
    this.get<HavePointResponse>(`/magazine`, request);

  getMagazineList = async (params: MagazineListRequest) => {
    const { page, perPage } = params;
    const response = await this.get<Page<MagazineItem>>(
      `/magazine?page=${page}&perPage=${perPage}`,
    );
    if (response.code === '000000') {
      return response.result;
    } else {
      throw new Error(response.messages.join(', '));
    }
  };

  getMagazineById = async (magazineId: number) => {
    const response = await this.get<MagazineItem>(`/magazine/${magazineId}`);
    if (response.code === '000000') {
      return response.result;
    } else {
      throw new Error(response.messages.join(', '));
    }
  };

  getHomeMagazineList = async () => {
    const response = await this.get<MagazineItem[]>(`/magazine/home`);
    if (response.code === '000000') {
      return response.result;
    } else {
      throw new Error(response.messages.join(', '));
    }
  };

  getHomeMagazineCategories = async () => {
    const response = await this.get<MagazineCategory[]>(`/magazine/home/category`);
    if (response.code === '000000') {
      return response.result;
    } else {
      throw new Error(response.messages.join(', '));
    }
  };

  viewFeedTab = async () => {
    const response = await this.get<unknown>('/feed/view');
    if (response.code === '000000') {
      return true;
    } else {
      throw new Error(response.messages.join(', '));
    }
  };
}
export default BenefitService;
