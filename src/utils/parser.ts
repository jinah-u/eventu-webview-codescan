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

function toLimitedString(n: number, limit: number, postfix: string = '', attachComma?: boolean) {
  if (n > limit) {
    return (attachComma ? limit.toLocaleString() : limit) + postfix;
  }

  return attachComma ? n.toLocaleString() : limit.toString();
}

function toLimitedLengthString(str: string, limit: number, postfix = '...') {
  if (str.length > limit) {
    return str.substring(0, limit) + postfix;
  }
  return str;
}

const utils = {
  trimSpaces,
  trimSpecialChars,
  encode,
  decode,
  toKiloString,
  toLimitedString,
  toLimitedLengthString,
};
export default utils;
