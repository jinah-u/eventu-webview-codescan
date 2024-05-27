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
    queryKey: ['event', 'getEventDetail', eventId],
    queryFn: async () => await eventDetailService.requestGetEventDetail(eventId),
  }),
  getEventLinkHistory: (eventId: number) => ({
    queryKey: ['event', 'getEventLinkHistory', eventId],
    queryFn: async () => await eventDetailService.requestGetEventLinkHistory(eventId),
  }),
  getEventApplyHistory: (eventId: number) => ({
    queryKey: ['event', 'getEventApplyHistory', eventId],
    queryFn: async () => await eventDetailService.requestGetEventApplyHistory(eventId),
  }),
});

export default eventQueryKeys;
