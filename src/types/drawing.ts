export interface DrawingResponse {
  drawingId: number;
  drawingNm: string;
  drawingDesc: string;
  quantity: number;
  applyLimitQuantity: number;
  startDtm: number;
  endDtm: number;
  applyStartDtm: number;
  applyEndDtm: number;
  applyPoint: number;
  resultAnnounceDtm: number;
  totalApplyQuantity: number;
  productId: number;
  brandId: number;
  brandNm: string;
  categoryId: number;
  categoryNm: string;
  productNm: string;
  productTypeCd: string;
  productDisplayYn: string;
  productDesc: string;
  imgUrl: string;
  validDt: number;
  registerDtm: number;
}

export interface DrawingApplyRequest {
  drawingId: number;
  applyQuantity: number;
}
