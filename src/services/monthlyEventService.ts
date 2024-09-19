import Api from './api';
import {
  ApplyResponse,
  MonthlyEventResponse,
  MyAddress,
  MyEventAddress,
  MyMonthlyEventConfirmResponse,
  MyMonthlyEventResponse,
  WinningAddress,
} from 'types/monthlyEvent';
import { Page } from 'types/pagination';

class MonthlyEventService extends Api {
  constructor() {
    super(`${process.env.REACT_APP_REST_API_URL}`);
  }

  getMonthlyEventList = () => {
    return this.get<Page<MonthlyEventResponse>>(`/v1/monthly-events/inprogress`);
  };

  getHomeMonthlyEventList = () => {
    const platformId = 4;
    return this.get<MonthlyEventResponse>(`/v1/platforms/${platformId}/event`);
  };

  getMonthlyEvent = (status: string, eventId: number) => {
    return this.get<MonthlyEventResponse>(`/v1/monthly-events/${status}/${eventId}`);
  };

  getMyMonthlyEvent = (eventId: number) => {
    return this.get<MyMonthlyEventResponse>(`/v1/my/monthly-events/event/${eventId}`);
  };

  confirmMyMonthlyEvent = (applicantId: number) => {
    return this.put<MyMonthlyEventConfirmResponse, undefined>(
      `/v1/my/monthly-events/${applicantId}`,
    );
  };

  applyMonthlyEvent = (eventId: number) => {
    return this.post<ApplyResponse, undefined>(`/v1/monthly-events/${eventId}`);
  };

  getMyAddress = () => {
    return this.get<MyAddress>(`/v1/my/monthly-events/address`);
  };

  getMyEventWinningAddress = (applicantId: number) => {
    return this.get<MyEventAddress>(`/v1/my/monthly-events/${applicantId}/address`);
  };

  registerWinningAddress = (address: WinningAddress) => {
    return this.post<undefined, WinningAddress>(
      `/v1/my/monthly-events/${address.applicantId}/address`,
      address,
    );
  };
}

export default MonthlyEventService;
