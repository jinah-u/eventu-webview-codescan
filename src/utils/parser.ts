/**
 * string을 utf-8로, utf-8을 base64로 인코딩합니다.
 */
const utfBase64Serialize = (rawString: string): string => {
  return btoa(encodeURIComponent(rawString));
};

/**
 * base64, utf-8로 인코딩된 string을 복원합니다.
 */
const utfBase64Deserialize = (utf8base64encoded: string): string => {
  return decodeURIComponent(window.atob(utf8base64encoded));
};

const trimSpaces = (str: string) => str.replaceAll(' ', '');

const trimSpecialChars = (str: string) => str.replaceAll(/[^ㆍᆞᆢa-z0-9ㄱ-ㅎㅏ-ㅣ가-힣]/gi, '');

const utils = { utfBase64Serialize, utfBase64Deserialize, trimSpaces, trimSpecialChars };
export default utils;
