import { Search } from 'types';

const escapeSpecialChar = (input: string) => {
  const specialChars = /[+\-=&|><!(){}[\]^"~*?:/]/g;
  return input.replace(specialChars, '\\$&');
};

const nameSortScript = (key: 'event_nm' | 'keyword_nm', order: 'asc' | 'desc') => {
  return {
    _script: {
      type: 'string',
      script: {
        lang: 'painless',
        source: `
          def name = doc['${key}.keyword'].value;
          if (name == null || name.isEmpty()) {
            return "~"; // null 또는 빈 값은 가장 뒤로
          }

          char firstChar = name.charAt(0);
          int priority;

          if (Character.isDigit(firstChar)) {
            priority = 0; // 숫자
          } else if (Character.isLowerCase(firstChar)) {
            priority = 1; // 영어 소문자
          } else if (Character.isUpperCase(firstChar)) {
            priority = 2; // 영어 대문자
          } else if (firstChar >= 0xAC00 && firstChar <= 0xD7A3) { // 한글 유니코드 범위
            priority = 3; // 한글
          } else {
            priority = 4; // 그 외 (특수문자 등)
          }

          return String.valueOf(priority) + "_" + name.toLowerCase();
        `,
      },
      order: `${order}`,
    },
  };
};

const existsSortScript = (key: 'thumbnail_img_url', order: 'asc' | 'desc') => {
  return {
    _script: {
      type: 'string',
      script: {
        source: `params._source['${key}'] != null && params._source['${key}'] != '' ? '0' : '1'`,
      },
      order: `${order}`,
    },
  };
};

// 쿼리폼 생성
const searchQuery = ({
  size,
  start,
  resultColumn,
  timestamp,
  sortQuery,
  mustQuery,
  shouldQuery,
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
            should: [],
          },
        },
        functions: [],
      },
    },
  };

  const boolQuery = newQuery.query.function_score.query.bool;

  if (!!sortQuery) {
    (Object.keys(sortQuery) as (keyof Search.SortQueryOptions)[]).forEach(key => {
      if (key === 'event_nm' || key === 'keyword_nm') {
        newQuery.sort.push(nameSortScript(key, 'asc'));
      } else if (key === 'thumbnail_img_url') {
        newQuery.sort.push(existsSortScript(key, 'asc'));
      } else {
        newQuery.sort.push({ [key]: sortQuery[key] });
      }
    });
  }

  if (!!mustQuery) {
    if (!!mustQuery.rangeQuery)
      (Object.keys(mustQuery.rangeQuery) as (keyof Search.RangeQueryOptions)[]).forEach(key =>
        boolQuery.must.push({ range: { [key]: mustQuery.rangeQuery?.[key] } }),
      );
    if (!!mustQuery.matchQuery)
      (Object.keys(mustQuery.matchQuery) as (keyof Search.MatchQueryOptions)[]).forEach(key =>
        boolQuery.must.push({ match: { [key]: mustQuery.matchQuery?.[key] } }),
      );
    if (!!mustQuery.termsQuery)
      (Object.keys(mustQuery.termsQuery) as (keyof Search.TermsQueryOptions)[]).forEach(key =>
        boolQuery.must.push({ terms: { [key]: mustQuery.termsQuery?.[key] } }),
      );
  }

  if (!!shouldQuery) {
    if (!!shouldQuery.multiQuery) {
      const searchWords = shouldQuery.multiQuery.query.split(' ');
      const newQuery = searchWords.map(el => `*${escapeSpecialChar(el)}*`).join(' OR ');
      boolQuery.should.push({
        multi_match: {
          query: newQuery,
          fields: shouldQuery.multiQuery.fields,
        },
      });
    }
    if (!!shouldQuery.stringQuery) {
      const searchWords = shouldQuery.stringQuery.query.split(' ');
      const newQuery = searchWords.map(el => `*${escapeSpecialChar(el)}*`).join(' OR ');
      boolQuery.should.push({
        query_string: {
          query: newQuery,
          fields: shouldQuery.stringQuery.fields,
        },
      });
    }
    boolQuery.minimum_should_match = 1;
  }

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
    const today = new Date().setHours(0, 0, 0, 0) / 1000;
    const newQuery: Search.SearchQueryOptions = {
      size: size,
      start: start,
      resultColumn: resultColumn,
      timestamp: timestamp,
      sortQuery: {
        event_end_dt: 'asc',
        event_nm: 'asc',
      },
      mustQuery: {
        rangeQuery: { event_start_dt: { lte: today }, event_end_dt: { gte: today } },
        matchQuery: { delete_yn: 'N', block_yn: 'N', verify_yn: 'Y' },
      },
      shouldQuery: {
        multiQuery: { query: searchWord.trim(), fields: ['event_nm.search', 'keyword_nms.search'] },
        stringQuery: {
          query: searchWord.trim(),
          fields: ['event_nm.keyword_lowercase', 'keyword_nms.keyword_lowercase'],
        },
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
        keyword_nm: 'asc',
      },
      mustQuery: {
        matchQuery: { delete_yn: 'N' },
      },
      shouldQuery: {
        multiQuery: { query: searchWord.trim(), fields: ['keyword_nm.search'] },
        stringQuery: { query: searchWord.trim(), fields: ['keyword_nm.keyword_lowercase'] },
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
  randomSeed,
}: Search.EventRequest) => {
  const today = new Date();
  const startRange = new Date(today).setHours(0, 0, 0, 0) / 1000;
  const endRange = new Date(today.setDate(today.getDate() + 3)).setHours(0, 0, 0, 0) / 1000;
  const newQuery: Search.SearchQueryOptions = {
    size: size,
    start: start,
    resultColumn: resultColumn,
    timestamp: timestamp,
    ...(randomSeed ? { randomSeed } : { sortQuery: { event_end_dt: 'asc', event_nm: 'asc' } }),
    mustQuery: {
      rangeQuery: {
        event_start_dt: { lte: startRange },
        event_end_dt: { gte: startRange, lt: endRange },
      },
      matchQuery: { delete_yn: 'N', block_yn: 'N', verify_yn: 'Y' },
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
      thumbnail_img_url: 'asc',
      event_cnt: 'desc',
      keyword_nm: 'asc',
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
  const today = new Date().setHours(0, 0, 0, 0) / 1000;
  const newQuery: Search.SearchQueryOptions = {
    size: size,
    start: start,
    resultColumn: resultColumn,
    timestamp: timestamp,
    sortQuery: {
      event_end_dt: 'asc',
      event_nm: 'asc',
    },
    mustQuery: {
      rangeQuery: { event_start_dt: { lte: today }, event_end_dt: { gte: today } },
      matchQuery: { delete_yn: 'N', block_yn: 'N', verify_yn: 'Y' },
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
  const today = new Date().setHours(0, 0, 0, 0) / 1000;
  const newQuery: Search.SearchQueryOptions = {
    size: size,
    start: start,
    resultColumn: resultColumn,
    timestamp: timestamp,
    mustQuery: {
      rangeQuery: { event_start_dt: { lte: today }, event_end_dt: { gte: today } },
      matchQuery: { delete_yn: 'N', block_yn: 'N', verify_yn: 'Y' },
    },
    randomSeed: randomSeed,
    filterEventIds: eventIds,
  };

  return searchQuery(newQuery);
};
