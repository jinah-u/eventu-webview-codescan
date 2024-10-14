import Api from './api';
import { ImageFile } from 'types';

class FileService extends Api {
  constructor() {
    super(`${process.env.REACT_APP_REST_API_URL}`);
    this.instance.interceptors.request.use(config => {
      const accessToken = localStorage.getItem('accessToken');
      config.headers.set('Authorization', `Bearer ${accessToken}`);

      if (process.env.REACT_APP_REST_ENV === 'DEV') {
        config.headers.set('Authorization', 'KJOR756465');
      }

      return config;
    });

    this.instance.interceptors.response.use(
      response => {
        return response;
      },
      error => {
        return Promise.resolve(error.response);
      },
    );
  }

  uploadImage = async (request: ImageFile.Request) => {
    const formData = new FormData();
    if (request.file) formData.append('file', request.file);
    if (request.height) formData.append('height', String(request.height));
    if (request.width) formData.append('width', String(request.width));
    if (request.savePath) formData.append('savePath', request.savePath);

    return this.post<ImageFile.Response, FormData>(`/files/image`, formData, {
      'Content-Type': 'multipart/form-data',
    });
  };
}

export default FileService;
