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

function toKiloString(n: number) {
  if (n < 1000) {
    return n.toString();
  }

  return (Math.floor(n / 100) / 10).toLocaleString() + 'k';
}

function toLimitedString(n: number, limit: number, postfix: string = '') {
  if (n > limit) {
    return limit.toLocaleString() + postfix;
  }

  return n.toLocaleString();
}

function toLimitedLengthString(str: string, limit: number, postfix = '...') {
  if (str.length > limit) {
    return str.substring(0, limit) + postfix;
  }
  return str;
}

function addHyphen(str: string | null | undefined) {
  if (!str) {
    return '';
  }
  const regex = /^(\d{0,3})(\S{0,4})(\d{0,4})$/;
  return str.replace(regex, (_, $1, $2, $3) => [$1, $2, $3].join('-'));
}

const utils = {
  trimSpaces,
  trimSpecialChars,
  encode,
  decode,
  toKiloString,
  toLimitedString,
  toLimitedLengthString,
  addHyphen,
};
export default utils;
