export type InventoryResponse = {
  promotionId: number;
  productId: string;
  quantity: number;
};

export type InventoryWithStatsResponse = {
  inventoryId: number;
  nm: string;
  promotionId: number;
  initQuantity: number;
  quantity: number;
  imageFileId: number;
  imageFileUrl: string;
  activeStartDtm: number;
  activeEndDtm: number;
  applicationCount: number;
  winningCount: number;
};

export type PromotionInfoResponse = {
  promotionId: number;
  nm: string;
  ticketIssueStartDtm: number;
  ticketIssueEndDtm: number;
  applyStartDtm: number;
  applyEndDtm: number;
  showWinningStartDtm?: number;
  showWinningEndDtm?: number;
  maxApplicationCountPerMember: number;
  maxObtainableTicketCountPerMember: number;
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

export type ApplicationCountResponse = {
  promotionId: number;
  applicationCount: number;
};

export type ApplyResponse = {
  applicationId: number;
  isWin: boolean;
};
