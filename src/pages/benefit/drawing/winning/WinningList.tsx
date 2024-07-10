import mmsNoticeImage from 'assets/images/pages/mms_notice.png';
import { Box, Container, styled, List, ListItem } from '@mui/material';
import { eventUColor } from 'constants/colors';
import { useRoute } from '../../../../hooks';

const WinningHistoryContainer = styled(Container)`
  position: absolute;
`;

const MmsNoticeImg = styled('img')`
  width: 58px;
  height: 58px;
`;

const Header = styled(Box)`
  position: fixed;
  top: 0;
  width: 100%;
  height: 88px;
  background: ${eventUColor.brand5};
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
  font-weight: 400;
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
  const navigate = useRoute();

  const handleClickItem = () => {
    navigate({
      pathname: 'luckyPrizeWinningDetail',
      option: {
        pathParams: { winningId: 1 },
      },
    });
  };

  return (
    <WinningHistoryContainer>
      <Header>
        <HeaderText>
          당첨된 경품은
          <br />
          문자(MMS)를 통해 순차 발송돼요
        </HeaderText>
        <MmsNoticeImg src={mmsNoticeImage} />
      </Header>
      <ProductList>
        <ProductListItem onClick={handleClickItem}>
          <ProductImage src="https://www.giftsmartcon.com/shop/data/sum/withme_113.jpg" />
          <ProductWrapper>
            <WinningDtm>당첨일자 2024/03/20</WinningDtm>
            <ProductNm>꼬깔콘 고소한맛</ProductNm>
          </ProductWrapper>
        </ProductListItem>
        <ProductListItem>
          <ProductImage src="https://www.giftsmartcon.com/shop/data/sum/withme_113.jpg" />
          <ProductWrapper>
            <WinningDtm>당첨일자 2024/03/20</WinningDtm>
            <ProductNm>꼬깔콘 고소한맛</ProductNm>
          </ProductWrapper>
        </ProductListItem>
        <ProductListItem>
          <ProductImage src="https://www.giftsmartcon.com/shop/data/sum/withme_113.jpg" />
          <ProductWrapper>
            <WinningDtm>당첨일자 2024/03/20</WinningDtm>
            <ProductNm>꼬깔콘 고소한맛</ProductNm>
          </ProductWrapper>
        </ProductListItem>
        <ProductListItem>
          <ProductImage src="https://www.giftsmartcon.com/shop/data/sum/withme_113.jpg" />
          <ProductWrapper>
            <WinningDtm>당첨일자 2024/03/20</WinningDtm>
            <ProductNm>꼬깔콘 고소한맛</ProductNm>
          </ProductWrapper>
        </ProductListItem>
        <ProductListItem>
          <ProductImage src="https://www.giftsmartcon.com/shop/data/sum/withme_113.jpg" />
          <ProductWrapper>
            <WinningDtm>당첨일자 2024/03/20</WinningDtm>
            <ProductNm>꼬깔콘 고소한맛</ProductNm>
          </ProductWrapper>
        </ProductListItem>
        <ProductListItem>
          <ProductImage src="https://www.giftsmartcon.com/shop/data/sum/withme_113.jpg" />
          <ProductWrapper>
            <WinningDtm>당첨일자 2024/03/20</WinningDtm>
            <ProductNm>꼬깔콘 고소한맛</ProductNm>
          </ProductWrapper>
        </ProductListItem>
        <ProductListItem>
          <ProductImage src="https://www.giftsmartcon.com/shop/data/sum/withme_113.jpg" />
          <ProductWrapper>
            <WinningDtm>당첨일자 2024/03/20</WinningDtm>
            <ProductNm>꼬깔콘 고소한맛</ProductNm>
          </ProductWrapper>
        </ProductListItem>
        <ProductListItem>
          <ProductImage src="https://www.giftsmartcon.com/shop/data/sum/withme_113.jpg" />
          <ProductWrapper>
            <WinningDtm>당첨일자 2024/03/20</WinningDtm>
            <ProductNm>꼬깔콘 고소한맛</ProductNm>
          </ProductWrapper>
        </ProductListItem>
        <ProductListItem>
          <ProductImage src="https://www.giftsmartcon.com/shop/data/sum/withme_113.jpg" />
          <ProductWrapper>
            <WinningDtm>당첨일자 2024/03/20</WinningDtm>
            <ProductNm>꼬깔콘 고소한맛</ProductNm>
          </ProductWrapper>
        </ProductListItem>
      </ProductList>
      <Footer>최대 50개까지만 조회 가능해요</Footer>
    </WinningHistoryContainer>
  );
};

export default WinningList;
