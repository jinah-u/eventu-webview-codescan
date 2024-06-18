import Api from './api';
import {
  EventApplyType,
  RecommendKeyword,
  SearchOptions,
  SearchQueryOptions,
  SearchQueryType,
} from 'Search';
import {
  defaultListQuery,
  autoKeywordQuery,
  endlineEventQuery,
  brandPrizeQuery,
  brandPrizeEventQuery,
} from '../utils/elasticsearchQuerys';

class SearchService {
  api: Api;

  constructor() {
    // this.api = new Api(`${process.env.REACT_APP_REST_API_URL}/v1`);
    this.api = new Api(`http://localhost:8080/v1`);
  }

  setSearchQuery = (queryType: SearchQueryType, queryOptions: SearchQueryOptions) => {
    let searchQuery;
    if (queryType === 'default') searchQuery = defaultListQuery(queryOptions);
    else if (queryType === 'auto') searchQuery = autoKeywordQuery(queryOptions);
    else if (queryType === 'endlineEvent') searchQuery = endlineEventQuery(queryOptions);
    else if (queryType === 'brandPrize') searchQuery = brandPrizeQuery(queryOptions);
    else if (queryType === 'brandPrizeEvent') searchQuery = brandPrizeEventQuery(queryOptions);
    return searchQuery;
  };

  getSearchResults = async ({
    index,
    queryType,
    size,
    resultColumn,
    start,
    searchWord,
    applyTypeId,
  }: SearchOptions) => {
    const path = `/${index}/search`;

    const queryOptions: SearchQueryOptions = {
      size: size,
      resultColumn: resultColumn,
      start: start,
      searchWord: searchWord,
      applyTypeId: applyTypeId,
    };

    return await this.api.post<any, any>(path, this.setSearchQuery(queryType, queryOptions), {
      'Content-Type': 'application/json',
    });
  };

  getInfinitySearchResults = async ({
    index,
    queryType,
    size,
    resultColumn,
    start,
    searchWord,
    applyTypeId,
    keywordId,
  }: SearchOptions) => {
    const path = `/${index}/search`;

    const queryOptions: SearchQueryOptions = {
      size: size,
      resultColumn: resultColumn,
      start: start,
      searchWord: searchWord,
      applyTypeId: applyTypeId,
      keywordId: keywordId,
    };

    const response = await this.api.post<any, any>(
      path,
      this.setSearchQuery(queryType, queryOptions),
      {
        'Content-Type': 'application/json',
      },
    );

    if (response.code === '000000') {
      return response.result.hits;
    } else {
      throw new Error(response.messages.join(', '));
    }
  };

  getRecommendKeywords = async () => {
    const path = `/keyword/recommend`;
    const response = await this.api.get<Array<RecommendKeyword>>(path);
    if (response.code === '000000') {
      return response.result;
    } else {
      throw new Error(response.messages.join(', '));
    }
  };

  getEventApplyTypes = async (keywordId?: number) => {
    const path = !!keywordId && keywordId > 0 ? `/eventApplyType/${keywordId}` : `/eventApplyType`;
    const response = await this.api.get<Array<EventApplyType>>(path);
    if (response.code === '000000') {
      return response.result;
    } else {
      throw new Error(response.messages.join(', '));
    }
  };

  getEndlineEventApplyTypes = async () => {
    const path = `/eventApplyType/endline`;
    const response = await this.api.get<Array<EventApplyType>>(path);
    if (response.code === '000000') {
      return response.result;
    } else {
      throw new Error(response.messages.join(', '));
    }
  };
}

export { SearchService };
