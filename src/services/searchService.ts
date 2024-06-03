import Api from './api';
import { RecommendKeyword, SearchOptions } from 'Search';
import { autoSearchQuery, defaultSearchQuery } from '../utils/elasticsearchQuerys';

class SearchService {
  api: Api;

  constructor() {
    // this.api = new Api(`${process.env.REACT_APP_REST_API_URL}/v1`);
    this.api = new Api(`http://localhost:8080/v1`);
  }

  getSearchResults = async ({
    index,
    queryType,
    size,
    resultColumn,
    start,
    searchWord,
  }: SearchOptions) => {
    const path = `/${index}/search`;
    const searchQuery =
      queryType === 'default'
        ? defaultSearchQuery({
            size: size,
            resultColumn: resultColumn,
            start: start,
            searchWord: searchWord,
          })
        : autoSearchQuery({ size: size, resultColumn: resultColumn, searchWord: searchWord });

    return await this.api.post<any, any>(path, searchQuery, {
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
  }: SearchOptions) => {
    const path = `/${index}/search`;
    const searchQuery =
      queryType === 'default'
        ? defaultSearchQuery({
            size: size,
            resultColumn: resultColumn,
            start: start,
            searchWord: searchWord,
          })
        : autoSearchQuery({ size: size, resultColumn: resultColumn, searchWord: searchWord });

    const response = await this.api.post<any, any>(path, searchQuery, {
      'Content-Type': 'application/json',
    });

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
}

export { SearchService };
