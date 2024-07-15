import { useMutation, useQuery } from '@tanstack/react-query';
import MemberService from 'services/memberService';
import { ModifyProfile } from 'types/member';
import FileService from 'services/fileService';
import { ImageFileRequest } from '../types/ImageFile';

const memberService = new MemberService();
const fileService = new FileService();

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

export const useGetMemberProfile = (memberId: number) => {
  return useQuery({
    queryKey: ['auth', 'useGetMemberProfile', memberId],
    queryFn: async () => await memberService.getMemberProfile(memberId),
    staleTime: 0,
    enabled: !!memberId,
  });
};

export const useCheckNickname = () => {
  return useMutation({
    mutationFn: async (nickname: string) => await memberService.checkNickname(nickname),
  });
};

export const useUpdateProfile = () => {
  return useMutation({
    mutationFn: async (param: ModifyProfile) => await memberService.updateProfile(param),
  });
};

export const useUploadProfileImage = () => {
  return useMutation({
    mutationFn: async (param: ImageFileRequest) => {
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
