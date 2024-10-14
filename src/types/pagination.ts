namespace Pagination {
  export interface Page<T> {
    list: T[];
    pagination: Pagination;
  }

  export interface Pagination {
    page: number;
    perPage: number;
    totalPage: number;
    offset: number;
    total: number;
    sortField: string;
    sortType: string;
  }
}
export default Pagination;
