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

const toDataURL = (url: string) => {
  return fetch(url)
    .then(response => {
      return response.blob();
    })
    .then(blob => {
      return URL.createObjectURL(blob);
    });
};

const downloadFile = async (url: string, fileName?: string) => {
  const a = document.createElement('a');
  a.href = await toDataURL(url);
  a.download = fileName ?? 'download';

  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
};

const toDataUrl2 = (url: string, callback: (result: any) => void) => {
  var xhr = new XMLHttpRequest();
  xhr.onload = function () {
    var reader = new FileReader();
    reader.onloadend = function () {
      callback(reader.result);
    };
    reader.readAsDataURL(xhr.response);
  };
  xhr.open('GET', url);
  xhr.responseType = 'blob';
  xhr.send();
};

const utils = { convertFileToBase64, convertBase64ToFile, toDataURL, toDataUrl2, downloadFile };
export default utils;
