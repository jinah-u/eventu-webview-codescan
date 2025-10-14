import Api from './api';

import { Pagination, Banner } from 'types';
import { EVENT_HUB_TYPE } from '../constants/eventHub';

class MemberService extends Api {
  constructor() {
    super(`${process.env.REACT_APP_REST_API_URL}`);
  }

  getBannerNoSession = (bannerTypeCd: string, page: number = 1, perPage: number = 20) => {
    return this.get<Pagination.Page<Banner.Common>>(
      `/v1/banners/no-session/${bannerTypeCd}?page=${page}&perPage=${perPage}`,
    );
  };

  getBannerSession = (
    bannerTypeCd: string,
    eventHubTypeId: number = EVENT_HUB_TYPE.INPROGRESS,
    page: number = 1,
    perPage: number = 20,
  ) => {
    return this.get<Pagination.Page<Banner.Common>>(
      `/v1/banners/${bannerTypeCd}?type=${eventHubTypeId}&page=${page}&perPage=${perPage}`,
    );
  };

  getFeedBanner = () => {
    return this.get<Banner.Feed>(`/v1/banners/feed`);
  };
}

export default MemberService;
