declare module 'Search' {
  import dayjs from 'dayjs';
  type SearchIndexType = 'keyword' | 'event';
  type SearchQueryType = 'default' | 'auto' | 'endlineEvent' | 'brandPrize' | 'brandPrizeEvent';

  interface Keyword {
    keyword: string;
  }

  interface SearchQuery {
    aggs: object;
    size: number;
    query?: any;
    _source: object;
    from: number;
    sort: Array<object>;
  }

  interface SearchQueryOptions {
    size?: number;
    resultColumn: Array<string>;
    start?: number;
    searchWord?: string;
    applyTypeId?: number;
    keywordId?: number;
  }

  interface SearchOptions extends SearchQueryOptions {
    index: SearchIndexType;
    queryType: SearchQueryType;
  }

  interface SearchKeywordResponse {
    category_id?: number;
    category_nm?: string;
    keyword_id: number;
    keyword_nm: string;
    thumbnail_img_url?: string;
    event_cnt?: number;
  }

  interface SearchEventResponse {
    event_id: number;
    event_nm: string;
    apply_type_id?: number;
    apply_type_nm?: string;
    apply_platform_id?: number;
    apply_platform_nm?: string;
    event_start_dt?: number;
    event_end_dt?: number;
    keyword_id?: number;
    keyword_nm?: string;
    thumbnail_img_url?: string;
    total_apply_member_cnt?: number;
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
