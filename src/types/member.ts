export interface InviteCodeResponse {
  inviteCd: string;
}

export interface InviteCodeRequest {
  inviteCd: string;
}

export interface MyProfile {
  memberNm: string;
  phoneNum: string;
  marketingYn: string;
  certYn: string;
  requiredTermsYn: string;
  nickname: string;
  keywordInterestYn: string;
  profileImgUrl: string;
  snsTypeCd: string;
  email: string;
}

export interface ModifyProfile {
  profileFileId?: number;
  nickname?: string;
  defaultImgYn?: string;
}

export interface MemberProfile {
  nickname: string;
  profileImgUrl: string;
}
