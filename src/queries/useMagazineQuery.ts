import { useQuery } from '@tanstack/react-query';
import { Magazine } from 'types';
import benefitQueryKeys from './queryKeys/benefitQueryKeys';

const useGetMagazineList = (params: Magazine.ListRequest) => {
  return useQuery({ ...benefitQueryKeys.getMagazineList(params) });
};

const useGetMagazineById = (magazineId: number) => {
  return useQuery({ ...benefitQueryKeys.getMagazineById(magazineId) });
};

const useGetHomeMagazineList = (magazineCategoryId: number) => {
  return useQuery({ ...benefitQueryKeys.getHomeMagazineList(magazineCategoryId) });
};

const useGetHomeMagazineCategories = () => {
  return useQuery({ ...benefitQueryKeys.getHomeMagazineCategories() });
};

const useMagazineQuery = {
  useGetMagazineList,
  useGetMagazineById,
  useGetHomeMagazineList,
  useGetHomeMagazineCategories,
};

export default useMagazineQuery;
