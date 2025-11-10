import { create } from 'zustand';
import { Member } from '../types';

interface MemberAction {
  setMyProfile: (data: Partial<Member.MyProfile>) => void;
}

const memberStore = create<Member.MyProfile & MemberAction>(set => ({
  memberNm: '',
  phoneNum: '',
  marketingYn: '',
  certYn: '',
  requiredTermsYn: '',
  nickname: '',
  keywordInterestYn: '',
  profileImgUrl: '',
  snsTypeCd: '',
  email: '',
  marketingSettingYn: '',
  setMyProfile: (data: Partial<Member.MyProfile>) => set(state => ({ ...state, ...data })),
}));

export default memberStore;
