import { styled } from '@mui/material';
import magazineEmptyImage from '../../../assets/images/pages/benefit/img_empty_magazine.png';
import { eventUColor } from '../../../constants/colors';

const EmptyPanel = styled('div')`
  width: 100%;
  height: 100%;
  min-height: calc(100vh - 339px);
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
  background: url(${magazineEmptyImage}) no-repeat center;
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

const MagazineEmptyState = () => {
  return (
    <>
      <EmptyPanel>
        <EmptyPanelBox>
          <EmptyImageBox />
          <EmptyMainText>아직 스토리가 없어요</EmptyMainText>
          <EmptySubText>매거진 내 새로운 이야기를 기대해 주세요!</EmptySubText>
        </EmptyPanelBox>
      </EmptyPanel>
    </>
  );
};
export default MagazineEmptyState;
