import { useInfiniteQuery, useMutation, useQuery } from '@tanstack/react-query';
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

export const useGetBannerInfinte = (
  bannerTypeCd: string,
  eventHubTypeId: number,
  isLogin: boolean,
  enabled: boolean,
) => {
  const PER_PAGE = 10;
  return useInfiniteQuery({
    queryKey: ['banner', 'no-session', 'infinite', bannerTypeCd, eventHubTypeId],
    queryFn: async ({ pageParam }) =>
      isLogin
        ? await bannerService.getBannerSession(bannerTypeCd, eventHubTypeId, pageParam, PER_PAGE)
        : await bannerService.getBannerNoSession(bannerTypeCd, pageParam, PER_PAGE),
    initialPageParam: 1,
    getNextPageParam: ({
      result: {
        pagination: { page, totalPage },
      },
    }) => (page >= totalPage ? undefined : page + 1),
    staleTime: 0,
    enabled: enabled,
    refetchOnWindowFocus: false,
  });
};

export const useGetFeedBanner = () => {
  return useMutation({
    mutationFn: async () => await bannerService.getFeedBanner(),
  });
};
