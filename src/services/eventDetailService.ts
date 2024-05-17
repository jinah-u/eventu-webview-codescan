import { Event } from 'types/event';
import Api from './api';

class EventDetailService extends Api {
  constructor() {
    super(`${process.env.REACT_APP_REST_API_URL}/v1/events`);
  }

  requestGetEventDetail = async (eventId: number) => {
    const { result } = await this.get<Event.Response.Detail>(`/${eventId}`);

    return result;
  };
}

export { EventDetailService };
