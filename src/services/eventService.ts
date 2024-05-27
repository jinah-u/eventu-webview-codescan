import { Event } from 'types/event';
import Api from './api';

class EventService extends Api {
  constructor() {
    super(`${process.env.REACT_APP_REST_API_URL}/v1/events`);
  }

  requestEventCodes = async () => {
    const { result } = await this.get<Event.Response.Codes>('/codes');
    return result;
  };
}

export { EventService };
