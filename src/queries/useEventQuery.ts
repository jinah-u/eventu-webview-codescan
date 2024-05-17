import { useMutation, useQuery } from '@tanstack/react-query';
import { eventQueryKeys } from './queryKeys';
import { Event } from 'types/event';
import { EventWriteService } from 'services/eventWriteService';

const eventWriteService = new EventWriteService();

const useGetEventDetailQuery = (eventId: number) => {
  return useQuery({ ...eventQueryKeys.getEventDetail(eventId) });
};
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

const useEventQuery = { useGetEventDetailQuery, useRegisterEventQuery, useModifyEventQuery };

export default useEventQuery;
