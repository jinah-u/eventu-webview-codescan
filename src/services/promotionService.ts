import {
  ApplicationResponse,
  PromotionInfoResponse,
  TicketResponse,
} from 'types/marketingPromotion';
import Api from './api';
import { Pagination } from 'types';

class PromotionService extends Api {
  constructor() {
    super(`${process.env.REACT_APP_REST_API_URL}/v1/marketing-promotions`);
  }

  getPromotionInfo = (promotionId: number) => {
    return this.get<PromotionInfoResponse>(`/${promotionId}`);
  };

  getTicketList = (promotionId: number, containUsedTicket: boolean) => {
    return this.get<Pagination.Page<TicketResponse>>(
      `/${promotionId}/tickets${containUsedTicket ? '?containUsedTicket=true' : ''}`,
    );
  };

  getApplicationList = (promotionId: number) => {
    return this.get<Pagination.Page<ApplicationResponse>>(`/${promotionId}/applications`);
  };

  getWinningList = (promotionId: number) => {
    return this.get<Pagination.Page<ApplicationResponse>>(`/${promotionId}/winnings`);
  };

  applyPromotion = (promotionId: number) => {
    return this.post<null, null>(`/${promotionId}/applications`);
  };

  getBaseUrl = () => {
    return this.instance.getUri();
  };
}

export default PromotionService;
