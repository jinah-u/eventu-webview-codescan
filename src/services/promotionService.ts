import {
  ApplicationResponse,
  PromotionInfoResponse,
  TicketResponse,
} from 'types/marketingPromotion';
import Api from './api';
import { Pagination } from 'types';

class PromotionService extends Api {
  constructor() {
    super('http://5.0.55.70:8080/v1/marketing-promotions');
  }

  getPromotionInfo = async (promotionId: number) => {
    const { result, code, messages } = await this.get<PromotionInfoResponse>(`/${promotionId}`);
    if (code !== '000000') {
      throw new Error(messages.join(', '));
    }

    return result;
  };

  getTicketList = async (promotionId: number, containUsedTicket: boolean) => {
    const { result, code, messages } = await this.get<Pagination.Page<TicketResponse>>(
      `/${promotionId}/tickets${containUsedTicket ? '?containUsedTicket=true' : ''}`,
    );
    if (code !== '000000') {
      throw new Error(messages.join(', '));
    }

    return result;
  };

  getApplicationList = async (promotionId: number) => {
    const { result, code, messages } = await this.get<Pagination.Page<ApplicationResponse>>(
      `/${promotionId}/applications`,
    );
    if (code !== '000000') {
      throw new Error(messages.join(', '));
    }

    return result;
  };

  getWinningList = async (promotionId: number) => {
    const { result, code, messages } = await this.get<Pagination.Page<ApplicationResponse>>(
      `/${promotionId}/winnings`,
    );
    if (code !== '000000') {
      throw new Error(messages.join(', '));
    }

    return result;
  };

  applyPromotion = async (promotionId: number) => {
    const { result, code, messages } = await this.post<null, null>(`/${promotionId}/applications`);
    if (code !== '000000') {
      throw new Error(messages.join(', '));
    }

    return result;
  };

  getBaseUrl = () => {
    return this.instance.getUri();
  };
}

export default PromotionService;
