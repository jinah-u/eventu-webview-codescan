import { useInfiniteQuery, useMutation, useQuery } from '@tanstack/react-query';
import { pointQueryKeys } from './queryKeys';
import PointService, { PointHistory } from '../services/pointService';
import { Pagination } from '../types';
import { useEffect, useState } from 'react';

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
  const useGetInformationOfOtherMemberClass = (memberId: number) => {
    return useQuery({ ...pointQueryKeys.getInformationOfOtherMemberClass(memberId) });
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
        await new Promise(resolve => setTimeout(resolve, 500));
        const searchParams: URLSearchParams = new URLSearchParams();
        searchParams.set('perPage', '10');
        searchParams.set('page', `${pageParam}`);
        return await api.getInfinitePointHistories(searchParams);
      },
      initialPageParam: 1,
      getNextPageParam: ({ pagination: { page, totalPage } }) => {
        return page < 10 && page < totalPage ? page + 1 : undefined;
      },
      staleTime: 1000 * 60 * 10,
    });
  };
  const useValidateCanReceivePoint = () => {
    return useMutation({ mutationFn: api.validateCanReceivePoint });
  };
  const useMaxRewardPoints = () => {
    return useQuery({ ...pointQueryKeys.maxRewardPoints(), staleTime: 5000 });
  };
  const useMaxRewardPointSelector = (pointTypeCode: number) => {
    // 커스텀 셀렉터
    const [maxPoint, setMaxPoint] = useState<number>(1000);
    const { data, isSuccess } = useMaxRewardPoints();

    useEffect(() => {
      if (data && isSuccess) {
        if (data.result && data.result.length > 0) {
          setMaxPoint(data.result.find(item => item.pointTypeCode === pointTypeCode).point);
        }
      }
    }, [data, isSuccess, setMaxPoint]);

    return maxPoint;
  };

  return {
    useGetPointTypes,
    useGetInformationOfPoint,
    useGetInformationOfMemberClass,
    useGetInformationOfOtherMemberClass,
    useGetCurrentHavePoint,
    useCheckExpirePointsQuery,
    useGetPointHistories,
    useValidateCanReceivePoint,
    useMaxRewardPointSelector,
  };
};
export default usePointQuery;
