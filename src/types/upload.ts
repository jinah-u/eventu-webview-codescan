namespace UploadImage {
  export type Param = {
    file: File;
    savePath: string;
    width?: number;
    height?: number;
    isDaily?: boolean;
  };

  export type Response = {
    fileId: number;
    extension: string;
    fileName: string;
    originalFileNm: string;
    filePath: string;
    uri: string;
    fileSize: string;
  };
}
export default UploadImage;
