import { Search } from 'types';
// 쿼리폼 생성
const searchQuery = ({
  size,
  start,
  resultColumn,
  timestamp,
  sortQuery,
  mustQuery,
  randomSeed, //피드용
  filterEventIds, //피드용
  dedupeColumn,
}: Search.SearchQueryOptions) => {
  const newQuery: Search.SearchQuery = {
    size: size || 20,
    _source: {
      includes: [...resultColumn],
    },
    from: start || 0,
    // min_score: !!sortQuery?._score ? 2 : 0,
    min_score: 0,
    sort: [],
    query: {
      function_score: {
        query: {
          bool: {
            must: [{ range: { register_dtm: { lte: timestamp } } }],
          },
        },
        functions: [],
      },
    },
  };

  const boolQuery = newQuery.query.function_score.query.bool;

  if (!!sortQuery) {
    (Object.keys(sortQuery) as (keyof Search.SortQueryOptions)[]).forEach(key =>
      newQuery.sort.push({ [key]: sortQuery[key] }),
    );
  }

  if (!!mustQuery) {
    if (!!mustQuery.rangeQuery) boolQuery.must.push({ range: mustQuery.rangeQuery });
    if (!!mustQuery.matchQuery)
      (Object.keys(mustQuery.matchQuery) as (keyof Search.MatchQueryOptions)[]).forEach(key =>
        boolQuery.must.push({ match: { [key]: mustQuery.matchQuery?.[key] } }),
      );
    if (!!mustQuery.termsQuery)
      (Object.keys(mustQuery.termsQuery) as (keyof Search.TermsQueryOptions)[]).forEach(key =>
        boolQuery.must.push({ terms: { [key]: mustQuery.termsQuery?.[key] } }),
      );
    if (!!mustQuery.multiQuery) {
      const searchWords = mustQuery.multiQuery.query.split(' ');
      const newQuery = searchWords.map(el => `*${el}*`).join(' OR ');
      boolQuery.must.push({
        multi_match: {
          query: newQuery,
          fields: mustQuery.multiQuery.fields,
        },
      });
    }
  }

  // if (!!shouldQuery) {
  //   const multiMatch = (type: Search.MultiMatchType) => {
  //     const newMultiMatch = { query: shouldQuery.query, type: type, fields: shouldQuery.fields };
  //     if (type === 'bool_prefix') return newMultiMatch;
  //     else if (type === 'phrase') return { ...newMultiMatch, analyzer: 'synonym_analyzer' };
  //     else return { ...newMultiMatch, analyzer: 'synonym_analyzer', operator: 'or' };
  //   };
  //   boolQuery.should.push({ multi_match: multiMatch('bool_prefix') });
  //   boolQuery.should.push({ multi_match: multiMatch('phrase') });
  //   boolQuery.should.push({ multi_match: multiMatch('cross_fields') });
  //   boolQuery.should.push({ multi_match: multiMatch('phrase_prefix') });
  // }

  if (!!randomSeed && randomSeed > 0) {
    newQuery.query.function_score.functions.push({
      random_score: { seed: randomSeed, field: 'event_id' },
    });
    if (!!filterEventIds && filterEventIds.length > 0) {
      newQuery.query.function_score.functions.push({
        filter: { terms: { event_id: filterEventIds } },
        weight: 0,
      });
      newQuery.query.function_score.boost_mode = 'multiply';
    }
  }

  if (!!dedupeColumn) {
    newQuery.collapse = { field: dedupeColumn };
  }

  return newQuery;
};

// 검색
export const wordSearchQuery = ({
  size,
  start,
  resultColumn,
  timestamp,
  searchWord,
  index,
  isDedupe,
}: Search.WordSearchRequest) => {
  if (index === 'event') {
    const today = new Date();
    const startRange = new Date(today).setHours(0, 0, 0, 0) / 1000;
    const newQuery: Search.SearchQueryOptions = {
      size: size,
      start: start,
      resultColumn: resultColumn,
      timestamp: timestamp,
      sortQuery: {
        _score: 'desc',
        event_end_dt: 'asc',
        'event_nm.keyword_lowercase': 'asc',
        'event_nm.keyword': 'desc',
      },
      mustQuery: {
        rangeQuery: { event_end_dt: { gte: startRange } },
        matchQuery: { delete_yn: 'N', block_yn: 'N' },
        multiQuery: { query: searchWord, fields: ['event_nm.search', 'keyword_nms.search'] },
      },
    };

    return searchQuery(newQuery);
  } else {
    const newQuery: Search.SearchQueryOptions = {
      size: size,
      start: start,
      resultColumn: resultColumn,
      timestamp: timestamp,
      sortQuery: {
        _score: 'desc',
        event_cnt: 'desc',
        'keyword_nm.keyword_lowercase': 'asc',
        'keyword_nm.keyword': 'desc',
      },
      mustQuery: {
        matchQuery: { delete_yn: 'N' },
        multiQuery: { query: searchWord, fields: ['keyword_nm.search'] },
      },
    };
    if (isDedupe) newQuery.dedupeColumn = 'keyword_nm.keyword';
    return searchQuery(newQuery);
  }
};

