import { create } from 'zustand';
import { Member } from '../types';

interface MemberAction {
  setMyProfile: (data: Member.MyProfile) => void;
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
  setMyProfile: (data: Member.MyProfile) => set({ ...data }),
}));

export default memberStore;
