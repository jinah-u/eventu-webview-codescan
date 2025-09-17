import { useQuery } from '@tanstack/react-query';
import AdService from 'services/adService';
import { Ad } from 'types/ad';

const adService = new AdService();

export const useGetAd = (placementId: Ad.PlacementCd) => {
  return useQuery({
    queryKey: ['ad', placementId],
    queryFn: () => adService.getAd(placementId),
    refetchOnWindowFocus: false,
  });
};
