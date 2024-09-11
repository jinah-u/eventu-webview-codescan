import { useMutation, useQuery } from '@tanstack/react-query';
import MonthlyEventService from '../services/monthlyEventService';
import { MyAddress, WinningAddress } from '../types/monthlyEvent';

const monthlyEventService = new MonthlyEventService();

export const useGetMonthlyEventList = () => {
  return useQuery({
    queryKey: ['monthlyEvent', 'list'],
    queryFn: async () => await monthlyEventService.getMonthlyEventList(),
    staleTime: 0,
  });
};

export const useGetHomeMonthlyEventList = () => {
  return useQuery({
    queryKey: ['homeMonthlyEvent', 'list'],
    queryFn: async () => await monthlyEventService.getHomeMonthlyEventList(),
    staleTime: 0,
  });
};

export const useGetMonthlyEvent = (status: string, eventId: number) => {
  return useQuery({
    queryKey: ['monthlyEvent', 'detail', eventId],
    queryFn: async () => await monthlyEventService.getMonthlyEvent(status, eventId),
    staleTime: 0,
  });
};

export const useGetMyMonthlyEvent = (eventId: number) => {
  return useQuery({
    queryKey: ['monthlyEvent', 'my', eventId],
    queryFn: async () => await monthlyEventService.getMyMonthlyEvent(eventId),
    staleTime: 0,
  });
};

export const useApplyMonthlyEvent = () => {
  return useMutation({
    mutationFn: async (eventId: number) => await monthlyEventService.applyMonthlyEvent(eventId),
  });
};

export const useConfirmMonthlyEvent = () => {
  return useMutation({
    mutationFn: async (applicantId: number) =>
      await monthlyEventService.confirmMyMonthlyEvent(applicantId),
  });
};

export const useGetMyAddress = () => {
  return useQuery({
    queryKey: ['monthlyEvent', 'myAddress'],
    queryFn: async () => await monthlyEventService.getMyAddress(),
    staleTime: 0,
  });
};

export const useGetMyEventAddress = (applicantId?: number) => {
  return useQuery({
    queryKey: ['monthlyEvent', 'myEventAddress'],
    queryFn: async () => await monthlyEventService.getMyEventWinningAddress(applicantId ?? 0),
    staleTime: 0,
    enabled: !!applicantId,
  });
};

export const useRegisterWinningAddress = () => {
  return useMutation({
    mutationFn: async (address: WinningAddress) => {
      return await monthlyEventService.registerWinningAddress(address);
    },
  });
};
