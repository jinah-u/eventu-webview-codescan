import { useInfiniteQuery, useMutation, useQuery } from '@tanstack/react-query';
import { eventQueryKeys } from './queryKeys';
import Event from 'types/event';
import eventUQueryClient from './eventUQueryClient';
import { EventService } from 'services/eventService';
import { ImageFile } from 'types';
import FileService from 'services/fileService';

const eventService = new EventService();
const fileService = new FileService();

// useQueries
const useGetEventDetailQuery = (eventId: number) => {
  return useQuery({ ...eventQueryKeys.getEventDetail(eventId) });
};
const useGetEventLinkHistoryQuery = (eventId: number) => {
  return useQuery({ ...eventQueryKeys.getEventLinkHistory(eventId) });
};
const useGetIsEventApplyQuery = (eventId: number) => {
  return useQuery({ ...eventQueryKeys.getIsApply(eventId) });
};
const useGetEventInterestQuery = (eventId: number) => {
  return useQuery({ ...eventQueryKeys.getEventInterest(eventId), enabled: eventId > 0 });
};
const useGetIsReportQuery = (eventId: number) => {
  return useQuery({ ...eventQueryKeys.getIsReport(eventId), enabled: eventId > 0 });
};
const useMemberWriteEventListInfiniteQuery = (memberId: number) => {
  return useInfiniteQuery({
    queryKey: ['useEventListInfiniteQuery', memberId],
    queryFn: async ({ pageParam }) => {
      new Promise(resolve => setTimeout(resolve, 500));
      return await eventService.requestGetMemberWriteEventList(memberId, pageParam);
    },
    initialPageParam: 1,
    getNextPageParam: lastPage => {
      if (!lastPage) return;
      if (lastPage.pagination.page === lastPage.pagination.totalPage) return;
      return lastPage.pagination.page + 1;
    },
  });
};
const useMyEventListInfiniteQuery = (activeTab: number) => {
  const PAGE_SIZE = 5;

  return useInfiniteQuery({
    queryKey: ['useMyEventInfiniteQuery', activeTab],
    queryFn: async ({ pageParam }) => {
      new Promise(resolve => setTimeout(resolve, 500));
      if (activeTab === 1) {
        return await eventService.requestGetMyApplyEventList(pageParam, PAGE_SIZE);
      } else if (activeTab === 2) {
        return await eventService.requestGetMyWriteEventList(pageParam, PAGE_SIZE);
      } else {
        return await eventService.requestGetMyInterestEventList(pageParam, PAGE_SIZE);
      }
    },
    initialPageParam: 1,
    getNextPageParam: lastPage => {
      if (!lastPage) return;
      if (lastPage.pagination.page > 999) return;
      if (lastPage.pagination.page === lastPage.pagination.totalPage) return;
      return lastPage.pagination.page + 1;
    },
  });
};

