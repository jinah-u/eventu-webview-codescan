export type InventoryResponse = {
  inventoryId: number;
  promotionId: number;
  productId: string;
  quantity: number;
};

export type PromotionInfoResponse = {
  promotionId: number;
  nm: string;
  ticketIssueStartDtm: number;
  ticketIssueEndDtm: number;
  applyStartDtm: number;
  applyEndDtm: number;
  displayStartDtm: number;
  displayEndDtm: number;
  maxApplicationCount: number;
  ticketConsumesPerApplication: number;
};

export type TicketResponse = {
  ticketId: number;
  promotionId: number;
  memberId: number;
  registerDtm: number;
};

export type ApplicationResponse = {
  applicationId: number;
  promotionId: number;
  registerDtm: number;
};
