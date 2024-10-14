import Api from './api';

import { Pagination, Drawing } from 'types';

class DrawingService extends Api {
  constructor() {
    super(`${process.env.REACT_APP_REST_API_URL}`);
  }

  getDrawings = () => {
    return this.get<Pagination.Page<Drawing.Response>>(`/v1/coupons/drawings`);
  };

  applyDrawing = (request: Drawing.ApplyRequest) => {
    return this.post<undefined, Drawing.ApplyRequest>(`/v1/coupons/drawings/apply`, request);
  };

  getDrawingWiningUnconfirmed = () => {
    return this.get<number>(`/v1/coupons/drawings/winging/unconfirmed`);
  };

  getDrawingWiningList = () => {
    return this.get<Pagination.Page<Drawing.WiningResponse>>(`/v1/coupons/drawings/winging`);
  };

  getDrawingWiningById = (winingId: number) => {
    return this.get<Drawing.WiningResponse>(`/v1/coupons/drawings/winging/${winingId}`);
  };

  confirmDrawingWinning = () => {
    return this.put<undefined, undefined>(`/v1/coupons/drawings/winging/confirm`);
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
