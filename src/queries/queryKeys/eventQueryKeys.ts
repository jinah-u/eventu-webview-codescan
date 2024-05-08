import { createQueryKeys } from '@lukemorales/query-key-factory';
import { EventWriteService } from 'services/eventWriteService';

const eventWriteService = new EventWriteService();
const eventQueryKeys = createQueryKeys('event', {
  checkApplyUrl: (eventApplyUrl: string) => ({
    queryKey: ['event', 'checkApplyUrl', eventApplyUrl],
    queryFn: async () => await eventWriteService.checkApplyUrlHandler(eventApplyUrl),
  }),
  getEventDetail: (eventId: number) => ({
    queryKey: ['event', 'getDetail', eventId],
    queryFn: async () => await eventWriteService.getEventDetailHandler(eventId),
  }),
});

export default eventQueryKeys;
