import { useInfiniteQuery } from '@tanstack/react-query';
import { CsService } from 'services/csService';

const csService = new CsService();

const useNoticeInfiniteQuery = () =>
  useInfiniteQuery({
    queryKey: ['useNoticeInfiniteQuery'],
    queryFn: async ({ pageParam }) => await csService.getNoticeList(pageParam),
    initialPageParam: 1,
    getNextPageParam: ({ pagination: { page, totalPage } }) =>
      page === totalPage ? undefined : page + 1,
  });

const useCsQuery = {
  useNoticeInfiniteQuery,
};

export default useCsQuery;
