import Api from './api';

import { Pagination, Banner } from 'types';

class MemberService extends Api {
  constructor() {
    super(`${process.env.REACT_APP_REST_API_URL}`);
  }

  getBannerNoSession = (bannerTypeCd: string) => {
    return this.get<Pagination.Page<Banner.Common>>(`/v1/banners/no-session/${bannerTypeCd}`);
  };

  getBannerSession = (bannerTypeCd: string) => {
    return this.get<Pagination.Page<Banner.Common>>(`/v1/banners/${bannerTypeCd}`);
  };

  getFeedBanner = () => {
    return this.get<Banner.Feed>(`/v1/banners/feed`);
  };

  getFeedBanner = () => {
    return this.get<FeedBanner>(`/v1/banners/feed`);
  };
}

export default MemberService;
