const convertFileToBase64 = (file: File) => {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = ev => {
      if (ev.target && ev.target.result) {
        resolve(ev.target.result.toString());
      } else {
        reject('read file failed');
      }
    };
  });
};

const convertBase64ToFile = (base64: string, filename: string): File => {
  const arr = base64.split(',');
  const mime = arr
    .at(0)
    ?.match(/:(.*?);/)
    ?.at(1);
  let extension = '';
  const match = base64.match(/^data:(image\/[a-zA-Z]+);base64,/);
  if (match && match[1]) {
    const mimeType = match[1];
    extension = mimeType.split('/')[1];
  }

  const bstr = atob(arr[1]);
  let n = bstr.length;
  const u8arr = new Uint8Array(n);
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }

  return new File([u8arr], `${filename}.${extension}`, { type: mime });
};

const utils = { convertFileToBase64, convertBase64ToFile };
export default utils;
