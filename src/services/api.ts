import axios, { AxiosInstance, AxiosResponse } from 'axios';

type ServerResponse<Response, Request> = AxiosResponse<Response, Request>;
class Api {
  instance: AxiosInstance;
  constructor(baseUrl: string) {
    this.instance = axios.create({ baseURL: baseUrl });
  }

  async get<Response>(url: string): Promise<Response> {
    const response = await this.instance.get<Response, ServerResponse<Response, unknown>>(url);
    return response.data;
  }
  async post<Response, Request>(url: string, data: Request): Promise<Response> {
    const response = await this.instance.post<Response, ServerResponse<Response, Request>, Request>(
      url,
      data,
    );
    return response.data;
  }
  async put<Response, Request>(url: string, data: Request): Promise<Response> {
    const response = await this.instance.put<Response, ServerResponse<Response, Request>, Request>(
      url,
      data,
    );
    return response.data;
  }
  async delete<Response>(url: string): Promise<Response> {
    const response = await this.instance.delete<Response, ServerResponse<Response, unknown>>(url);
    return response.data;
  }
}
export default Api;
