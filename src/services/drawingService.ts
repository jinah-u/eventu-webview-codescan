import Api from './api';

import { DrawingApplyRequest, DrawingResponse, WiningResponse } from 'types/drawing';
import { Page } from '../types/pagination';

class DrawingService extends Api {
  constructor() {
    super(`${process.env.REACT_APP_REST_API_URL}`);
  }

  getDrawings = () => {
    return this.get<Page<DrawingResponse>>(`/v1/coupons/drawings`);
  };

  applyDrawing = (request: DrawingApplyRequest) => {
    return this.post<undefined, DrawingApplyRequest>(`/v1/coupons/drawings/apply`, request);
  };

  getDrawingWiningUnconfirmed = () => {
    return this.get<number>(`/v1/coupons/drawings/winging/unconfirmed`);
  };

  getDrawingWiningList = () => {
    return this.get<Page<WiningResponse>>(`/v1/coupons/drawings/winging`);
  };

  getDrawingWiningById = (winingId: number) => {
    return this.get<WiningResponse>(`/v1/coupons/drawings/winging/${winingId}`);
  };

  confirmDrawingWinning = () => {
    return this.put<undefined, undefined>(`/v1/coupons/drawings/winging/confirm`);
  };
}

export default DrawingService;
