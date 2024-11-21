import { Stack as MuiStack, Divider as MuiDivider, styled } from '@mui/material';
import giftIconSrc from 'assets/images/list/giveaway.png';
import handIconSrc from 'assets/images/list/raised_hand.png';
import writeIconSrc from 'assets/images/list/write_idea.png';

export const Container = styled('div')`
  padding: 20px;
  height: 100%;
  min-height: 100dvh;
  background-color: #fafafa;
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
  gap: 20px;
`;
export const MenuList = styled('div')`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding: 20px;
  border-radius: 16px;
  background-color: ${({ theme }) => theme.palette.white.main};
  box-shadow: 0 0 4px 0 rgba(0, 0, 0, 0.1);
`;
export const GiftIcon = styled(() => <img src={giftIconSrc} alt="경품별 이벤트 아이콘" />)({});
export const HandIcon = styled(() => <img src={handIconSrc} alt="참여별 이벤트 아이콘" />)({});
export const WriteIcon = styled(() => <img src={writeIconSrc} alt="이벤트 글쓰기 아이콘" />)({});
