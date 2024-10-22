function trimSpaces(str: string) {
  return str.replaceAll(' ', '');
}

function trimSpecialChars(str: string) {
  return str.replaceAll(/[^ㆍᆞᆢa-z0-9ㄱ-ㅎㅏ-ㅣ가-힣]/gi, '');
}

function encode(obj: object) {
  return encodeURIComponent(JSON.stringify(obj));
}

function decode<T>(str: string): T | null {
  try {
    const obj = JSON.parse(decodeURIComponent(str));
    return obj as T;
  } catch (_) {
    return null;
  }
}

const utils = { trimSpaces, trimSpecialChars, encode, decode };
export default utils;