// 마감임박 이벤트
export const endlineEventQuery = ({
  size,
  start,
  resultColumn,
  timestamp,
  applyTypeId,
}: Search.EventRequest) => {
  const today = new Date();
  const startRange = new Date(today).setHours(0, 0, 0, 0) / 1000;
  const endRange = new Date(today.setDate(today.getDate() + 3)).setHours(0, 0, 0, 0) / 1000;
  const newQuery: Search.SearchQueryOptions = {
    size: size,
    start: start,
    resultColumn: resultColumn,
    timestamp: timestamp,
    sortQuery: {
      event_end_dt: 'asc',
      'event_nm.keyword_lowercase': 'asc',
      'event_nm.keyword': 'desc',
    },
    mustQuery: {
      rangeQuery: {
        event_end_dt: { gte: startRange, lt: endRange },
      },
      matchQuery: { delete_yn: 'N', block_yn: 'N' },
    },
  };
  if (!!applyTypeId && applyTypeId > 0 && newQuery.mustQuery?.matchQuery)
    newQuery.mustQuery.matchQuery.apply_type_id = applyTypeId;
  return searchQuery(newQuery);
};

// 경품별 이벤트 - 브랜드/경품
export const brandPrizeQuery = ({
  size,
  start,
  resultColumn,
  timestamp,
  applyTypeId,
  categoryId,
}: Search.BrandPrizeRequest) => {
  const newQuery: Search.SearchQueryOptions = {
    size: size,
    start: start,
    resultColumn: resultColumn,
    timestamp: timestamp,
    sortQuery: {
      event_cnt: 'desc',
      'keyword_nm.keyword_lowercase': 'asc',
      'keyword_nm.keyword': 'desc',
    },
    mustQuery: { matchQuery: { delete_yn: 'N' } },
  };
  if (!!applyTypeId && applyTypeId > 0 && newQuery.mustQuery?.matchQuery)
    newQuery.mustQuery.matchQuery.apply_type_ids = applyTypeId;
  if (!!categoryId && categoryId > 0 && newQuery.mustQuery?.matchQuery)
    newQuery.mustQuery.matchQuery.category_id = categoryId;
  return searchQuery(newQuery);
};

// 조건별 이벤트 목록 (응모타입별, 경품별)
export const kindsOfEventQuery = ({
  size,
  start,
  resultColumn,
  timestamp,
  applyTypeId,
  keywordId,
  keywordIds,
}: Search.EventRequest) => {
  const today = new Date();
  const startRange = new Date(today).setHours(0, 0, 0, 0) / 1000;
  const newQuery: Search.SearchQueryOptions = {
    size: size,
    start: start,
    resultColumn: resultColumn,
    timestamp: timestamp,
    sortQuery: {
      event_end_dt: 'asc',
      'event_nm.keyword_lowercase': 'asc',
      'event_nm.keyword': 'desc',
    },
    mustQuery: {
      rangeQuery: { event_end_dt: { gte: startRange } },
      matchQuery: { delete_yn: 'N', block_yn: 'N' },
      termsQuery: {},
    },
  };
  if (!!applyTypeId && applyTypeId > 0 && newQuery.mustQuery?.matchQuery)
    newQuery.mustQuery.matchQuery.apply_type_id = applyTypeId;
  if (!!keywordId && keywordId > 0 && newQuery.mustQuery?.matchQuery)
    newQuery.mustQuery.matchQuery.keyword_ids = keywordId;
  if (!!keywordIds && keywordIds.length > 0 && newQuery.mustQuery?.termsQuery)
    newQuery.mustQuery.termsQuery.keyword_ids = keywordIds;
  return searchQuery(newQuery);
};

// 피드
export const feedQuery = ({
  size,
  start,
  resultColumn,
  timestamp,
  randomSeed,
  eventIds,
}: Search.FeedRequest) => {
  const today = new Date();
  const startRange = new Date(today).setHours(0, 0, 0, 0) / 1000;
  const newQuery: Search.SearchQueryOptions = {
    size: size,
    start: start,
    resultColumn: resultColumn,
    timestamp: timestamp,
    mustQuery: {
      rangeQuery: { event_end_dt: { gte: startRange } },
      matchQuery: { delete_yn: 'N', block_yn: 'N' },
    },
    randomSeed: randomSeed,
    filterEventIds: eventIds,
  };
  return searchQuery(newQuery);
};

// export const byEventIdsQuery = ({ resultColumn, eventIds }: SearchByEventIdRequest) => {
//   const newQuery: SearchQueryOptions = {
//     size: eventIds ? eventIds.length : 20,
//     start: 0,
//     resultColumn: resultColumn,
//     mustQuery: {
//       termsQuery: {},
//     },
//   };
//   if (!!eventIds && eventIds.length > 0 && newQuery.mustQuery?.termsQuery)
//     newQuery.mustQuery.termsQuery.event_id = eventIds;
//   return searchQuery(newQuery);
// };
