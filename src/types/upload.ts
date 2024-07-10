export type UploadImageParam = {
  file: File;
  savePath: string;
  width?: number;
  height?: number;
  isDaily?: boolean;
};

export type UploadImageResponse = {
  fileId: number;
  extension: string;
  fileName: string;
  originalFileNm: string;
  filePath: string;
  uri: string;
  fileSize: string;
};
