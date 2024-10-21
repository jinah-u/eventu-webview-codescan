namespace Header {
  export type BtnType =
    | 'notification'
    | 'back'
    | 'search'
    | 'setting'
    | 'home'
    | 'btn'
    | 'temp-save'
    | 'winning-history'
    | 'more';
  export interface Btn {
    type: BtnType;
    path?: string;
    title?: string;
  }
  export interface State {
    isHeader: boolean;
    title?: string;
    leftBtn?: Btn;
    rightBtn?: Btn;
  }
  export interface Action {
    setHeader: (header: State) => void;
    clearHeader: () => void;
  }
}
export default Header;
