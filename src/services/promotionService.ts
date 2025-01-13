import Promotion from 'types/promotion';
import Api, { EventURestResponse } from './api';
import axios, { AxiosRequestConfig } from 'axios';

class PromotionService extends Api {
  constructor() {
    super(`${process.env.REACT_APP_REST_API_URL}`);
  }

  // 응모 여부 확인
  checkApplied = async (promotionId: number) => {
    const headers: { [key: string]: string } = {};
    const accessToken = localStorage.getItem('accessToken');
    headers['Authorization'] = `Bearer ${accessToken}`;
    if (process.env.REACT_APP_REST_ENV === 'LOCAL') {
      const refreshToken = localStorage.getItem('refreshToken');
      if (refreshToken) {
        headers['RefreshToken'] = refreshToken;
      }
    }

    const config: AxiosRequestConfig = {
      withCredentials: true,
      headers,
    };

    const res = await axios.get<EventURestResponse<Promotion.Response.Apply>>(
      `${process.env.REACT_APP_REST_API_URL}/v1/promotions/apply/${promotionId}`,
      config,
    );

    return res.data.result;
  };

  //이벤트 응모
  apply = async (promotionId: number) => {
    const res = await this.post(`/v1/promotions/${promotionId}`);

    //이미 응모한 경우 에러 처리
    if (res.code === '400003') {
      throw new Error(res.code);
    }

    return res.result;
  };
}

export default PromotionService;
