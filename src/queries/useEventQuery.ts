import { useMutation, useQuery } from '@tanstack/react-query';
import { eventQueryKeys } from './queryKeys';
import { Event } from 'types/event';
import { EventWriteService } from 'services/eventWriteService';
import { EventDetailService } from 'services/eventDetailService';
import eventUQueryClient from './eventUQueryClient';

const eventWriteService = new EventWriteService();
const eventDetailService = new EventDetailService();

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

// useMutations
const useRegisterEventQuery = () => {
  return useMutation({
    mutationFn: async ({ formValues }: { formValues: Event.Write.DetailFormValues }) =>
      await eventWriteService.requestRegisterEvent(formValues),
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
    }) => await eventWriteService.requestModifyEvent(eventId, formValues),
  });
};
const useRegisterEventLinkHistoryQuery = (eventId: number) => {
  return useMutation({
    mutationFn: async () => await eventDetailService.requestRegisterLinkHistory(eventId),
    onSettled: () => {
      const queryKey = eventQueryKeys.getEventLinkHistory(eventId).queryKey;
      eventUQueryClient.invalidateQueries({ queryKey });
    },
  });
};
const useRegisterEventApplyHistoryQuery = (eventId: number) => {
  return useMutation({
    mutationFn: async () => await eventDetailService.requestRegisterApplyHistory(eventId),
    onSettled: () => {
      const queryKey = eventQueryKeys.getEventApplyHistory(eventId).queryKey;
      eventUQueryClient.invalidateQueries({ queryKey });
    },
  });
};

const useEventQuery = {
  useGetEventDetailQuery,
  useGetEventLinkHistoryQuery,
  useGetEventApplyHistoryQuery,
  useRegisterEventQuery,
  useModifyEventQuery,
  useRegisterEventLinkHistoryQuery,
  useRegisterEventApplyHistoryQuery,
};

export default useEventQuery;
