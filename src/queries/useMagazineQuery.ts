import { useQuery } from '@tanstack/react-query';
import { MagazineListRequest } from '../types/magazine';
import benefitQueryKeys from './queryKeys/benefitQueryKeys';

const useGetMagazineList = (params: MagazineListRequest) => {
  return useQuery({ ...benefitQueryKeys.getMagazineList(params) });
};

const useGetMagazineById = (magazineId: number) => {
  return useQuery({ ...benefitQueryKeys.getMagazineById(magazineId) });
};

const useMagazineQuery = {
  useGetMagazineList,
  useGetMagazineById,
};

export default useMagazineQuery;
