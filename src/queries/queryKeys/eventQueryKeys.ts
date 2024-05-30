import { createQueryKeys } from '@lukemorales/query-key-factory';
import { EventService } from 'services/eventService';
import { Event } from 'types/event';

const eventService = new EventService();

const eventQueryKeys = createQueryKeys('event', {
  getIsEventExist: (event: Event.Request.Existence) => ({
    queryKey: ['event', 'getIsEventExist', event],
    queryFn: async () => await eventService.requestIsEventExist(event),
  }),
  getEventDetail: (eventId: number) => ({
    queryKey: ['event', 'getEventDetail', eventId],
    queryFn: async () => await eventService.requestGetEventDetail(eventId),
  }),
  getEventLinkHistory: (eventId: number) => ({
    queryKey: ['event', 'getEventLinkHistory', eventId],
    queryFn: async () => await eventService.requestGetEventLinkHistory(eventId),
  }),
  getEventApplyHistory: (eventId: number) => ({
    queryKey: ['event', 'getEventApplyHistory', eventId],
    queryFn: async () => await eventService.requestGetEventApplyHistory(eventId),
  }),
  getEventInterest: (eventId: number) => ({
    queryKey: ['event', 'getEventInterest', eventId],
    queryFn: async () => await eventService.requestGetEventInterest(eventId),
  }),
});

export default eventQueryKeys;
