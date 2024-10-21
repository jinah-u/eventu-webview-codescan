namespace BanWord {
  export type TypeId = 1 | 2;
  export type ValidationRequest = {
    banWordTypeId: TypeId;
    content: string;
  };
  export type ValidationResponse = {
    banWordId: number;
    banWordTypeId: TypeId;
    word: string;
    registerMemberId: number;
    registerDtm: number;
  };
}

export default BanWord;
