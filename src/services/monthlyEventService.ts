import Api from './api';

import { Pagination, MonthlyEvent } from 'types';

class MonthlyEventService extends Api {
  constructor() {
    super(`${process.env.REACT_APP_REST_API_URL}`);
  }

  getMonthlyEventList = () => {
    return this.get<Pagination.Page<MonthlyEvent.Response>>(`/v1/monthly-events/inprogress`);
  };

  getHomeMonthlyEvent = () => {
    const platformId = 4;
    return this.get<MonthlyEvent.Response>(`/v1/platforms/${platformId}/event`);
  };

  getMonthlyEvent = (status: string, eventId: number) => {
    return this.get<MonthlyEvent.Response>(`/v1/monthly-events/${status}/${eventId}`);
  };

  getMyMonthlyEvent = (eventId: number) => {
    return this.get<MonthlyEvent.Response>(`/v1/my/monthly-events/event/${eventId}`);
  };

  confirmMyMonthlyEvent = (applicantId: number) => {
    return this.put<MonthlyEvent.ConfirmResponse, undefined>(
      `/v1/my/monthly-events/${applicantId}`,
    );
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
    return this.post<MonthlyEvent.ApplyResponse, undefined>(`/v1/monthly-events/${eventId}`);
  };

  getMyAddress = () => {
    return this.get<MonthlyEvent.MyAddress>(`/v1/my/monthly-events/address`);
  };

  getMyEventWinningAddress = (applicantId: number) => {
    return this.get<MonthlyEvent.MyEventAddress>(`/v1/my/monthly-events/${applicantId}/address`);
  };

  registerWinningAddress = (address: MonthlyEvent.WinningAddress) => {
    return this.post<undefined, MonthlyEvent.WinningAddress>(
      `/v1/my/monthly-events/${address.applicantId}/address`,
      address,
    );
  };
}

export default MonthlyEventService;
