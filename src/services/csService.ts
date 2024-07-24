import {
  Faq,
  Notice,
  QnaCategory,
  QnaDetail,
  QnaSummary,
  QnaWrite,
  TermsCd,
  TermsDetail,
} from 'types/cs';
import Api from './api';
import { Page } from 'types/pagination';

class CsService extends Api {
  constructor() {
    super(`${process.env.REACT_APP_REST_API_URL}/v1/cs`);

    this.instance.interceptors.request.use(config => {
      const accessToken = localStorage.getItem('accessToken');
      config.headers.set('Authorization', `Bearer ${accessToken}`);

      if (process.env.REACT_APP_REST_ENV === 'DEV') {
        config.headers.set('Authorization', 'KJOR756465');
      }

      return config;
    });

    this.instance.interceptors.response.use(
      response => {
        return response;
      },
      error => {
        return Promise.reject(error);
      },
    );
  }

  getNoticeList = (page: number) => {
    return this.get<Page<Notice>>(`/notices?page=${page}&perPage=10`);
  };

  getTermsDetail = (termsCd: TermsCd) => {
    return this.get<TermsDetail>(`/terms/${termsCd}`);
  };

  getFaqList = (page: number) => {
    return this.get<Page<Faq>>(`/faqs?page=${page}&perPage=10`);
  };

  getQnaList = (page: number) => {
    return this.get<Page<QnaSummary>>(`/qnas?page=${page}&perPage=10`);
  };

  getQnaDetail = (qnaId: number) => {
    return this.get<QnaDetail>(`/qnas/${qnaId}`);
  };

  registerQna = (qna: QnaWrite) => {
    return this.post<null, QnaWrite>('/qnas', qna);
  };

  getQnaCategories = () => {
    return this.get<Page<QnaCategory>>('/qnas/categories?perPage=100');
  };
}

export { CsService };
