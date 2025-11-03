namespace Member {
  export interface InviteCodeResponse {
    inviteCd: string;
    inviteCnt: number;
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

  export interface ReportSelections {
    selectionId: number;
    selectionDesc: string;
    inputYn: string;
  }

  export interface Report {
    reportMemberId: number;
    selectionId: number;
    inputContent: string;
  }

  export interface PassCertRequest {
    openUrl: string;
    uuid: string;
  }

  export interface Token {
    accessToken: string;
    refreshToken: string;
  }

  export interface DiResponse {
    memberDi: string;
  }

  export interface MemberPush {
    notificationTypeCd: string;
    settingYn: 'Y' | 'N';
  }
}
export default Member;
