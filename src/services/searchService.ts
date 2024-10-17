import Api from './api';
import { Search, Keyword } from 'types';
import {
  wordSearchQuery,
  endlineEventQuery,
  brandPrizeQuery,
  // byEventIdsQuery,
  kindsOfEventQuery,
  feedQuery,
} from '../utils/elasticsearchQuerys';

class SearchService {
  api: Api;

  constructor() {
    this.api = new Api(`${process.env.REACT_APP_REST_API_URL}/v1/search`);
    // this.api = new Api('http://localhost:8080/v1/search');
  }

  setSearchQuery = (queryType: Search.SearchQueryType, queryOptions: any) => {
    let searchQuery;
    if (queryType === 'word')
      searchQuery = wordSearchQuery(queryOptions as Search.WordSearchRequest);
    else if (queryType === 'endlineEvent')
      searchQuery = endlineEventQuery(queryOptions as Search.EventRequest);
    else if (queryType === 'brandPrize')
      searchQuery = brandPrizeQuery(queryOptions as Search.BrandPrizeRequest);
    else if (queryType === 'kindsOfEvent')
      searchQuery = kindsOfEventQuery(queryOptions as Search.EventRequest);
    else if (queryType === 'feedEvent') searchQuery = feedQuery(queryOptions as Search.FeedRequest);
    // else if (queryType === 'byEventIds')
    //   searchQuery = byEventIdsQuery(queryOptions as SearchByEventIdRequest);
    return searchQuery;
  };

  getSearchResults = async ({
    index,
    queryType,
    size,
    start,
    resultColumn,
    timestamp,
    searchWord,
    applyTypeId,
    categoryId,
    keywordId,
    keywordIds,
    eventIds,
    randomSeed,
    isDedupe,
  }: Search.SearchOptions) => {
    const path = `/${index}/search`;

    const queryOptions = {
      size: size,
      start: start,
      resultColumn: resultColumn,
      timestamp: timestamp,
      searchWord: searchWord,
      applyTypeId: applyTypeId,
      categoryId: categoryId,
      keywordId: keywordId,
      keywordIds: keywordIds,
      eventIds: eventIds,
      index: index,
      randomSeed: randomSeed,
      isDedupe: isDedupe,
    };

    return await this.api.post<any, any>(path, this.setSearchQuery(queryType, queryOptions), {
      'Content-Type': 'application/json',
    });
  };

  getInfinitySearchResults = async ({
    index,
    queryType,
    size,
    start,
    resultColumn,
    timestamp,
    searchWord,
    applyTypeId,
    categoryId,
    keywordId,
    keywordIds,
    eventIds,
    randomSeed,
    isDedupe,
  }: Search.SearchOptions) => {
    const path = `/${index}/search`;

    const queryOptions = {
      size: size,
      start: start,
      resultColumn: resultColumn,
      timestamp: timestamp,
      searchWord: searchWord,
      applyTypeId: applyTypeId,
      categoryId: categoryId,
      keywordId: keywordId,
      keywordIds: keywordIds,
      eventIds: eventIds,
      index: index,
      randomSeed: randomSeed,
      isDedupe: isDedupe,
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

  //keyword로 위치 이동
  getRecommendKeywords = async (displayDate: string) => {
    const path = `/keyword/recommend/${displayDate}`;
    const response = await this.api.get<Search.RecommendKeyword[]>(path);
    if (response.code === '000000') {
      return response.result;
    } else {
      throw new Error(response.messages.join(', '));
    }
  };

  getPopularKeywords = async (displayDate: string) => {
    const path = `/keyword/popular/${displayDate}`;
    const response = await this.api.get<Search.PopularKeyword[]>(path);
    if (response.code === '000000') {
      return response.result;
    } else {
      throw new Error(response.messages.join(', '));
    }
  };

  getKeywordById = async (keywordId: number) => {
    const path = `/keyword/${keywordId}`;
    const response = await this.api.get<Keyword.Keyword[]>(path);
    if (response.code === '000000') {
      return response.result?.[0] as Keyword.Keyword;
    } else {
      throw new Error(response.messages.join(', '));
    }
  };
}

export { SearchService };
