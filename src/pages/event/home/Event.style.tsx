import { Stack as MuiStack, Divider as MuiDivider, styled } from '@mui/material';
import giftIconSrc from 'assets/images/list/giveaway.png';
import handIconSrc from 'assets/images/list/raised_hand.png';
import writeIconSrc from 'assets/images/list/write_idea.png';
import eventuBoxIconSrc from 'assets/icons/ico_eventu_box.png';
import { ReactComponent as FireSvg } from 'assets/icons/ico_fire_hd.svg';

export const PageWrapper = styled('div')`
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
`;

export const Container = styled('div')`
  padding: 12px 20px 120px;
  //height: calc(100vh - 180px);
  // min-height: 100dvh;
  flex: 1;
  background-color: #fafafa;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;
export const Stack = styled(MuiStack)`
  & > *:not(hr) {
    margin: 0 20px;
  }
`;
export const EventHeader = styled('div')`
  width: 100%;
  padding: 15px 20px;
  display: flex;
  align-items: center;
  gap: 10px;
`;
export const Divider = styled(MuiDivider)`
  margin: 0;
  height: 8px;
  background-color: ${({ theme }) => theme.palette.black6.main};
  border: 0;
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

export const EventWriteContainer = styled('div')`
  max-width: 430px;
  position: fixed;
  bottom: 0;
  width: 100%;
  background-color: white;
  padding: 19px 20px;
  border-radius: 20px 20px 0 0;
  height: 70px;
  background: #00c0b5;
  background: linear-gradient(
    90deg,
    rgba(0, 192, 181, 1) 0%,
    rgba(87, 199, 133, 1) 0%,
    rgba(121, 16, 225, 1) 100%
  );
  display: flex;
  align-items: center;
  text-align: center;
  justify-content: space-between;
`;

export const IconWithText = styled('div')`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
`;

export const GiftIcon = styled(() => <img src={giftIconSrc} alt="경품별 이벤트 아이콘" />)({});
export const HandIcon = styled(() => <img src={handIconSrc} alt="유형별 이벤트 아이콘" />)({});
export const WriteIcon = styled(() => (
  <img src={writeIconSrc} style={{ width: 30, height: 30 }} alt="이벤트 등록 아이콘" />
))({});
export const FireIcon = styled(FireSvg)({
  width: 32,
  height: 32,
  bottom: -2,
});

export const EventBoxIcon = styled(() => (
  <img src={eventuBoxIconSrc} alt="이벤트U 모아보기 아이콘" />
))({});

export const EventContainer = styled('div')`
    position: relative;
    padding: 20px;
    border-radius: 16px;
    background-color: ${({ theme }) => theme.palette.white.main};
    box-shadow: 0 0 4px 0 rgba(0, 0, 0, 0.1);
,`;
