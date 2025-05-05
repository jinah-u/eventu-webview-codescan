import { keywordSchema } from 'pages/event/renewalWrite/schema';
import { InferType } from 'yup';

namespace Keyword {
  export namespace Request {
    export type Interest = {
      interestYn: 'Y' | 'N';
    };
  }

  export type Keyword = InferType<typeof keywordSchema>;

  export type KeywordCategory = {
    keywordCategoryId: number;
    keywordCategoryNm: string;
    categoryImageUrl: string;
    displayOrder: number;
  };

  export type InterestKeyword = Keyword & {
    interestYn: 'Y' | 'N';
  };
}
export default Keyword;
