export interface MonthlyEventResponse {
  eventId: number;
  applicantYn: string;
  eventNm: string;
  brandNm: string;
  winningQuantity: number;
  thumbImgUrl: string;
  mainImgUrl: string;
  detailImgUrl: string;
  eventApplyStartDtm: number;
  eventApplyEndDtm: number;
}

export interface MyMonthlyEventResponse {
  applicantId: number;
  eventId: number;
  eventNm: string;
  brandNm: string;
  platformNm: string;
  mainImgUrl: string;
  thumbImgUrl: string;
  detailImgUrl: string;
  confirmYn: string;
  winningYn: string;
  addressYn: string;
  eventApplyStartDtm: number;
  eventApplyEndDtm: number;
  resultAnnounceDtm: number;
  eventEndDtm: number;
}

export interface MyMonthlyEventConfirmResponse {
  winningYn: string;
}

export interface ApplyResponse {
  eventId: number;
  resultAnnounceDtm: number;
  eventEndDtm: number;
}

export interface MyAddress {
  receiveNm: string;
  phoneNum: string;
  addressMain: string;
  addressSub: string;
  postNum: string;
}

export interface MyEventAddress {
  eventNm: string;
  brandNm: string;
  mainImgUrl: string;
  detailImgUrl: string;
  thumbImgUrl: string;
  receiveNm: string;
  phoneNum: string;
  addressMain: string;
  addressSub: string;
  postNum: string;
}

export interface WinningAddress extends MyAddress {
  applicantId: number;
}
