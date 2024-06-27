import {
  ApplyEventRequest,
  BrandPrizeRequest,
  MatchQueryOptions,
  MultiMatchType,
  SearchByEventIdRequest,
  SearchQuery,
  SearchQueryOptions,
  SortQueryOptions,
  TermQueryOptions,
  TermsQueryOptions,
  WordSearchRequest,
} from 'Search';

// 쿼리폼 생성
const searchQuery = ({
  size,
  start,
  resultColumn,
  sortQuery,
  mustQuery,
  shouldQuery,
}: SearchQueryOptions) => {
  const newQuery: SearchQuery = {
    size: size || 20,
    _source: {
      includes: [...resultColumn],
    },
    from: start || 0,
    min_score: !!sortQuery?._score ? 0.1 : 0,
    sort: [],
    query: {
      bool: {
        must: [],
        should: [],
      },
    },
  };

  if (!!sortQuery) {
    (Object.keys(sortQuery) as (keyof SortQueryOptions)[]).forEach(key =>
      newQuery.sort.push({ [key]: sortQuery[key] }),
    );
  }

  if (!!mustQuery) {
    if (!!mustQuery.rangeQuery) newQuery.query.bool.must.push({ range: mustQuery.rangeQuery });
    if (!!mustQuery.matchQuery)
      (Object.keys(mustQuery.matchQuery) as (keyof MatchQueryOptions)[]).forEach(key =>
        newQuery.query.bool.must.push({ match: { [key]: mustQuery.matchQuery?.[key] } }),
      );
    if (!!mustQuery.termQuery)
      (Object.keys(mustQuery.termQuery) as (keyof TermQueryOptions)[]).forEach(key =>
        newQuery.query.bool.must.push({ term: { [key]: mustQuery.termQuery?.[key] } }),
      );
    if (!!mustQuery.termsQuery)
      (Object.keys(mustQuery.termsQuery) as (keyof TermsQueryOptions)[]).forEach(key =>
        newQuery.query.bool.must.push({ terms: { [key]: mustQuery.termsQuery?.[key] } }),
      );
  }

  if (!!shouldQuery) {
    const multiMatch = (type: MultiMatchType) => {
      const newMultiMatch = { query: shouldQuery.query, type: type, fields: shouldQuery.fields };
      if (type === 'bool_prefix') return newMultiMatch;
      else if (type === 'phrase') return { ...newMultiMatch, analyzer: 'synonym_analyzer' };
      else return { ...newMultiMatch, analyzer: 'synonym_analyzer', operator: 'or' };
    };
    newQuery.query.bool.should.push({ multi_match: multiMatch('bool_prefix') });
    newQuery.query.bool.should.push({ multi_match: multiMatch('phrase') });
    newQuery.query.bool.should.push({ multi_match: multiMatch('cross_fields') });
    newQuery.query.bool.should.push({ multi_match: multiMatch('phrase_prefix') });
  }

  return newQuery;
};

// 검색
export const wordSearchQuery = ({
  size,
  resultColumn,
  start,
  searchWord,
  index,
}: WordSearchRequest) => {
  if (index === 'event') {
    const today = new Date();
    const startRange = new Date(today).setHours(0, 0, 0, 0) / 1000;
    const newQuery: SearchQueryOptions = {
      size: size,
      start: start,
      resultColumn: resultColumn,
      sortQuery: { _score: 'desc', event_end_dt: 'asc', 'event_nm.event': 'asc' },
      mustQuery: {
        rangeQuery: { event_end_dt: { gte: startRange } },
        matchQuery: { delete_yn: 'N', block_yn: 'N' },
      },
      shouldQuery: {
        query: searchWord,
        fields: ['event_nm', 'keyword_nm'],
      },
    };
    return searchQuery(newQuery);
  } else {
    const newQuery: SearchQueryOptions = {
      size: size,
      start: start,
      resultColumn: resultColumn,
      sortQuery: { _score: 'desc', event_cnt: 'desc', 'keyword_nm.keyword': 'asc' },
      mustQuery: {
        matchQuery: { delete_yn: 'N' },
      },
      shouldQuery: {
        query: searchWord,
        fields: ['keyword_nm'],
      },
    };
    return searchQuery(newQuery);
  }
};

// 마감임박 이벤트
export const endlineEventQuery = ({
  size,
  resultColumn,
  start,
  applyTypeId,
}: ApplyEventRequest) => {
  const today = new Date();
  const startRange = new Date(today).setHours(0, 0, 0, 0) / 1000;
  const endRange = new Date(today.setDate(today.getDate() + 3)).setHours(0, 0, 0, 0) / 1000;
  const newQuery: SearchQueryOptions = {
    size: size,
    start: start,
    resultColumn: resultColumn,
    sortQuery: { event_end_dt: 'asc' },
    mustQuery: {
      rangeQuery: { event_end_dt: { gte: startRange, lt: endRange } },
      matchQuery: { delete_yn: 'N', block_yn: 'N' },
    },
  };
  if (!!applyTypeId && applyTypeId > 0 && newQuery.mustQuery?.matchQuery)
    newQuery.mustQuery.matchQuery.apply_type_id = applyTypeId;
  return searchQuery(newQuery);
};

// 경품별 이벤트 - 브랜드/경품
export const brandPrizeQuery = ({ size, resultColumn, start, applyTypeId }: BrandPrizeRequest) => {
  const newQuery: SearchQueryOptions = {
    size: size,
    start: start,
    resultColumn: resultColumn,
    sortQuery: { event_cnt: 'desc', 'keyword_nm.keyword': 'asc' },
    mustQuery: {
      matchQuery: { delete_yn: 'N' },
    },
  };
  if (!!applyTypeId && applyTypeId > 0 && newQuery.mustQuery?.matchQuery)
    newQuery.mustQuery.matchQuery.apply_type_ids = applyTypeId;
  return searchQuery(newQuery);
};

// 경품별 이벤트
export const applyTypeEventQuery = ({
  size,
  resultColumn,
  start,
  applyTypeId,
  keywordId,
}: ApplyEventRequest) => {
  const today = new Date();
  const startRange = new Date(today).setHours(0, 0, 0, 0) / 1000;
  const newQuery: SearchQueryOptions = {
    size: size,
    start: start,
    resultColumn: resultColumn,
    sortQuery: { event_end_dt: 'asc', 'event_nm.event': 'asc' },
    mustQuery: {
      rangeQuery: { event_end_dt: { gte: startRange } },
      matchQuery: { delete_yn: 'N', block_yn: 'N' },
    },
  };
  if (!!applyTypeId && applyTypeId > 0 && newQuery.mustQuery?.matchQuery)
    newQuery.mustQuery.matchQuery.apply_type_id = applyTypeId;
  if (!!keywordId && keywordId > 0 && newQuery.mustQuery?.termQuery)
    newQuery.mustQuery.termQuery.keyword_id = keywordId;
  return searchQuery(newQuery);
};

export const byEventIdsQuery = ({ resultColumn, eventIds }: SearchByEventIdRequest) => {
  const newQuery: SearchQueryOptions = {
    size: eventIds ? eventIds.length : 20,
    start: 0,
    resultColumn: resultColumn,
    mustQuery: {
      termsQuery: {},
    },
  };
  if (!!eventIds && eventIds.length > 0 && newQuery.mustQuery?.termsQuery)
    newQuery.mustQuery.termsQuery.event_id = eventIds;
  return searchQuery(newQuery);
};
