import { SearchQuery } from 'Search';
import { SearchQueryOptions } from 'Search';

// 검색 목록 받아오기
export const defaultListQuery = ({ size, resultColumn, start, searchWord }: SearchQueryOptions) => {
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
export const autoKeywordQuery = ({ size, resultColumn, searchWord }: SearchQueryOptions) =>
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

// 마감임박 이벤트
export const endlineEventQuery = ({
  size,
  resultColumn,
  start,
  applyTypeId,
}: SearchQueryOptions) => {
  const today = new Date();
  const startRange = new Date(today).setHours(0, 0, 0, 0) / 1000;
  const endRange = new Date(today.setDate(today.getDate() + 3)).setHours(0, 0, 0, 0) / 1000;
  const searchQuery: SearchQuery = {
    aggs: {},
    size: size || 20,
    _source: {
      includes: [...resultColumn],
    },
    from: start || 0,
    sort: [
      {
        event_end_dt: {
          order: 'asc',
        },
      },
      {
        _score: 'desc',
      },
    ],
    query: {
      bool: {
        must: [
          {
            range: {
              event_end_dt: {
                gte: startRange,
                lt: endRange,
              },
            },
          },
        ],
      },
    },
  };
  if (!!applyTypeId && applyTypeId > 0) {
    searchQuery.query.bool.must = [
      ...searchQuery.query.bool.must,
      {
        match: {
          apply_type_id: applyTypeId,
        },
      },
    ];
  }
  return searchQuery;
};

// 경품별 이벤트 - 브랜드/경품
export const brandPrizeQuery = ({ size, resultColumn, start, applyTypeId }: SearchQueryOptions) => {
  const searchQuery: SearchQuery = {
    aggs: {},
    size: size || 20,
    _source: {
      includes: [...resultColumn],
    },
    from: start || 0,
    sort: [
      {
        event_cnt: {
          order: 'desc',
        },
      },
      {
        'keyword_nm.keyword': {
          order: 'asc',
        },
      },
    ],
    query: {
      bool: {
        must: [],
      },
    },
  };
  if (!!applyTypeId && applyTypeId > 0) {
    searchQuery.query.bool.must = [
      ...searchQuery.query.bool.must,
      {
        match: {
          apply_type_ids: applyTypeId,
        },
      },
    ];
  }
  return searchQuery;
};

// 경품별 이벤트
export const brandPrizeEventQuery = ({
  size,
  resultColumn,
  start,
  applyTypeId,
  keywordId,
}: SearchQueryOptions) => {
  const today = new Date();
  const startRange = new Date(today).setHours(0, 0, 0, 0) / 1000;
  const searchQuery: SearchQuery = {
    aggs: {},
    size: size || 20,
    _source: {
      includes: [...resultColumn],
    },
    from: start || 0,
    sort: [
      {
        event_end_dt: {
          order: 'asc',
        },
      },
      {
        'event_nm.event': {
          order: 'asc',
        },
      },
    ],
    query: {
      bool: {
        must: [
          {
            range: {
              event_end_dt: {
                gte: startRange,
              },
            },
          },
        ],
      },
    },
  };
  if (!!applyTypeId && applyTypeId > 0) {
    searchQuery.query.bool.must = [
      ...searchQuery.query.bool.must,
      {
        match: {
          apply_type_id: applyTypeId,
        },
      },
    ];
  }
  if (!!keywordId && keywordId > 0) {
    console.log(keywordId);
    searchQuery.query.bool.must = [
      ...searchQuery.query.bool.must,
      {
        term: {
          keyword_id: keywordId,
        },
      },
    ];
  }
  return searchQuery;
};
