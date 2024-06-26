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
  receiveNm?: string;
  phoneNum?: string;
  addressMain?: string;
  addressSub?: string;
  postNum?: string;
}

export interface WinningAddress extends MyAddress {}
