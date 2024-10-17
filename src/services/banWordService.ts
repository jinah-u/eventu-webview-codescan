import BanWord from 'types/banWord';
import Api from './api';
import { BAN_WORD_TYPE } from 'constants/banWord';

class BanWordService extends Api {
  constructor() {
    super(`${process.env.REACT_APP_REST_API_URL}`);
  }

  validateEvent = async (content: string) => {
    const response = await this.post<BanWord.ValidationResponse[], BanWord.ValidationRequest>(
      `/v1/ban-word/validation`,
      { banWordTypeId: BAN_WORD_TYPE.EVENT, content },
    );

    if (response.code === '000000') {
      return response.result;
    } else {
      throw new Error(response.messages.join(', '));
    }
  };

  validateNickname = async (content: string) => {
    const response = await this.post<BanWord.ValidationResponse[], BanWord.ValidationRequest>(
      `/v1/ban-word/validation`,
      { banWordTypeId: BAN_WORD_TYPE.NICKNAME, content },
    );

    if (response.code === '000000') {
      return response.result;
    } else {
      throw new Error(response.messages.join(', '));
    }
  };
}

export default BanWordService;
