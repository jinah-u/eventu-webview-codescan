import Api from './api';
import { Magazine, Pagination } from 'types';

interface PointHistory {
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

export interface InformationOfAttendance {
  attendanceCount: number;
  attendanceToday: boolean;
  attendance3Days: boolean;
  attendance5Days: boolean;
  attendance7Days: boolean;
  history?: PointHistory[];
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
  video: Mission;
  todayOfMission: Mission;
  todayOfMission2X: Mission;
  history?: PointHistory[];
}
interface FeedCheckResponse {
  feedCheck: boolean;
}
interface FeedHiddenCardRewardResponse {
  receivedPoint: number;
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

  getMagazineList = async (params: Magazine.ListRequest) => {
    const { page, perPage } = params;
    const response = await this.get<Pagination.Page<Magazine.Item>>(
      `/magazine?page=${page}&perPage=${perPage}`,
    );
    if (response.code === '000000') {
      return response.result;
    } else {
      throw new Error(response.messages.join(', '));
    }
  };

  getMagazineById = async (magazineId: number) => {
    const response = await this.get<Magazine.Item>(`/magazine/${magazineId}`);
    if (response.code === '000000') {
      return response.result;
    } else {
      throw new Error(response.messages.join(', '), {
        cause: { result: response.result, code: response.code },
      });
    }
  };

  getHomeMagazineList = async (magazineCategoryId: number) => {
    const response = await this.get<Magazine.Item[]>(`/magazine/home/${magazineCategoryId}`);
    if (response.code === '000000') {
      return response.result;
    } else {
      throw new Error(response.messages.join(', '));
    }
  };

  getHomeMagazineCategories = async () => {
    const response = await this.get<Magazine.Category[]>(`/magazine/home/category`);
    if (response.code === '000000') {
      return response.result;
    } else {
      throw new Error(response.messages.join(', '));
    }
  };

  viewFeedTab = async () => {
    const response = await this.get<unknown>('/feed/view');
    if (response.code === '000000' || response.code === '500110') {
      return true;
    } else {
      throw new Error(response.messages.join(', '));
    }
  };

  rewardFeedHiddenCard = () => {
    return this.post<FeedHiddenCardRewardResponse, void>(`/feed/hidden-card/reward`);
  };
}
export default BenefitService;
