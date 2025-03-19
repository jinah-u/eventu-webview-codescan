import { CS } from 'types';

export const TERMS_CD = {
  TERM_OF_USE: '302001', // 통합
  TERM_OF_PRIVACY_COLLECT_AND_USE: '302002', // 통합
  TERM_OF_PRIVACY_FOR_3RD_PARTY_TRANSFER: '302003', // 통합
  TERM_OF_MARKETING: '302004', // 통합
  TERM_OF_PRIVACY_POLICY: '302006', // APP
  TERM_OF_EVENT_WRITE: '302010', // APP
  TERM_OF_PRIVACY_QNA_FOR_3RD_PART_TRANSFER: '302011', // APP
  TERM_OF_PRIVACY_COLLECT_AND_USE_FOR_EVENT: '302013', // 경품이벤트 약관
} as const;

export const TERMS_CD_DATA: Record<CS.TermsCd, CS.Terms> = {
  '302001': {
    termsCd: '302001',
    termsTitle: '서비스 통합 이용약관',
    requiredYn: 'Y',
    displayYn: 'Y',
  },
  '302002': {
    termsCd: '302002',
    termsTitle: '개인정보 수집 및 이용 동의',
    requiredYn: 'Y',
    displayYn: 'Y',
  },
  '302003': {
    termsCd: '302003',
    termsTitle: '개인정보의 제 3자 제공 동의',
    requiredYn: 'Y',
    displayYn: 'Y',
  },
  '302004': {
    termsCd: '302004',
    termsTitle: '마케팅 정보 수신 동의',
    requiredYn: 'Y',
    displayYn: 'Y',
  },
  '302010': {
    termsCd: '302010',
    termsTitle: '이벤트 글쓰기 등록 약관',
    requiredYn: 'Y',
    displayYn: 'Y',
  },
  '302011': {
    termsCd: '302011',
    termsTitle: '개인정보 수집 및 이용 동의', // 1:1 문의
    requiredYn: 'N',
    displayYn: 'Y',
  },
  '302006': {
    termsCd: '302006',
    termsTitle: '개인정보처리방침',
    requiredYn: 'N',
    displayYn: 'Y',
  },
  '302013': {
    termsCd: '302013',
    termsTitle: '개인정보 수집/이용 및 제공 동의', //
    requiredYn: 'N',
    displayYn: 'N',
  },
};

export const QNA_STATUS_CD = {
  WATING: '301001',
  COMPLETED: '301002',
  REJECTED: '301003',
} as const;

export const QNA_STATUS_CD_DATA: Record<CS.QnaStatusCd, CS.QnaStatus> = {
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

export const qnaWriteDefaultValues: CS.QnaWrite = {
  questionTitle: '',
  questionContent: '',
  categoryId: 0,
  isAgree: false,
};
