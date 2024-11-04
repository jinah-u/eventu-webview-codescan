import { Divider, styled } from '@mui/material';
import pointHistoryEmptyImage from '../../../../assets/images/pages/mypage/img_point_empty.png';
import { eventUColor } from '../../../../constants/colors';
import * as S from '../PointHistory.style';

const EmptyPanel = styled('div')`
  width: 100%;
  height: 100%;
  min-height: calc(100vh - 286px);
  display: flex;
  flex-flow: column;
  align-items: center;
  justify-content: center;
  position: relative;
  padding: 0 20px;
`;

const EmptyPanelBox = styled('div')`
  display: flex;
  flex-flow: column;
  align-items: center;
  gap: 12px;
  width: 100%;
  max-width: 360px;
`;
const EmptyImageBox = styled('div')`
  width: 70px;
  height: 70px;
  padding: 8px;
  background: url(${pointHistoryEmptyImage}) no-repeat center;
  background-size: contain;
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

const PointHistoryEmptyState = () => {
  return (
    <S.PointHistoryListContainer>
      <S.ListTitle>포인트 내역</S.ListTitle>
      <Divider style={{ margin: 0 }} />
      <EmptyPanel>
        <EmptyPanelBox>
          <EmptyImageBox />
          <EmptySubText>포인트 내역이 없어요.</EmptySubText>
        </EmptyPanelBox>
      </EmptyPanel>
    </S.PointHistoryListContainer>
  );
};
export default PointHistoryEmptyState;
