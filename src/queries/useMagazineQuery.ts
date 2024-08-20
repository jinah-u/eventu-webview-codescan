import { useQuery } from '@tanstack/react-query';
import { MagazineListRequest } from '../types/magazine';
import benefitQueryKeys from './queryKeys/benefitQueryKeys';

const useGetMagazineList = (params: MagazineListRequest) => {
  return useQuery({ ...benefitQueryKeys.getMagazineList(params) });
};

const useMagazineQuery = {
  useGetMagazineList,
};

export default useMagazineQuery;
