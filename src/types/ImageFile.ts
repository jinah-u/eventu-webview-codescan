export interface ImageFileRequest {
  height: number;
  width: number;
  savePath: string;
  file: File;
  isDaily: boolean;
}

export interface ImageFileResponse {
  fileId: number;
  extension: string;
  fileName: string;
  originalFileNm: string;
  filePath: string;
  uri: string;
  fileSize: number;
}
