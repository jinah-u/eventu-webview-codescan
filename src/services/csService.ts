import { Pagination, CS } from 'types';
import Api from './api';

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
    return this.get<Pagination.Page<CS.Notice>>(
      `/notices?page=${page}&perPage=10&sortField=registerDtm&sortType=DESC`,
    );
  };

  getTermsDetail = (termsCd: CS.TermsCd) => {
    return this.get<CS.TermsDetail>(`/terms/${termsCd}`);
  };

  getFaqList = (page: number) => {
    return this.get<Pagination.Page<CS.Faq>>(
      `/faqs?page=${page}&perPage=10&sortField=registerDtm&sortType=DESC`,
    );
  };

  getQnaList = (page: number) => {
    return this.get<Pagination.Page<CS.QnaSummary>>(
      `/qnas?page=${page}&perPage=10&sortField=registerDtm&sortType=DESC`,
    );
  };

  getQnaDetail = (qnaId: number) => {
    return this.get<CS.QnaDetail>(`/qnas/${qnaId}`);
  };

  registerQna = (qna: CS.QnaWrite) => {
    return this.post<null, CS.QnaWrite>('/qnas', qna);
  };

  getQnaCategories = () => {
    return this.get<Pagination.Page<CS.QnaCategory>>('/qnas/categories?perPage=100');
  };
}

export { CsService };
