namespace ImageFile {
  export interface Request {
    height: number;
    width: number;
    savePath: string;
    file: File;
    isDaily: boolean;
  }

  export interface Response {
    fileId: number;
    extension: string;
    fileName: string;
    originalFileNm: string;
    filePath: string;
    uri: string;
    fileSize: number;
  }
}
export default ImageFile;
