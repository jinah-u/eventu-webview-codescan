declare module 'Search' {
  type SearchIndexType = 'keywords' | 'events';
  type SearchQueryType = 'default' | 'auto';

  interface Keyword {
    keyword: string;
  }

  interface SearchQuery {
    aggs: object;
    size: number;
    query?: object;
    _source: object;
    from: number;
    sort: Array<object>;
  }

  interface SearchQueryOptions {
    size?: number;
    resultColumn: Array<string>;
    start?: number;
    searchWord?: string;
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
  }

  interface ResultData {
    text: string;
    value: number;
    data?: Array<SearchKeywordResponse>;
  }

  interface IsShowProps {
    isShow: boolean;
  }
}
