import { QueryClient } from '@tanstack/react-query';

const eventUQueryClient = new QueryClient({
  defaultOptions: {
    mutations: {
      // 실패한 요청을 재요청하지 않도록 설정
      retry: false,
    },
    queries: {
      // 재요청 시도를 하지 않도록 설정
      retry: false,
      // 웹뷰 포커스가 변경될 때 refetch하도록 설정
      refetchOnWindowFocus: true,
    },
  },
});

export default eventUQueryClient;
