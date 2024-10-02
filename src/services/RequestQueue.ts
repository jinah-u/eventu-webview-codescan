export interface TokenType {
  accessToken: string;
  refreshToken?: string;
}

export type RequestsItem = {
  resolve: (token?: TokenType) => void;
  reject: (reason?: unknown) => void;
};
export default class RequestQueue {
  private arr: RequestsItem[];

  constructor() {
    this.arr = [];
  }

  enqueue(item: RequestsItem) {
    this.arr.push(item);
  }

  clear() {
    this.arr = [];
  }

  resolveQueue(token: TokenType): void {
    this.arr.forEach(p => {
      p.resolve(token);
    });
  }

  rejectQueue(token: TokenType): void {
    this.arr.forEach(p => {
      p.resolve(token);
    });
  }
}
