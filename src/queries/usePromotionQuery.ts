import { useMutation, useQuery } from '@tanstack/react-query';
import PromotionService from 'services/promotionService';
import promotionQueryKeys from './queryKeys/promotionQueryKeys';
import eventUQueryClient from './eventUQueryClient';

const usePromotionQuery = (promotionId: number) => {
  const api = new PromotionService();

  // queries
  const useGetPromotionInfo = (enabled?: boolean) => {
    return useQuery({
      ...promotionQueryKeys.getPromotionInfo(promotionId),
      enabled,
    });
  };
  const useGetTicketList = ({
    enabled,
    containUsedTicket,
  }: {
    enabled?: boolean;
    containUsedTicket: boolean;
  }) => {
    return useQuery({
      ...promotionQueryKeys.getTicketList(promotionId, containUsedTicket),
      enabled,
    });
  };
  const useGetApplicationList = (enabled?: boolean) => {
    return useQuery({
      ...promotionQueryKeys.getApplicationList(promotionId),
      enabled,
    });
  };
  const useGetWinningList = (enabled?: boolean) => {
    return useQuery({
      ...promotionQueryKeys.getWinningList(promotionId),
      enabled,
    });
  };

  // mutations
  const useApplyPromotion = () => {
    return useMutation({
      mutationFn: (inventoryId?: number) => api.applyPromotion(promotionId, inventoryId),
      onSuccess: () => {
        eventUQueryClient.refetchQueries({ queryKey: promotionQueryKeys._def });
      },
    });
  };

  return {
    useGetPromotionInfo,
    useGetTicketList,
    useGetApplicationList,
    useGetWinningList,
    useApplyPromotion,
  };
};

export default usePromotionQuery;
