import Api from './api';

import { DrawingApplyRequest, DrawingResponse } from 'types/drawing';
import { Page } from '../types/pagination';

class DrawingService extends Api {
  constructor() {
    super(`${process.env.REACT_APP_REST_API_URL}`);
    this.instance.interceptors.request.use(config => {
      const accessToken = localStorage.getItem('accessToken');
      config.headers.set('Authorization', `Bearer ${accessToken}`);

      if (process.env.REACT_APP_REST_ENV === 'DEV') {
        config.headers.set('Authorization', 'KJOR756465');
      }

      return config;
    });

    this.instance.interceptors.response.use(
      response => {
        return response;
      },
      error => {
        return Promise.resolve(error.response);
      },
    );
  }

  getDrawings = () => {
    return this.get<Page<DrawingResponse>>(`/v1/coupons/drawings`);
  };

  applyDrawing = (request: DrawingApplyRequest) => {
    return this.post<undefined, DrawingApplyRequest>(`/v1/coupons/drawings/apply`, request);
  };
}

export default DrawingService;
