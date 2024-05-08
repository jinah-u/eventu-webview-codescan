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

const utils = { convertFileToBase64 };
export default utils;
