import { QNA_STATUS_CD, TERMS_CD } from 'constants/cs';
import { qnaWriteFormSchema } from 'pages/mypage/setting/qnaWrite/schema';
import { InferType } from 'yup';

namespace CS {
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
  export type TermsCd = (typeof TERMS_CD)[keyof typeof TERMS_CD];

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

  /**
   * 1:1 문의
   */
  export type QnaStatusCd = (typeof QNA_STATUS_CD)[keyof typeof QNA_STATUS_CD];

  export type QnaStatus = {
    qnaStatusCd: string;
    label: string;
  };

  export type QnaCategory = {
    categoryId: number;
    categoryTitle: string;
  };

  export type QnaSummary = {
    qnaId: number;
    platformId: number;
    qnaStatusCd: QnaStatusCd;
    questionTitle: string;
  };

  export type QnaDetail = {
    qnaId: number;
    platformId: number;
    qnaStatusCd: QnaStatusCd;
    questionTitle: string;
    questionContent: string;
    answerContent: string;
    categoryId: QnaCategory['categoryId'];
  };

  export type QnaWrite = InferType<typeof qnaWriteFormSchema>;
}
export default CS;
