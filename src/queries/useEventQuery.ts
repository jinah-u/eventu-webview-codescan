import { useMutation, useQuery } from '@tanstack/react-query';
import { eventQueryKeys } from './queryKeys';
import { Event } from 'types/event';
import { EventWriteService } from 'services/eventWriteService';

const eventWriteService = new EventWriteService();
const useCheckApplyUrlQuery = (eventApplyUrl: string) => {
  return useQuery({ ...eventQueryKeys.checkApplyUrl(eventApplyUrl), enabled: !!eventApplyUrl });
};
const useGetEventDetailQuery = (eventId: number) => {
  return useQuery({ ...eventQueryKeys.getEventDetail(eventId), enabled: eventId > 0 });
};
const useRegisterEventQuery = () => {
  return useMutation({
    mutationFn: async (formValues: Event.Write.DetailFormValues) =>
      await eventWriteService.registerEventHandler(formValues),
  });
};

const useEventQuery = { useCheckApplyUrlQuery, useGetEventDetailQuery, useRegisterEventQuery };

export default useEventQuery;
