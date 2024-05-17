import Api from './api';
import { SearchKeywordResponse, SearchOptions, SearchQuery } from 'Search';
import { autoSearchQuery, defaultSearchQuery } from '../utils/elasticsearchQuerys';
import qs from 'qs';

class SearchService {
  api: Api;

  constructor() {
    // this.api = new Api(`${process.env.REACT_APP_REST_API_URL}/v1/search`);
    this.api = new Api(`http://localhost:8080/v1/search`);
  }

  getSearchResults = async ({
    index,
    queryType,
    size,
    resultColumn,
    start,
    searchWord,
  }: SearchOptions) => {
    const path = `/${index}`;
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
}

export { SearchService };
