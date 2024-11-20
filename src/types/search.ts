import { Dayjs } from 'dayjs';

namespace Search {
  export type SearchIndexType = 'keyword' | 'event';
  export type MultiMatchType = 'phrase' | 'bool_prefix' | 'cross_fields' | 'phrase_prefix';
  export type SearchQueryType =
    | 'word'
    | 'endlineEvent'
    | 'brandPrize'
    | 'kindsOfEvent'
    | 'feedEvent'
    | 'byEventIds';

  export interface Keyword {
    keyword: string;
  }

  export interface SearchCommonOptions {
    size?: number;
    start?: number;
    resultColumn: string[];
    timestamp?: number;
  }

  export interface WordSearchRequest extends SearchCommonOptions {
    searchWord: string;
    index: SearchIndexType;
    isDedupe?: boolean;
  }

  export interface BrandPrizeRequest extends SearchCommonOptions {
    applyTypeId?: number;
    categoryId?: number;
  }

  export interface EventRequest extends SearchCommonOptions {
    applyTypeId?: number;
    keywordId?: number;
    keywordIds?: number[];
  }

  export interface FeedRequest extends SearchCommonOptions {
    randomSeed: number;
    eventIds?: number[];
  }

  export interface SearchByEventIdRequest extends SearchCommonOptions {
    eventIds: number[];
  }

  export interface SearchQuery {
    size: number;
    query: any;
    _source: object;
    from: number;
    min_score: number;
    sort: Array<object>;
    collapse?: object;
  }

  export interface SearchQueryOptions extends SearchCommonOptions {
    sortQuery?: SortQueryOptions;
    mustQuery?: MustQueryOptions;
    multiQuery?: MultiQueryOptions;
    shouldQuery?: ShouldQueryOptions;
    randomSeed?: number;
    filterEventIds?: number[];
    dedupeColumn?: string;
  }

  export interface SearchOptions extends SearchCommonOptions {
    index: SearchIndexType;
    queryType: SearchQueryType;
    searchWord?: string;
    applyTypeId?: number;
    categoryId?: number;
    keywordId?: number;
    keywordIds?: number[];
    eventIds?: number[];
    randomSeed?: number;
    isDedupe?: boolean;
  }

  export interface SortQueryOptions {
    _score?: 'asc' | 'desc';
    event_end_dt?: 'asc' | 'desc';
    event_cnt?: 'asc' | 'desc';
    'event_nm.keyword'?: 'asc' | 'desc';
    'event_nm.keyword_lowercase'?: 'asc' | 'desc';
    'keyword_nm.keyword'?: 'asc' | 'desc';
    'keyword_nm.keyword_lowercase'?: 'asc' | 'desc';
  }

  export interface MustQueryOptions {
    rangeQuery?: RangeQueryOptions;
    matchQuery?: MatchQueryOptions;
    termsQuery?: TermsQueryOptions;
    // multiQuery?: MultiQueryOptions;
  }

  export interface ShouldQueryOptions {
    multiQuery?: MultiQueryOptions;
    stringQuery?: StringQueryOptions;
  }

  export interface RangeQueryOptions {
    event_start_dt?: {
      gt?: number;
      gte?: number;
      lt?: number;
      lte?: number;
    };
    event_end_dt?: {
      gt?: number;
      gte?: number;
      lt?: number;
      lte?: number;
    };
    register_dtm?: { lte?: number };
  }

  export interface MatchQueryOptions {
    delete_yn?: 'Y' | 'N';
    block_yn?: 'Y' | 'N';
    block_delete_yn?: 'Y' | 'N';
    apply_type_id?: number;
    apply_type_ids?: number;
    keyword_ids?: number;
    category_id?: number;
  }

  export interface TermsQueryOptions {
    event_id?: number[];
    keyword_ids?: number[];
  }

  export interface MultiQueryOptions {
    query: string;
    fields: ('keyword_nm.search' | 'keyword_nms.search' | 'event_nm.search')[];
  }

  export interface StringQueryOptions {
    query: string;
    fields: (
      | 'keyword_nm.keyword_lowercase'
      | 'keyword_nms.keyword_lowercase'
      | 'event_nm.keyword_lowercase'
    )[];
  }

  export interface SearchKeywordResponse {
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

  export interface SearchEventResponse {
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
    total_apply_member_cnt?: number;
    block_yn?: string;
    delete_yn?: string;
    register_dtm?: number; //unixtime
  }

  export interface IsShowProps {
    isShow: boolean;
  }

  export interface RecommendKeyword {
    recommendKeywordId: number;
    keywordNm: string;
    displayOrder: number;
    displayDate: Dayjs | number;
    registerDtm: Dayjs | number;
    updateDtm: Dayjs | number | undefined;
  }

  export interface PopularKeyword {
    popularKeywordId: number;
    keywordId: number;
    keywordNm: string;
    keywordCategoryId: number;
    thumbnailImgUrl: string;
    displayOrder: number;
    displayDate: Dayjs | number;
    registerDtm: Dayjs | number;
    updateDtm: Dayjs | number | undefined;
  }

  export interface TabInfoItem {
    text: string;
    value: number;
    count?: number;
  }
}
export default Search;
