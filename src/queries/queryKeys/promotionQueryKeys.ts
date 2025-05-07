import { createQueryKeys } from '@lukemorales/query-key-factory';
import dayjs from 'dayjs';
import PromotionService from 'services/promotionService';

const api = new PromotionService();
const promotionQueryKeys = createQueryKeys('promotion', {
  getPromotionInfo: (promotionId: number) => ({
    queryKey: [promotionId, 'getPromotionInfo'],
    queryFn: async () => {
      return { ...(await api.getPromotionInfo(promotionId)), timestamp: dayjs().unix() };
    },
  }),
  getTicketList: (promotionId: number, containUsedTicket: boolean) => ({
    queryKey: [promotionId, 'getTicketList', containUsedTicket],
    queryFn: async () => {
      return await api.getTicketList(promotionId, containUsedTicket);
    },
  }),
  getApplicationList: (promotionId: number) => ({
    queryKey: [promotionId, 'getApplicationList'],
    queryFn: async () => {
      return await api.getApplicationList(promotionId);
    },
  }),
  getWinningList: (promotionId: number) => ({
    queryKey: [promotionId, 'getWinningList'],
    queryFn: async () => {
      return await api.getWinningList(promotionId);
    },
  }),
});

export default promotionQueryKeys;
