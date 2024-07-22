import { useInfiniteQuery, useMutation, useQuery } from '@tanstack/react-query';
import { CsService } from 'services/csService';
import csQueryKeys from './queryKeys/csQueryKey';
import { QnaWrite, TermsCd } from 'types/cs';

const csService = new CsService();

const useTermsDetailQuery = (termsCd: TermsCd) =>
  useQuery({ ...csQueryKeys.getTermsDetail(termsCd) });

const useGetQnaCategoriesQuery = () =>
  useQuery({ ...csQueryKeys.getQnaCategories(), staleTime: 1000 * 60 * 10 });

const useGetQnaDetailQuery = (qnaId: number) => useQuery({ ...csQueryKeys.getQnaDetail(qnaId) });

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

const useRegisterQnaQuery = () =>
  useMutation({ mutationFn: (qna: QnaWrite) => csService.registerQna(qna) });

const useCsQuery = {
  useTermsDetailQuery,
  useGetQnaCategoriesQuery,
  useGetQnaDetailQuery,
  useNoticeInfiniteQuery,
  useFaqInfiniteQuery,
  useQnaInfiniteQuery,
  useRegisterQnaQuery,
};

export default useCsQuery;
