/**
 * 공지사항
 */
export type Notice = {
  noticeId: number;
  noticeTitle: string;
  noticeContent: string;
  registerDtm: number;
};

/**
 * 약관
 */
export type TermsCd =
  | '302001'
  | '302002'
  | '302003'
  | '302004'
  | '302005'
  | '302006'
  | '302007'
  | '302008'
  | '302009'
  | '302010';

export type Terms = {
  termsCd: TermsCd;
  termsTitle: string;
  requiredYn: 'Y' | 'N';
  displayYn: 'Y' | 'N';
};

export type TermsDetail = {
  detailId: number;
  termsCd: TermsCd;
  termsContent: string;
  termsVersion: string;
};

/**
 * 자주 묻는 질문
 */
export type Faq = {
  faqId: number;
  platformId: number;
  categoryId: number;
  categoryTitle: string;
  faqTitle: string;
  faqContent: string;
};