// useMutations
const useRegisterEventQuery = () => {
  return useMutation({
    mutationFn: async ({ formValues }: { formValues: Event.WriteRenewal.EventWriteFormValues }) =>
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
      formValues: Event.WriteRenewal.EventWriteFormValues;
    }) => await eventService.requestModifyEvent(eventId, formValues),
  });
};
const useUploadEventImagesQuery = () => {
  return useMutation({
    mutationFn: async (paramList: ImageFile.Request[]) => {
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
const useSetIsApplyQuery = (eventId: number) => {
  const queryKey = eventQueryKeys.getIsApply(eventId).queryKey;

  return useMutation({
    mutationFn: (isApply: boolean) => eventService.requestSetIsApply(eventId, isApply),
    onMutate: async isApply => {
      await eventUQueryClient.cancelQueries({ queryKey });

      const prev = eventUQueryClient.getQueryData(queryKey) as Event.Response.Apply;
      const predict = { applyYn: isApply ? 'Y' : 'N' };
      eventUQueryClient.setQueryData(queryKey, predict);

      return { prev, predict };
    },
    onError: (_, __, context) => eventUQueryClient.setQueryData(queryKey, context?.prev),
    onSettled: () => eventUQueryClient.invalidateQueries({ queryKey }),
  });
};
const useSetEventInterestQuery = (eventId: number) => {
  const interestQueryKey = eventQueryKeys.getEventInterest(eventId).queryKey;
  const detailQueryKey = eventQueryKeys.getEventDetail(eventId).queryKey;

  return useMutation({
    mutationFn: async (isInterest: boolean) =>
      await eventService.requestSetEventInterest(eventId, isInterest),
    onMutate: async isInterest => {
      const oldInterest = eventUQueryClient.getQueryData(
        interestQueryKey,
      ) as Event.Response.Interest;
      const newInterest = {
        ...oldInterest,
        interestYn: isInterest ? 'Y' : 'N',
      } as Event.Response.Interest;

      const oldDetail = eventUQueryClient.getQueryData(detailQueryKey) as
        | Event.Response.Detail
        | undefined;
      const newDetail =
        oldDetail &&
        (() =>
          isInterest
            ? { ...oldDetail, eventInterests: oldDetail.eventInterests + 1 }
            : { ...oldDetail, eventInterests: oldDetail.eventInterests - 1 })();

      eventUQueryClient.setQueryData(interestQueryKey, newInterest);
      eventUQueryClient.setQueryData(detailQueryKey, newDetail);

      return { oldInterest, newInterest, oldDetail, newDetail };
    },
    onError: (_, __, context) => {
      eventUQueryClient.setQueryData(interestQueryKey, context?.oldInterest);
      eventUQueryClient.setQueryData(detailQueryKey, context?.oldDetail);
    },
    onSettled: () => {
      eventUQueryClient.invalidateQueries({ queryKey: interestQueryKey });
    },
  });
};
const useRegisterEventReportQuery = () => {
  return useMutation({
    mutationFn: async ({ eventId, values }: { eventId: number; values: Event.Report.FormValues }) =>
      await eventService.requestRegisterReport(eventId, values),
  });
};
const useGetEventInterestListQuery = () => {
  return useMutation({
    mutationFn: async (eventIds: number[]) =>
      await eventService.requestGetEventInterestList(eventIds),
  });
};

const useGetEventInterestCountListQuery = () => {
  return useMutation({
    mutationFn: async (eventIds: number[]) =>
      await eventService.requestGetEventInterestCountList(eventIds),
  });
};

const useCheckUrlDuplicationQuery = () => {
  return useMutation({
    mutationFn: async ({ url, eventId }: { url: string; eventId?: number }) =>
      await eventService.checkUrlDuplication({ url, eventId }),
  });
};

const useCheckBonusPointQuery = (check: boolean = true) => {
  return useQuery({ ...eventQueryKeys.getBonusPointCheck(), enabled: check });
};

const useEventListByHostInfiniteQuery = (eventHost: string, enabled: boolean) => {
  return useInfiniteQuery({
    queryKey: ['useEventByHostInfiniteQuery', eventHost],
    queryFn: async ({ pageParam }) => {
      new Promise(resolve => setTimeout(resolve, 500));
      return await eventService.requestEventListByHost(eventHost, pageParam);
    },
    initialPageParam: 1,
    getNextPageParam: lastPage => {
      if (!lastPage) return;
      if (lastPage.pagination.page > 999) return;
      if (lastPage.pagination.page === lastPage.pagination.totalPage) return;
      return lastPage.pagination.page + 1;
    },
    enabled,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    refetchOnReconnect: false,
  });
};

const useEventQuery = {
  useGetEventDetailQuery,
  useGetEventLinkHistoryQuery,
  useGetIsEventApplyQuery,
  useGetEventInterestQuery,
  useGetEventInterestListQuery,
  useGetIsReportQuery,
  useMemberWriteEventListInfiniteQuery,
  useMyEventListInfiniteQuery,
  useRegisterEventQuery,
  useModifyEventQuery,
  useUploadEventImagesQuery,
  useSetIsApplyQuery,
  useRegisterEventLinkHistoryQuery,
  useSetEventInterestQuery,
  useGetEventInterestCountListQuery,
  useRegisterEventReportQuery,
  useEventListByHostInfiniteQuery,
  useCheckUrlDuplicationQuery,
  useCheckBonusPointQuery,
};

export default useEventQuery;
