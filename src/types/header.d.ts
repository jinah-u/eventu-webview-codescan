declare module Header {
  type BtnType =
    | 'notification'
    | 'back'
    | 'search'
    | 'setting'
    | 'home'
    | 'btn'
    | 'temp-save'
    | 'winning-history'
    | 'more';
  interface Btn {
    type: BtnType;
    path?: string;
    title?: string;
  }
  interface State {
    isHeader: boolean;
    title?: string;
    leftBtn?: Btn;
    rightBtn?: Btn;
  }
  interface Action {
    setHeader: (header: State) => void;
    clearHeader: () => void;
  }
}
