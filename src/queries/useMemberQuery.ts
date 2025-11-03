import { useMutation, useQuery } from '@tanstack/react-query';
import MemberService from 'services/memberService';
import { Member, ImageFile } from 'types';
import FileService from 'services/fileService';
import dayjs from 'dayjs';

const memberService = new MemberService();
const fileService = new FileService();

export const useGetMyInviteCode = (enabled = true) => {
  return useQuery({
    queryKey: ['myInviteCode'],
    queryFn: async () => await memberService.getMyInviteCode(),
    enabled,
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
    queryKey: ['auth', 'checkSession', dayjs().toString()],
    queryFn: async () => await memberService.checkSession(),
    staleTime: 0,
    enabled,
    refetchOnWindowFocus: false,
  });
};

export const useCheckSessionM = () => {
  return useMutation({
    mutationFn: async () => {
      return await memberService.checkSession();
    },
  });
};

export const useCheckSessionWithoutIntercept = (enabled: boolean) => {
  return useQuery({
    queryKey: ['auth', 'checkSessionWithoutIntercept'],
    queryFn: async () => await memberService.checkSessionWithoutIntercept(),
    staleTime: 0,
    enabled,
  });
};

export const useGetMemberProfile = (memberId: number) => {
  return useQuery({
    queryKey: ['auth', 'getMemberProfile', memberId],
    queryFn: async () => await memberService.getMemberProfile(memberId),
    staleTime: 0,
    enabled: !!memberId,
  });
};

export const useGetReportSelections = () => {
  return useQuery({
    queryKey: ['auth', 'getReportSelections'],
    queryFn: async () => await memberService.getReportSelections(),
  });
};

export const useGetMyDi = () => {
  return useQuery({
    queryKey: ['auth', 'getMyDi'],
    queryFn: async () => await memberService.getMyDi(),
  });
};

export const useReportMember = () => {
  return useMutation({
    mutationFn: async (report: Member.Report) => await memberService.reportMember(report),
  });
};

export const useIsReportMember = () => {
  return useMutation({
    mutationFn: async (reportMemberId: number) =>
      await memberService.isReportMember(reportMemberId),
  });
};

export const useRequestPassPhone = () => {
  return useMutation({
    mutationFn: async () => await memberService.requestPassPhone(),
  });
};

export const useCheckNickname = () => {
  return useMutation({
    mutationFn: async (nickname: string) => await memberService.checkNickname(nickname),
  });
};

export const useUpdateProfile = () => {
  return useMutation({
    mutationFn: async (param: Member.ModifyProfile) => await memberService.updateProfile(param),
  });
};

export const useUploadProfileImage = () => {
  return useMutation({
    mutationFn: async (param: ImageFile.Request) => {
      return await fileService.uploadImage(param);
    },
  });
};

export const useWithdrawMember = () => {
  return useMutation({
    mutationFn: async () => {
      return await memberService.withdrawMember();
    },
  });
};

export const useGetMemberPushSetting = () => {
  return useQuery({
    queryKey: ['auth', 'pushSetting'],
    queryFn: async () => await memberService.getMemberPushSetting(),
    staleTime: 0,
  });
};

export const useGetMemberPushSettingM = () => {
  return useMutation({
    mutationFn: async () => {
      return await memberService.getMemberPushSetting();
    },
  });
};

export const useUpdateMemberPushSetting = () => {
  return useMutation({
    mutationFn: async ({ params }: { params: Member.MemberPush[] }) => {
      return await memberService.updateMemberPushSetting(params);
    },
  });
};
