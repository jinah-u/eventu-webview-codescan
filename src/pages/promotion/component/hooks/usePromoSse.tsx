import dayjs from 'dayjs';
import useSse from 'hooks/useServerSentEvent';
import { useEffect, useState } from 'react';
import PromotionService from 'services/promotionService';
import { InventoryWithStatsResponse } from 'types/marketingPromotion';

interface SseResponse {
  promotionId: number;
  inventories: InventoryWithStatsResponse[];
}

const getActiveOne = (inventories: InventoryWithStatsResponse[] | undefined) => {
  if (!inventories || inventories?.length <= 0) {
    return null;
  }
  const now = dayjs();
  const activeOne = inventories
    .filter(item => item.activeStartDtm <= now.unix() && now.unix() <= item.activeEndDtm)
    .sort((a, b) => b.activeStartDtm - a.activeStartDtm) // 유효 시작일이 더 나중인 재고가 먼저 오도록 정렬
    .at(0);

  return activeOne ?? null;
};

const usePromoSse = (promotionId: number, enabled = true) => {
  const endpoint = `${new PromotionService().getBaseUrl()}/${promotionId}/subscribe`;
  const { message } = useSse<SseResponse>({ endpoint, enabled });
  const [activeInventory, setActiveInventory] = useState<InventoryWithStatsResponse>(null);

  // activeInventory 계산
  useEffect(() => {
    const updateActive = () => {
      const newOne = getActiveOne(message?.inventories);
      if (JSON.stringify(activeInventory) !== JSON.stringify(newOne)) {
        setActiveInventory(newOne);
      }
    };
    updateActive();

    const id = setInterval(updateActive, 1000);
    return () => clearInterval(id);
  }, [message?.inventories, activeInventory]);

  return { isLoading: !message, activeInventory, inventories: message?.inventories };
};

export default usePromoSse;
