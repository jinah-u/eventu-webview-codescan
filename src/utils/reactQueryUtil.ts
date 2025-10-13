import eventUQueryClient from 'queries/eventUQueryClient';

// https://github.com/TanStack/query/discussions/5692
const resetInfiniteQueryPagination = async (queryKey: (string | number)[]) => {
  eventUQueryClient.setQueryData(queryKey, (oldData: any) => {
    if (!oldData) return undefined;

    return {
      pages: oldData.pages.slice(0, 1),
      pageParams: oldData.pageParams.slice(0, 1),
    };
  });
  await eventUQueryClient.invalidateQueries({ queryKey });
};

const reactQueryUtil = { resetInfiniteQueryPagination };

export default reactQueryUtil;
