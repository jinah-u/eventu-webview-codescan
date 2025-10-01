import { Ad } from 'types/ad';
import Api from './api';

class AdService extends Api {
  constructor() {
    super(`${process.env.REACT_APP_REST_API_URL}`);
  }

  getAd = (placementCd: Ad.PlacementCd) => {
    return this.get<Ad.Response>(`/v1/ads/placements/${placementCd}`);
  };
}

export default AdService;
