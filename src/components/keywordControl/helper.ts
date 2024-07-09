import { SearchOptions } from 'Search';

type GetSearchOption = (searchWord: string) => SearchOptions;
export const getSearchOption: GetSearchOption = searchWord => ({
  index: 'keyword',
  queryType: 'word',
  resultColumn: ['category_id', 'category_nm', 'keyword_id', 'keyword_nm'],
  searchWord,
});

type GetTopKeywordList = (unGroupedKeywordList: Keyword.Keyword[]) => Keyword.Keyword[];
export const getTopKeywordList: GetTopKeywordList = list => {
  let result: Keyword.Keyword[] = [];

  const grouped = Object.groupBy(list, ({ keywordCategoryId }) => keywordCategoryId);
  for (let key in grouped) {
    const keywords = grouped[key];
    const topKeyword = keywords![0];
    result.push(topKeyword);
  }

  return result;
};

export const isKeywordEquals = (keyword1: Keyword.Keyword, keyword2: Keyword.Keyword) =>
  keyword1.keywordNm === keyword2.keywordNm &&
  keyword1.keywordCategoryId === keyword2.keywordCategoryId;
