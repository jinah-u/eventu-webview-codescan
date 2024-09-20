import { QnaStatus, QnaStatusCd, QnaWrite, Terms, TermsCd } from 'types/cs';

export const TERMS_CD = {
  TERM_OF_USE: '302001',
  TERM_OF_PRIVACY: '302002',
  TERM_OF_EVENT_WRITE: '302010',
  TERM_OF_MARKETING: '302004',
} as const;

export const TERMS_CD_DATA: { [key in TermsCd]: Terms } = {
  '302001': {
    termsCd: '302001',
    termsTitle: '서비스 이용약관',
    requiredYn: 'Y',
    displayYn: 'Y',
  },
  '302002': {
    termsCd: '302002',
    termsTitle: '개인정보처리방침',
    requiredYn: 'Y',
    displayYn: 'Y',
  },
  '302010': {
    termsCd: '302010',
    termsTitle: '이벤트 작성 등록 약관',
    requiredYn: 'N',
    displayYn: 'Y',
  },
  '302004': {
    termsCd: '302004',
    termsTitle: '마케팅정보수신동의',
    requiredYn: 'Y',
    displayYn: 'Y',
  },
};

export const QNA_STATUS_CD = {
  WATING: '301001',
  COMPLETED: '301002',
  REJECTED: '301003',
} as const;

export const QNA_STATUS_CD_DATA: { [key in QnaStatusCd]: QnaStatus } = {
  '301001': {
    qnaStatusCd: '301001',
    label: '답변대기',
  },
  '301002': {
    qnaStatusCd: '301002',
    label: '답변완료',
  },
  '301003': {
    qnaStatusCd: '301003',
    label: '답변제외',
  },
} as const;

export const qnaWriteDefaultValues: QnaWrite = {
  questionTitle: '',
  questionContent: '',
  categoryId: 0,
  isAgree: false,
};
