export namespace Drawing {
  export interface Response {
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

  export interface ApplyRequest {
    drawingId: number;
    applyQuantity: number;
  }

  export interface WiningResponse {
    winingId: number;
    applicantId: number;
    drawingId: number;
    issueId: number;
    drawingNm: string;
    couponNum: string;
    productId: string;
    productNm: string;
    productDesc: string;
    productImgUrl: string;
    drawingImgUrl: string;
    barcodeImgUrl: string;
    receiverPhoneNum: string;
    categoryNm: string;
    brandNm: string;
    validStartDt: number;
    validEndDt: number;
    registerDtm: number;
  }
}

export interface WiningResponse {
  winingId: number;
  applicantId: number;
  drawingId: number;
  issueId: number;
  drawingNm: string;
  couponNum: string;
  productId: string;
  productNm: string;
  productDesc: string;
  productImgUrl: string;
  drawingImgUrl: string;
  barcodeImgUrl: string;
  receiverPhoneNum: string;
  categoryNm: string;
  brandNm: string;
  validStartDt: number;
  validEndDt: number;
  registerDtm: number;
}
