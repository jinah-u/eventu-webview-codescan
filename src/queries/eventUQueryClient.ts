import { QueryClient } from '@tanstack/react-query';

const eventUQueryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // 재요청 시도를 하지 않도록 설정
      retry: false,
      // 웹뷰 포커스 변경될 때 refetch하지 않음
      refetchOnWindowFocus: false,
    },
  },
});

export default eventUQueryClient;
