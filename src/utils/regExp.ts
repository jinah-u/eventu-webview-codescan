interface RegExps {
  [index: string]: RegExp;
  email: RegExp;
  http: RegExp;
}
const regExps: RegExps = {
  email: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/,
  http: /^http(s)?:\/\/[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/,
};
export default regExps;
