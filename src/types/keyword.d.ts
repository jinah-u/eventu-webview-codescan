declare module Keyword {
  namespace Request {
    type Interest = {
      interestYn: 'Y' | 'N';
    };
  }

  type Keyword = {
    keywordCategoryId: number;
    keywordCategoryNm?: string;
    keywordId?: number;
    keywordNm: string;
    thumbnailImageUrl?: string;
    deleteYn?: 'Y' | 'N';
  };

  type KeywordCategory = {
    keywordCategoryId: number;
    keywordCategoryNm: string;
    categoryImageUrl: string;
    displayOrder: number;
  };

  type InterestKeyword = Keyword & {
    interestYn: 'Y' | 'N';
  };
}
