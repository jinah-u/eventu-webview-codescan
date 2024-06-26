import { useMutation, useQuery } from '@tanstack/react-query';
import MemberService from '../services/memberService';
import { WinningAddress } from '../types/monthlyEvent';
import { InviteCodeRequest } from '../types/member';

const memberService = new MemberService();

export const useGetMyInviteCode = () => {
  return useQuery({
    queryKey: ['myInviteCode'],
    queryFn: async () => await memberService.getMyInviteCode(),
  });
};

export const useRegisterInviteCode = () => {
  return useMutation({
    mutationFn: async (inviteCode: string) =>
      await memberService.registerInviteCode({ inviteCd: inviteCode }),
  });
};

export const useCheckSession = (enabled: boolean) => {
  return useQuery({
    queryKey: ['auth', 'checkSession'],
    queryFn: async () => await memberService.checkSession(),
    staleTime: 0,
    enabled,
  });
};
