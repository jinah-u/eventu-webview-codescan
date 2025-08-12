import {
  ApplicationResponse,
  ApplyResponse,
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
      `/${promotionId}/tickets?perPage=1${containUsedTicket ? '&containUsedTicket=true' : ''}`,
    );
  };

  getApplicationList = (promotionId: number) => {
    return this.get<Pagination.Page<ApplicationResponse>>(`/${promotionId}/applications?perPage=1`);
  };

  getWinningList = (promotionId: number) => {
    return this.get<Pagination.Page<ApplicationResponse>>(`/${promotionId}/winnings?perPage=1`);
  };

  applyPromotion = (promotionId: number, inventoryId: number) => {
    return this.post<ApplyResponse, null>(
      `/${promotionId}/applications?inventoryId=${inventoryId}`,
    );
  };

  getBaseUrl = () => {
    return this.instance.getUri();
  };
}

export default PromotionService;
