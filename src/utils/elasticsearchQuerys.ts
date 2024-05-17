// 검색 목록 받아오기
import { SearchQuery } from 'Search';
import { SearchQueryOptions } from 'Search';

export const defaultSearchQuery = ({
  size,
  resultColumn,
  start,
  searchWord,
}: SearchQueryOptions) => {
  const searchQuery: SearchQuery = {
    aggs: {},
    size: size || 20,
    _source: {
      includes: [...resultColumn],
    },
    from: start || 0,
    sort: [
      {
        _score: 'desc',
      },
    ],
  };
  if (!!searchWord && searchWord.length > 0)
    searchQuery.query = {
      bool: {
        should: [
          {
            multi_match: {
              query: searchWord,
              fields: [],
              type: 'best_fields',
              operator: 'and',
            },
          },
          {
            multi_match: {
              query: searchWord,
              fields: [],
              type: 'cross_fields',
            },
          },
          {
            multi_match: {
              query: searchWord,
              fields: [],
              type: 'phrase',
            },
          },
          {
            multi_match: {
              query: searchWord,
              fields: [],
              type: 'phrase_prefix',
            },
          },
        ],
      },
    };
  return searchQuery;
};

// 단어 입력마다 자동 검색
export const autoSearchQuery = ({ size, resultColumn, searchWord }: SearchQueryOptions) =>
  JSON.stringify({
    size: size || 5,
    query: {
      bool: {
        must: [
          {
            multi_match: {
              query: searchWord,
              type: 'bool_prefix',
              fields: [],
            },
          },
        ],
      },
    },
    _source: {
      includes: [...resultColumn],
    },
  });
