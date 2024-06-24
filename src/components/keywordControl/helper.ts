import { SearchOptions } from 'Search';
import { Event } from 'types/event';

type GetSearchOption = (searchWord: string) => SearchOptions;
export const getSearchOption: GetSearchOption = searchWord => ({
  index: 'keyword',
  queryType: 'word',
  resultColumn: ['category_id', 'category_nm', 'keyword_id', 'keyword_nm'],
  searchWord,
});

type GetGroupedKeywordList = (unGroupedKeywordList: Keyword.Keyword[]) => Keyword.Keyword[];
export const getGroupedKeywordList: GetGroupedKeywordList = list => {
  let result: Keyword.Keyword[] = [];

  const grouped = Object.groupBy(list, ({ keywordCategoryId }) => keywordCategoryId);
  for (let key in grouped) {
    const groupedByCategoryId = grouped[key];
    const firstKeyword = groupedByCategoryId && groupedByCategoryId[0];

    if (!!firstKeyword) {
      result.push(firstKeyword);
    }
  }

  return result;
};

export const isKeywordEquals = (keyword1: Keyword.Keyword, keyword2: Keyword.Keyword) =>
  keyword1.keywordNm === keyword2.keywordNm &&
  keyword1.keywordCategoryId === keyword2.keywordCategoryId;
