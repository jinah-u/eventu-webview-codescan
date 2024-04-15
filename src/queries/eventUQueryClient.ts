import { QueryClient } from '@tanstack/react-query';

const eventUQueryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // 재요청 시도를 하지 않도록 설정
      retry: false,
    },
  },
});

export default eventUQueryClient;
