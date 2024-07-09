import Api from './api';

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

class BenefitService extends Api {
  constructor() {
    super(`${process.env.REACT_APP_REST_API_URL}/v1/benefits`);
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
  getInformationOfAttendance = async () => this.get<InformationOfAttendance>(`/attendance`);
  requestTodayOfAttendance = async () =>
    this.post<InformationOfAttendance, RecordHistoryRequest>('attendance/check', {
      pointTypeCode: 6,
    });
  requestConsecutiveReward = async (request: RecordHistoryRequest) =>
    this.post<InformationOfAttendance, RecordHistoryRequest>('attendance/reward', request);
}
export default BenefitService;
