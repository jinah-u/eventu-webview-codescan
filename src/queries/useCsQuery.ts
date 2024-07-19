import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { CsService } from 'services/csService';
import csQueryKeys from './queryKeys/csQueryKey';
import { TermsCd } from 'types/cs';

const csService = new CsService();

const useTermsDetailQuery = (termsCd: TermsCd) =>
  useQuery({ ...csQueryKeys.getTermsDetail(termsCd) });

const useNoticeInfiniteQuery = () =>
  useInfiniteQuery({
    queryKey: ['useNoticeInfiniteQuery'],
    queryFn: async ({ pageParam }) => await csService.getNoticeList(pageParam),
    initialPageParam: 1,
    getNextPageParam: ({
      result: {
        pagination: { page, totalPage },
      },
    }) => (page === totalPage ? undefined : page + 1),
  });

const useFaqInfiniteQuery = () =>
  useInfiniteQuery({
    queryKey: ['useFaqInfiniteQuery'],
    queryFn: async ({ pageParam }) => await csService.getFaqList(pageParam),
    initialPageParam: 1,
    getNextPageParam: ({
      result: {
        pagination: { page, totalPage },
      },
    }) => (page === totalPage ? undefined : page + 1),
  });

const useQnaInfiniteQuery = () =>
  useInfiniteQuery({
    queryKey: ['useQnaInfiniteQuery'],
    queryFn: async ({ pageParam }) => await csService.getQnaList(pageParam),
    initialPageParam: 1,
    getNextPageParam: ({
      result: {
        pagination: { page, totalPage },
      },
    }) => (page === totalPage ? undefined : page + 1),
  });

const useCsQuery = {
  useTermsDetailQuery,
  useNoticeInfiniteQuery,
  useFaqInfiniteQuery,
  useQnaInfiniteQuery,
};

export default useCsQuery;
