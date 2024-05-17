import { createQueryKeys } from '@lukemorales/query-key-factory';
import { EventDetailService } from 'services/eventDetailService';
import { EventWriteService } from 'services/eventWriteService';
import { Event } from 'types/event';

const eventWriteService = new EventWriteService();
const eventDetailService = new EventDetailService();

const eventQueryKeys = createQueryKeys('event', {
  getIsEventExist: (event: Event.Request.Existence) => ({
    queryKey: ['event', 'getIsEventExist', event],
    queryFn: async () => await eventWriteService.requestIsEventExist(event),
  }),
  getEventDetail: (eventId: number) => ({
    queryKey: ['event', 'getDetail', eventId],
    queryFn: async () => await eventDetailService.requestGetEventDetail(eventId),
  }),
});

export default eventQueryKeys;
