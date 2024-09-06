import axios, { AxiosRequestConfig } from 'axios';
import Api, { EventURestResponse } from './api';
import {
  InviteCodeRequest,
  InviteCodeResponse,
  MyProfile,
  ModifyProfile,
  MemberProfile,
  ReportSelections,
  Report,
  PassCertRequest,
  Token,
} from 'types/member';
import { Page } from 'types/pagination';
import { Banner, FeedBanner } from '../types/banner';

class MemberService extends Api {
  constructor() {
    super(`${process.env.REACT_APP_REST_API_URL}`);
  }

  getBannerNoSession = (bannerTypeCd: string) => {
    return this.get<Page<Banner>>(`/v1/banners/no-session/${bannerTypeCd}`);
  };

  getBannerSession = (bannerTypeCd: string) => {
    return this.get<Page<Banner>>(`/v1/banners/${bannerTypeCd}`);
  };

  getFeedBanner = () => {
    return this.get<FeedBanner>(`/v1/banners/feed`);
  };
}

export default MemberService;
