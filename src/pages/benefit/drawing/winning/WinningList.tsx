import mmsNoticeImage from 'assets/images/pages/mms_notice.png';
import { Box, Container, styled, List, ListItem } from '@mui/material';
import { eventUColor } from 'constants/colors';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import {
  useConfirmDrawingWining,
  useGetDrawingWiningList,
} from '../../../../queries/useDrawingQuery';
import dayjs from 'dayjs';
import { useEffect } from 'react';
import NotificationSkeleton from '../../../../components/skeletons/NotificationSkeleton';
import WinningEmptyState from './WinningEmptyState';

const WinningHistoryContainer = styled(Container)`
  position: absolute;
`;

const MmsNoticeImg = styled('img')`
  width: 100%;
  height: 88px;
  position: absolute;
  z-index: -1;
  right: 9px;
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

const Footer = styled(Box)`
  color: ${eventUColor.black50};
  font-family: 'Noto Sans KR';
  text-align: center;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: 24px;
  background-color: ${eventUColor.white};
  position: fixed;
  bottom: 0;
  padding: 20px;
  width: 100%;
`;

const ProductImage = styled('img')`
  width: 72px;
  height: 72px;
  overflow: hidden;
  border-radius: 20px;
  box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.1);
`;

const WinningDtm = styled('span')`
  color: ${eventUColor.black50};
  font-family: 'Noto Sans KR';
  font-size: 12px;
  font-style: normal;
  font-weight: 700;
  line-height: 18px;
`;

const ProductNm = styled('span')`
  overflow: hidden;
  color: ${eventUColor.black90};
  font-family: 'Noto Sans KR';
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 14px;
  font-style: normal;
  font-weight: 700;
  line-height: 24px;
`;

const ProductWrapper = styled(Box)`
  display: flex;
  flex-direction: column;
`;

const ProductList = styled(List)`
  padding-top: 88px;
  padding-bottom: 80px;
`;

const ProductListItem = styled(ListItem)`
  gap: 20px;
  align-items: flex-start;
`;

const WinningList = () => {
  const navigate = useCustomNavigate();
  const { data, isLoading } = useGetDrawingWiningList();
  const confirmWining = useConfirmDrawingWining();

  const handleClickItem = (winingId: number) => {
    navigate(`/benefit/drawing/winning/${winingId}`);
  };

  useEffect(() => {
    confirmWining.mutate();
  }, []);

  const renderContent = () => {
    if (isLoading) {
      return <NotificationSkeleton />;
    }

    if (!data?.result.list || data.result.list.length === 0) {
      return <WinningEmptyState />;
    }

    return (
      <ProductList>
        {data.result.list.map(item => (
          <ProductListItem key={item.winingId} onClick={() => handleClickItem(item.winingId)}>
            <ProductImage src={item.productImgUrl} />
            <ProductWrapper>
              <WinningDtm>당첨일자 {dayjs.unix(item.registerDtm).format('YYYY/MM/DD')}</WinningDtm>
              <ProductNm>{item.drawingNm}</ProductNm>
            </ProductWrapper>
          </ProductListItem>
        ))}
      </ProductList>
    );
  };

  return (
    <WinningHistoryContainer>
      <Header>
        <HeaderText>
          당첨된 경품은
          <br />
          문자(MMS)를 통해 순차 발송돼요
        </HeaderText>
      </Header>
      {renderContent()}
      <Footer>최대 50개까지만 조회 가능해요</Footer>
    </WinningHistoryContainer>
  );
};

export default WinningList;
