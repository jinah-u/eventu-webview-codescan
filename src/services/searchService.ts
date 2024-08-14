import Api from './api';
import {
  BrandPrizeRequest,
  EventApplyType,
  PopularKeyword,
  RecommendKeyword,
  SearchOptions,
  SearchQueryType,
  WordSearchRequest,
  SearchByEventIdRequest,
  EventRequest,
  FeedRequest,
} from 'Search';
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
    this.api = new Api(`${process.env.REACT_APP_REST_API_URL}/v1`);
    // this.api = new Api('http://localhost:8080/v1');
  }

  setSearchQuery = (queryType: SearchQueryType, queryOptions: any) => {
    let searchQuery;
    if (queryType === 'word') searchQuery = wordSearchQuery(queryOptions as WordSearchRequest);
    else if (queryType === 'endlineEvent')
      searchQuery = endlineEventQuery(queryOptions as EventRequest);
    else if (queryType === 'brandPrize')
      searchQuery = brandPrizeQuery(queryOptions as BrandPrizeRequest);
    else if (queryType === 'kindsOfEvent')
      searchQuery = kindsOfEventQuery(queryOptions as EventRequest);
    else if (queryType === 'feedEvent') searchQuery = feedQuery(queryOptions as FeedRequest);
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
    keywordId,
    eventIds,
    randomSeed,
  }: SearchOptions) => {
    const path = `/${index}/search`;

    const queryOptions = {
      size: size,
      start: start,
      resultColumn: resultColumn,
      timestamp: timestamp,
      searchWord: searchWord,
      applyTypeId: applyTypeId,
      keywordId: keywordId,
      eventIds: eventIds,
      index: index,
      randomSeed: randomSeed,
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
    keywordId,
    eventIds,
    randomSeed,
  }: SearchOptions) => {
    const path = `/${index}/search`;

    const queryOptions = {
      size: size,
      start: start,
      resultColumn: resultColumn,
      timestamp: timestamp,
      searchWord: searchWord,
      applyTypeId: applyTypeId,
      keywordId: keywordId,
      eventIds: eventIds,
      index: index,
      randomSeed: randomSeed,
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

  //이후 전역으로 바꾸고 삭제 가능성 있음
  getEventApplyTypes = async (keywordId?: number) => {
    const path = `/eventApplyType`;
    const response = await this.api.get<EventApplyType[]>(path);
    if (response.code === '000000') {
      return response.result;
    } else {
      throw new Error(response.messages.join(', '));
    }
  };

  //keyword로 위치 이동
  getRecommendKeywords = async () => {
    const path = `/keyword/recommend`;
    const response = await this.api.get<RecommendKeyword[]>(path);
    if (response.code === '000000') {
      return response.result;
    } else {
      throw new Error(response.messages.join(', '));
    }
  };

  getPopularKeywords = async () => {
    const path = `/keyword/popular`;
    const response = await this.api.get<PopularKeyword[]>(path);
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
