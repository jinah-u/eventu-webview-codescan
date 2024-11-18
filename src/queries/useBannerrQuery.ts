import { useMutation, useQuery } from '@tanstack/react-query';
// import MemberService from 'services/memberService';
// import { ModifyProfile, Report } from 'types/member';
// import FileService from 'services/fileService';
// import { ImageFileRequest } from '../types/ImageFile';
import BannerService from '../services/bannerService';

const bannerService = new BannerService();

export const useGetBanner = (bannerTypeCd: string, isLogin: boolean, enabled: boolean) => {
  return useQuery({
    queryKey: ['banner', 'no-session', bannerTypeCd],
    queryFn: async () =>
      isLogin
        ? await bannerService.getBannerSession(bannerTypeCd)
        : await bannerService.getBannerNoSession(bannerTypeCd),
    staleTime: 0,
    enabled: enabled,
  });
};

export const useGetFeedBanner = () => {
  return useMutation({
    mutationFn: async () => await bannerService.getFeedBanner(),
  });
};
