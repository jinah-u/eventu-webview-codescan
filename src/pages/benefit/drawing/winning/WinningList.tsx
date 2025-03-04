import mmsNoticeImage from 'assets/images/pages/mms_notice.png';
import { Box, Container, styled, List, ListItem } from '@mui/material';
import { eventUColor } from 'constants/colors';
import {
  useConfirmDrawingWining,
  useGetDrawingWiningList,
} from '../../../../queries/useDrawingQuery';
import dayjs from 'dayjs';
import { useEffect } from 'react';
import NotificationSkeleton from '../../../../components/skeletons/NotificationSkeleton';
import WinningEmptyState from './WinningEmptyState';
import { PostMessageService } from 'services';
import { usePostMessage } from 'hooks';
import useWindowOpenNavigate from '../../../../hooks/useWindowOpenNavigate.hook';
import { snackbarStore } from '../../../../stores';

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

const ProductImage = styled('img')`
  width: 72px;
  height: 72px;
  overflow: hidden;
  border-radius: 20px;
  box-shadow: 0 0 4px 0 rgba(0, 0, 0, 0.1);
  flex-shrink: 0;
`;

const WinningDtm = styled('span')`
  color: ${eventUColor.black50};
  font-family: 'Noto Sans KR';
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  line-height: 18px;
`;

const ProductNm = styled('div')`
  overflow: hidden;
  color: ${eventUColor.black90};
  font-family: 'Noto Sans KR';
  font-size: 14px;
  font-style: normal;
  font-weight: 700;
  line-height: 24px;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  height: 50px;
  white-space: normal;
`;

const ProductWrapper = styled(Box)`
  display: flex;
  flex-direction: column;
  gap: 2px;
  overflow: hidden;
`;

const ProductList = styled(List)`
  padding-top: 88px;
  padding-bottom: 60px;
  display: flex;
  flex-flow: column;
`;

const ProductListItem = styled(ListItem)`
  padding: 20px;
  display: flex;
  flex-flow: row nowrap;
  align-items: center;
  justify-content: flex-start;
  gap: 20px;
`;

const NewLabel = styled('span')`
  :after {
    content: 'NEW';
    padding-left: 4px;
    color: ${eventUColor.blue50};
    font-family: 'Noto Sans KR';
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
    line-height: 18px;
  }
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

const WinningList = () => {
  const msgService = new PostMessageService();
  const { logAnalyticsEvent } = usePostMessage(msgService);

  const { data, isLoading } = useGetDrawingWiningList();
  const confirmWining = useConfirmDrawingWining();
  const { openNavigate } = useWindowOpenNavigate();

  const { openToSnackbar } = snackbarStore();

  const handleClickItem = (issueId: number, winingId: number) => {
    if (issueId === 0) {
      openToSnackbar('행운경품이 발송 준비 중이에요!');
      return;
    }
    openNavigate(`/benefit/drawing/winning/${winingId}`);
  };

  useEffect(() => {
    //firebase analytics 행운경품 당첨 이력 페이지 도달시
    logAnalyticsEvent({ eventName: 'luckydraw_view_winhistory' });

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
      <>
        <ProductList>
          {data.result.list.map(item => (
            <ProductListItem
              key={item.winingId}
              onClick={() => handleClickItem(item.issueId, item.winingId)}>
              <ProductImage src={item.productImgUrl} />
              <ProductWrapper>
                <WinningDtm>
                  당첨일자 {dayjs.unix(item.registerDtm).format('YYYY/MM/DD')}
                  {!item.confirmDtm && <NewLabel />}
                </WinningDtm>
                <ProductNm>{item.drawingNm}</ProductNm>
              </ProductWrapper>
            </ProductListItem>
          ))}
        </ProductList>
        <Footer>최대 50개까지만 조회 가능해요</Footer>
      </>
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
    </WinningHistoryContainer>
  );
};

export default WinningList;
