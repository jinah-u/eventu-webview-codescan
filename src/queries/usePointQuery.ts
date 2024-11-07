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
      getNextPageParam: (lastPage, allPages) => {
        console.log(
          `totalPage: ${lastPage.pagination.totalPage}, allPages.length: ${allPages.length}`,
        );
        if (lastPage.pagination.totalPage > allPages.length && allPages.length < 10) {
          return allPages.length + 1;
        } else {
          return undefined;
        }
      },
      staleTime: 1000 * 60 * 10,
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
