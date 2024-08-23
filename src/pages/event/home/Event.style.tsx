import { Stack as MuiStack, Divider as MuiDivider, styled } from '@mui/material';
import giftIconSrc from 'assets/images/list/giveaway.png';
import handIconSrc from 'assets/images/list/raised_hand.png';
import writeIconSrc from 'assets/images/list/write_idea.png';

export const Container = styled('div')`
  padding: 20px 20px 0px 20px;
`;
export const Stack = styled(MuiStack)`
  & > *:not(hr) {
    margin: 0 20px;
  }
`;
export const Divider = styled(MuiDivider)`
  margin: 20px 0;
`;
export const List = styled('div')`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;
export const GiftIcon = styled(() => (
  <img src={giftIconSrc} height={'50px'} alt="경품별 이벤트 아이콘" />
))({});
export const HandIcon = styled(() => (
  <img src={handIconSrc} style={{ height: '50px' }} alt="참여별 이벤트 아이콘" />
))({});
export const WriteIcon = styled(() => (
  <img src={writeIconSrc} style={{ height: '50px' }} alt="이벤트 글쓰기 아이콘" />
))({});
