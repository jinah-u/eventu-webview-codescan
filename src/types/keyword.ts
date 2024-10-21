namespace Keyword {
  export namespace Request {
    export type Interest = {
      interestYn: 'Y' | 'N';
    };
  }

  export type Keyword = {
    keywordCategoryId: number;
    keywordCategoryNm?: string;
    keywordId?: number;
    keywordNm: string;
    thumbnailImageUrl?: string;
    deleteYn?: 'Y' | 'N';
  };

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
