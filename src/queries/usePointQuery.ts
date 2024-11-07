import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { pointQueryKeys } from './queryKeys';
import PointService, { PointHistory } from '../services/pointService';
import { Pagination } from '../types';

const usePointQuery = () => {
  const api = new PointService();

  const useGetPointTypes = () => {
    return useQuery({ ...pointQueryKeys.getPointTypes() });
  };
  const useGetInformationOfPoint = () => {
    return useQuery({ ...pointQueryKeys.getInformationOfPoint() });
  };
  const useGetInformationOfMemberClass = () => {
    return useQuery({ ...pointQueryKeys.getInformationOfMemberClass() });
  };
  const useGetCurrentHavePoint = () => {
    return useQuery({ ...pointQueryKeys.getCurrentHavePoint() });
  };
  const useCheckExpirePointsQuery = (enabled: boolean) =>
    useQuery({ ...pointQueryKeys.checkExpirePoints(), enabled });
  const useGetPointHistories = () => {
    return useInfiniteQuery<Pagination.Page<PointHistory>>({
      queryKey: ['infinitePointHistories'],
      queryFn: async ({ pageParam }) => {
        const searchParams: URLSearchParams = new URLSearchParams();
        searchParams.set('perPage', '10');
        searchParams.set('page', `${pageParam}`);
        return await api.getInfinitePointHistories(searchParams);
      },
      initialPageParam: 1,
      getNextPageParam: ({ pagination: { page, totalPage } }) => {
        console.log(`page: ${page}, totalPage: ${totalPage}`);
        return page < 10 && page < totalPage ? page + 1 : undefined;
      },
      staleTime: 0,
    });
  };
  return {
    useGetPointTypes,
    useGetInformationOfPoint,
    useGetInformationOfMemberClass,
    useGetCurrentHavePoint,
    useCheckExpirePointsQuery,
    useGetPointHistories,
  };
};
export default usePointQuery;
