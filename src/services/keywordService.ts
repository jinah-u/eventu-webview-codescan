import Api from './api';

class KeywordService extends Api {
  constructor() {
    super(`${process.env.REACT_APP_REST_API_URL}/v1/keywords`);
  }

  requestGetInterestKeywords = async () => {
    const { result } = await this.get<Keyword.Keyword[]>('/interest');
    return result;
  };

  requestSetInterest = async (keywordId: number, isInterest: boolean) => {
    const { result } = await this.post<null, Keyword.Request.Interest>(`/${keywordId}/interest`, {
      interestYn: isInterest ? 'Y' : 'N',
    });
    return result;
  };
}

export { KeywordService };
