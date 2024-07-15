import axios, { AxiosInstance, AxiosResponse } from 'axios';

type RequestQueryParams = {
  [key: string]: any;
};
type HttpHeaders = {
  [key: string]: string;
};
export interface EventURestResponse<T> {
  code: string;
  messages: string[];
  result: T;
}
type ServerResponse<Response, Request> = AxiosResponse<EventURestResponse<Response>, Request>;

export const ERROR_CODE = {
  INVALID_ACCESS_TOKEN: '900201',
  INVALID_REFRESH_TOKEN: '900202',
  INVALID_TOKEN: '100001',
} as const;

export interface Page<T> {
  list: T[];
  pagination: {
    page: number;
    perPage: number;
    totalPage: number;
    offset: number;
    total: number;
  };
}

class Api {
  instance: AxiosInstance;
  constructor(baseUrl: string) {
    this.instance = axios.create({
      baseURL: baseUrl,
      withCredentials: true,
    });
  }

  async get<Response>(
    url: string,
    params?: RequestQueryParams,
  ): Promise<EventURestResponse<Response>> {
    const response = await this.instance.get<Response, ServerResponse<Response, unknown>>(url, {
      params,
    });
    return response.data;
  }
  async post<Response, Request>(
    url: string,
    data?: Request,
    header?: HttpHeaders,
  ): Promise<EventURestResponse<Response>> {
    const response = await this.instance.post<Response, ServerResponse<Response, Request>, Request>(
      url,
      data,
      { headers: header },
    );
    return response.data;
  }
  async put<Response, Request>(url: string, data?: Request): Promise<EventURestResponse<Response>> {
    const response = await this.instance.put<Response, ServerResponse<Response, Request>, Request>(
      url,
      data,
    );
    return response.data;
  }
  async delete<Response>(
    url: string,
    params?: RequestQueryParams,
  ): Promise<EventURestResponse<Response>> {
    const response = await this.instance.delete<Response, ServerResponse<Response, unknown>>(url, {
      params,
    });
    return response.data;
  }
}
export default Api;
