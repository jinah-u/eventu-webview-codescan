declare module 'Search' {
  import dayjs from 'dayjs';
  type SearchIndexType = 'keyword' | 'event';
  type MultiMatchType = 'phrase' | 'bool_prefix' | 'cross_fields' | 'phrase_prefix';
  type SearchQueryType =
    | 'word'
    | 'endlineEvent'
    | 'brandPrize'
    | 'kindsOfEvent'
    | 'feedEvent'
    | 'byEventIds';

  interface Keyword {
    keyword: string;
  }

  interface SearchCommonOptions {
    size?: number;
    start?: number;
    resultColumn: string[];
    timestamp?: number;
  }

  interface WordSearchRequest extends SearchCommonOptions {
    searchWord: string;
    index: SearchIndexType;
  }

  interface BrandPrizeRequest extends SearchCommonOptions {
    applyTypeId?: number;
    categoryId?: number;
  }

  interface EventRequest extends SearchCommonOptions {
    applyTypeId?: number;
    keywordId?: number;
    keywordIds?: number[];
  }

  interface FeedRequest extends SearchCommonOptions {
    randomSeed: number;
    eventIds?: number[];
  }

  interface SearchByEventIdRequest extends SearchCommonOptions {
    eventIds: number[];
  }

  interface SearchQuery {
    size: number;
    query: any;
    _source: object;
    from: number;
    min_score: number;
    sort: Array<object>;
  }

  interface SearchQueryOptions extends SearchCommonOptions {
    sortQuery?: SortQueryOptions;
    mustQuery?: MustQueryOptions;
    shouldQuery?: ShouldQueryOptions;
    randomSeed?: number;
    filterEventIds?: number[];
  }

  interface SearchOptions extends SearchCommonOptions {
    index: SearchIndexType;
    queryType: SearchQueryType;
    searchWord?: string;
    applyTypeId?: number;
    categoryId?: number;
    keywordId?: number;
    keywordIds?: number[];
    eventIds?: number[];
    randomSeed?: number;
  }

  interface SortQueryOptions {
    _score?: 'asc' | 'desc';
    event_end_dt?: 'asc' | 'desc';
    event_cnt?: 'asc' | 'desc';
    'event_nm.event'?: 'asc' | 'desc';
    'keyword_nm.keyword'?: 'asc' | 'desc';
  }

  interface MustQueryOptions {
    rangeQuery?: RangeQueryOptions;
    matchQuery?: MatchQueryOptions;
    termsQuery?: TermsQueryOptions;
  }

  interface RangeQueryOptions {
    event_end_dt?: {
      gt?: number;
      gte?: number;
      lt?: number;
      lte?: number;
    };
    register_dtm?: { lte?: number };
  }

  interface MatchQueryOptions {
    delete_yn?: 'Y' | 'N';
    block_yn?: 'Y' | 'N';
    apply_type_id?: number;
    apply_type_ids?: number;
    keyword_ids?: number;
    category_id?: number;
  }

  interface TermsQueryOptions {
    event_id?: number[];
    keyword_ids?: number[];
  }

  interface ShouldQueryOptions {
    query: string;
    fields: ('keyword_nm' | 'keyword_nms' | 'event_nm')[];
  }

  interface SearchKeywordResponse {
    category_id?: number;
    category_nm?: string;
    keyword_id: number;
    keyword_nm: string;
    thumbnail_img_url?: string;
    event_cnt?: number;
    apply_type_ids: string; // "[],[],[]"
    delete_yn?: string;
    register_dtm?: number; //unixtime
  }

  interface SearchEventResponse {
    event_id: number;
    event_nm: string;
    apply_type_id?: number;
    apply_type_nm?: string;
    apply_platform_id?: number;
    apply_platform_nm?: string;
    event_start_dt?: number; //unixtime
    event_end_dt?: number; //unixtime
    keyword_ids?: string; // "[],[],[]"
    keyword_nms?: string; // "[],[],[]"
    thumbnail_img_url?: string;
    register_member_id?: number;
    block_yn?: string;
    delete_yn?: string;
    register_dtm?: number; //unixtime
  }

  interface IsShowProps {
    isShow: boolean;
  }

  interface RecommendKeyword {
    recommendKeywordId: number;
    keywordNm: string;
    displayOrder: number;
    displayDate: dayjs | number;
    registerDtm: dayjs | number;
    updateDtm: dayjs | number | undefined;
  }

  interface PopularKeyword {
    popularKeywordId: number;
    keywordId: number;
    keywordNm: string;
    keywordCategoryId: number;
    thumbnailImgUrl: string;
    displayOrder: number;
    displayDate: dayjs | number;
    registerDtm: dayjs | number;
    updateDtm: dayjs | number | undefined;
  }

  interface EventApplyType {
    eventApplyTypeId: number;
    eventApplyTypeNm: string;
    displayOrder: number;
    displayYn: 'Y' | 'N';
    eventCnt?: number;
  }

  interface TabInfoItem {
    text: string;
    value: number;
    count?: number;
  }
}
