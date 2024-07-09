import { useInfiniteQuery, useMutation, useQuery } from '@tanstack/react-query';
import { eventQueryKeys } from './queryKeys';
import { Event } from 'types/event';
import eventUQueryClient from './eventUQueryClient';
import { EventService } from 'services/eventService';
import { SearchService } from 'services/searchService';
import { SearchEventResponse } from 'Search';
import { ImageFileRequest } from 'types/ImageFile';
import FileService from 'services/fileService';

const eventService = new EventService();
const searchService = new SearchService();
const fileService = new FileService();

// useQueries
const useGetEventDetailQuery = (eventId: number) => {
  return useQuery({ ...eventQueryKeys.getEventDetail(eventId) });
};
const useGetEventLinkHistoryQuery = (eventId: number) => {
  return useQuery({ ...eventQueryKeys.getEventLinkHistory(eventId) });
};
const useGetEventApplyHistoryQuery = (eventId: number) => {
  return useQuery({ ...eventQueryKeys.getEventApplyHistory(eventId) });
};
const useGetEventInterestQuery = (eventId: number) => {
  return useQuery({ ...eventQueryKeys.getEventInterest(eventId), enabled: eventId > 0 });
};

const useMyEventInfiniteQuery = (activeTab: number) => {
  return useInfiniteQuery({
    queryKey: ['useMyEventInfiniteQuery', activeTab],
    queryFn: async ({ pageParam }) => {
      let listResult;
      if (activeTab === 1) {
        listResult = await eventService.requestGetMyApplyEventList(pageParam);
      } else if (activeTab === 2) {
        listResult = await eventService.requestGetMyWriteEventList(pageParam);
      } else {
        listResult = await eventService.requestGetMyInterestEventList(pageParam);
      }

      const searchResult = await searchService.getSearchResults({
        index: 'event',
        queryType: 'byEventIds',
        resultColumn: [
          'event_id',
          'event_nm',
          'apply_type_id',
          'apply_type_nm',
          'apply_platform_id',
          'apply_platform_nm',
          'event_start_dt',
          'event_end_dt',
          'keyword_ids',
          'keyword_nms',
          'thumbnail_img_url',
          'total_apply_member_cnt',
          'delete_yn',
          'block_yn',
        ],
        eventIds: listResult.list.map(e => e.eventId),
      });

      return {
        ...listResult,
        list: listResult.list.map(smry => ({
          ...(searchResult.result.hits.hits.find(
            (srch: any) => srch._source.event_id === smry.eventId,
          )?._source as SearchEventResponse),
        })),
      };
    },
    initialPageParam: 1,
    getNextPageParam: lastPage => {
      if (!lastPage) return;
      if (lastPage.pagination.page === lastPage.pagination.totalPage) return;
      return lastPage.pagination.page + 1;
    },
  });
};

// useMutations
const useRegisterEventQuery = () => {
  return useMutation({
    mutationFn: async ({ formValues }: { formValues: Event.Write.DetailFormValues }) =>
      await eventService.requestRegisterEvent(formValues),
  });
};
const useModifyEventQuery = () => {
  return useMutation({
    mutationFn: async ({
      eventId,
      formValues,
    }: {
      eventId: number;
      formValues: Event.Write.DetailFormValues;
    }) => await eventService.requestModifyEvent(eventId, formValues),
  });
};
const useUploadEventImagesQuery = () => {
  return useMutation({
    mutationFn: async (paramList: ImageFileRequest[]) => {
      const result = await Promise.all(paramList.map(param => fileService.uploadImage(param)));
      return result;
    },
  });
};
const useRegisterEventLinkHistoryQuery = (eventId: number) => {
  const queryKey = eventQueryKeys.getEventLinkHistory(eventId).queryKey;

  return useMutation({
    mutationFn: async () => await eventService.requestRegisterLinkHistory(eventId),
    onSettled: () => {
      eventUQueryClient.invalidateQueries({ queryKey });
    },
  });
};
const useRegisterEventApplyHistoryQuery = (eventId: number) => {
  const queryKey = eventQueryKeys.getEventApplyHistory(eventId).queryKey;

  return useMutation({
    mutationFn: async () => await eventService.requestRegisterApplyHistory(eventId),
    onSettled: () => {
      eventUQueryClient.invalidateQueries({ queryKey });
    },
  });
};
const useSetEventInterestQuery = (eventId: number) => {
  const queryKey = eventQueryKeys.getEventInterest(eventId).queryKey;

  // optimistic update
  return useMutation({
    mutationFn: async (isInterest: boolean) =>
      await eventService.requestSetEventInterest(eventId, isInterest),
    onMutate: async willInterest => {
      await eventUQueryClient.cancelQueries({ queryKey });

      const prev = eventUQueryClient.getQueryData(queryKey) as Event.Response.Interest;
      const predict = willInterest
        ? { interestYn: 'Y', interests: prev.interests + 1 }
        : { interestYn: 'N', interests: prev.interests - 1 };

      eventUQueryClient.setQueryData(queryKey, predict);

      return { prev, predict };
    },
    onError: (_, __, context) => eventUQueryClient.setQueryData(queryKey, context?.prev),
    onSettled: () => eventUQueryClient.invalidateQueries({ queryKey }),
  });
};
const useRegisterEventReportQuery = () => {
  return useMutation({
    mutationFn: async ({ eventId, values }: { eventId: number; values: Event.Report.FormValues }) =>
      await eventService.requestRegisterReport(eventId, values),
  });
};

const useEventQuery = {
  useGetEventDetailQuery,
  useGetEventLinkHistoryQuery,
  useGetEventApplyHistoryQuery,
  useGetEventInterestQuery,
  useMyEventInfiniteQuery,
  useRegisterEventQuery,
  useModifyEventQuery,
  useUploadEventImagesQuery,
  useRegisterEventLinkHistoryQuery,
  useRegisterEventApplyHistoryQuery,
  useSetEventInterestQuery,
  useRegisterEventReportQuery,
};

export default useEventQuery;
