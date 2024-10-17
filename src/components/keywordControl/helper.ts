import { Search, Keyword } from 'types';

export const getSearchOption = (searchWord: string) => {
  const searchOption: Search.SearchOptions = {
    index: 'keyword',
    queryType: 'word',
    resultColumn: ['category_id', 'category_nm', 'keyword_id', 'keyword_nm'],
    searchWord,
  };
  return searchOption;
};

export const getTopKeywordList = (keywordList: Keyword.Keyword[]) => {
  let result: Keyword.Keyword[] = [];

  const groupedKeywords = keywordList.reduce((hash: { [key: number]: Keyword.Keyword[] }, cur) => {
    hash[cur.keywordCategoryId]
      ? hash[cur.keywordCategoryId].push(cur)
      : (hash[cur.keywordCategoryId] = [cur]);
    return hash;
  }, {});

  for (let groupKey in groupedKeywords) {
    const keywordList = groupedKeywords[groupKey];
    const topKeyword = keywordList![0];
    result.push(topKeyword);
  }

  return result;
};

export const isKeywordEquals = (keyword1: Keyword.Keyword, keyword2: Keyword.Keyword) =>
  keyword1.keywordNm === keyword2.keywordNm &&
  keyword1.keywordCategoryId === keyword2.keywordCategoryId;
