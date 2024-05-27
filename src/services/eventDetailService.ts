import { Event } from 'types/event';
import Api from './api';

// todo: Page type 공통 모듈에 추가
interface Page<T> {
  list: T[];
  pagination: any;
}
class EventDetailService extends Api {
  constructor() {
    super(`${process.env.REACT_APP_REST_API_URL}/v1/events`);
  }

  requestGetEventDetail = async (eventId: number) => {
    const { result } = await this.get<Event.Response.Detail>(`/${eventId}`);
    return result;
  };

  requestGetEventLinkHistory = async (eventId: number) => {
    const { result } = await this.get<Page<Event.Response.LinkHistory>>(`/${eventId}/link-history`);
    return result?.list;
  };

  requestRegisterLinkHistory = async (eventId: number) => {
    const { result } = await this.post<null, null>(`/${eventId}/link-history`);
    return result;
  };

  requestGetEventApplyHistory = async (eventId: number) => {
    const { result } = await this.get<Page<Event.Response.ApplyHistory>>(
      `/${eventId}/apply-history`,
    );
    return result?.list;
  };

  requestRegisterApplyHistory = async (eventId: number) => {
    const { result } = await this.post<null, null>(`/${eventId}/apply-history`);
    return result;
  };
}

export { EventDetailService };
