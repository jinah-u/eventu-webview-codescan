import dayjs from 'dayjs';
import useSse from 'hooks/useServerSentEvent';
import { useEffect, useState } from 'react';
import PromotionService from 'services/promotionService';
import { InventoryWithStatsResponse } from 'types/marketingPromotion';

type Inventory = InventoryWithStatsResponse;

const getActiveOne = (inventories: Inventory[] | undefined) => {
  if (!inventories || inventories?.length <= 0) {
    return null;
  }
  const now = dayjs();
  const activeOne = inventories
    .filter(item => item.activeStartDtm <= now.unix() && now.unix() <= item.activeEndDtm)
    .sort((a, b) => b.activeEndDtm - a.activeEndDtm)
    .at(0);

  return activeOne ?? null;
};

const useInventory = (promotionId: number, enabled = true) => {
  const promoService = new PromotionService();
  const sseEndpoint = `${promoService.getBaseUrl()}/${promotionId}/subscribe`;

  const { message: inventories } = useSse<Inventory[]>({
    endpoint: sseEndpoint,
    enabled,
  });
  const [inventory, setInventory] = useState<Inventory>(null);
  const isLoading = !inventories;

  useEffect(() => {
    const updateActive = () => {
      const newOne = getActiveOne(inventories);
      if (JSON.stringify(inventory) !== JSON.stringify(newOne)) {
        setInventory(newOne);
      }
    };

    updateActive();
    const id = setInterval(updateActive, 1000);

    return () => clearInterval(id);
  }, [inventories, inventory]);

  return { isLoading, inventory, inventories };
};

export default useInventory;
