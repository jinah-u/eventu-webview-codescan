import Api from './api';
import { Keyword } from 'types';

class KeywordService extends Api {
  constructor() {
    super(`${process.env.REACT_APP_REST_API_URL}/v1/keywords`);
  }

  requestGetInterestKeywords = async () => {
    const { result, code, messages } = await this.get<Keyword.Keyword[]>('/interest');
    if (code !== '000000') {
      throw new Error(messages.join(', '));
    }

    return result;
  };

  requestGetIsInterestKeywordById = async (keywordId: number) => {
    const { result, code, messages } = await this.get<Keyword.Request.Interest>(
      `/${keywordId}/interest`,
    );
    if (code !== '000000') {
      throw new Error(messages.join(', '));
    }

    return result;
  };

  requestSetInterest = async (keywordId: number, isInterest: boolean) => {
    return await this.post<null, Keyword.Request.Interest>(`/${keywordId}/interest`, {
      interestYn: isInterest ? 'Y' : 'N',
    });
  };
}

export { KeywordService };
