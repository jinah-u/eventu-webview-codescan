import mmsNoticeImage from 'assets/images/pages/mms_notice.png';
import { Box, Container, styled } from '@mui/material';
import { eventUColor } from 'constants/colors';
import winningEmptyImage from 'assets/images/pages/benefit/img_empty_prize.png';

const WinningHistoryContainer = styled(Container)`
  position: absolute;
`;

const Header = styled(Box)`
  position: fixed;
  top: 0;
  width: 100%;
  height: 88px;
  background: ${eventUColor.brand5} url(${mmsNoticeImage}) no-repeat center;
  background-size: contain;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  z-index: 10;
`;

const HeaderText = styled('div')`
  color: ${eventUColor.brand50};
  font-family: 'Noto Sans KR';
  font-size: 14px;
  font-style: normal;
  font-weight: 700;
  line-height: 24px;
`;
const EmptyPanel = styled('div')`
  width: 100%;
  height: 100%;
  min-height: 100vh;
  display: flex;
  flex-flow: column;
  align-items: center;
  justify-content: center;
  position: relative;
  padding: 88px 20px 80px;
`;

const EmptyPanelBox = styled('div')`
  display: flex;
  flex-flow: column;
  gap: 12px;
  align-items: center;
  width: 100%;
  max-width: 360px;
`;
const EmptyImageBox = styled('div')`
  width: 70px;
  height: 70px;
  padding: 8px;
  background: url(${winningEmptyImage}) no-repeat center;
  background-size: contain;
`;
const EmptyMainText = styled('p')`
  color: ${eventUColor.black90};
  font-family: 'Noto Sans KR';
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: 24px;
  margin: 0;
`;
const EmptySubText = styled('p')`
  color: ${eventUColor.black50};
  font-family: 'Noto Sans KR';
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 24px;
  margin: 0;
`;

const WinningEmptyState = () => {
  return (
    <WinningHistoryContainer>
      <Header>
        <HeaderText>
          당첨된 경품은
          <br />
          문자(MMS)를 통해 순차 발송돼요
        </HeaderText>
      </Header>
      <EmptyPanel>
        <EmptyPanelBox>
          <EmptyImageBox />
          <EmptyMainText>당첨된 행운경품이 없어요.</EmptyMainText>
          <EmptySubText>많이 응모할수록 당첨기회 UP!</EmptySubText>
        </EmptyPanelBox>
      </EmptyPanel>
    </WinningHistoryContainer>
  );
};

export default WinningEmptyState;
