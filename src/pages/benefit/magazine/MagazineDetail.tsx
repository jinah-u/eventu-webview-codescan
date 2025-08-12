import { Stack, styled } from '@mui/material';
import { BrandPrizeList, EventUBtn } from 'components';
import { CustomGap } from '../friendInvit/friendInvite.style';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { useParams, useSearchParams } from 'react-router-dom';
import useMagazineQuery from 'queries/useMagazineQuery';
import { useEffect } from 'react';
import { eventStore, snackbarStore } from 'stores';
import { PostMessageService } from 'services';
import { useModal, usePostMessage } from 'hooks';

const MagazineMainImg = styled('img')({
  marginBottom: '32px',
});
const ListContainer = styled('div')({
  padding: '0 20px',
});
const MagazineDetail = () => {
  const msgService = new PostMessageService();
  const { logAnalyticsEvent } = usePostMessage(msgService);

  const navigate = useCustomNavigate();
  const { openToSnackbar } = snackbarStore();
  const { openExpiredContent } = useModal(msgService);
  const { keywordCategories } = eventStore();

  const [searchParams] = useSearchParams();
  const params = useParams();
  const magazineId = Number(params.magazineId);
  const isStack = !!Number(searchParams.get('isStack')) || false;

  const magazine = useMagazineQuery.useGetMagazineById(magazineId);

  const goBrandPrizeDetail = (keywordId: number, keywordCategoryId: number, keywordNm: string) => {
    //firebase analytics 메거진 콘텐츠 하단 경품 클릭 시
    logAnalyticsEvent({
      eventName: 'magazine_click_gift',
      params: keywordCategoryId === 2 ? { brand: keywordNm } : { gift: keywordNm },
    });
    navigate(`/event/brand-prize/${keywordId}`);
  };

  useEffect(() => {
    //firebase analytics 매거진 콘텐츠 상세페이지 도달 시
    magazine?.data &&
      logAnalyticsEvent({
        eventName: 'magazine_click_content',
        params: { content: magazine?.data?.magazineNm },
      });

    if (magazine.isSuccess && magazine.data.getPoint > 0) {
      openToSnackbar(`매거진 확인 완료! ${magazine.data.getPoint}P 적립되었어요`);
    }
    if (magazine.isError) {
      const cause = magazine.error.cause as any;
      if (cause && cause.code === '400002') {
        openExpiredContent().then(() => navigate(-1));
      }
    }
  }, [magazine.isSuccess, magazine.isError, magazine.error]);

  if (!magazine.data) return <></>;
  return (
    <Stack>
      <MagazineMainImg src={magazine.data.imageUrl} />
      <ListContainer>
        <BrandPrizeList
          listType="magazine"
          items={[
            {
              id: magazine.data.keywordId1,
              title: magazine.data.keywordNm1,
              image:
                magazine.data.keywordImgUrl1 ||
                keywordCategories.find(
                  category => category.keywordCategoryId === magazine.data.keywordCategoryId1,
                )?.categoryImageUrl ||
                '',
              onClick: () =>
                goBrandPrizeDetail(
                  magazine.data.keywordId1,
                  magazine.data.keywordCategoryId1,
                  magazine.data.keywordNm1,
                ),
            },
            {
              id: magazine.data.keywordId2,
              title: magazine.data.keywordNm2,
              image:
                magazine.data.keywordImgUrl2 ||
                keywordCategories.find(
                  category => category.keywordCategoryId === magazine.data.keywordCategoryId2,
                )?.categoryImageUrl ||
                '',
              onClick: () =>
                goBrandPrizeDetail(
                  magazine.data.keywordId2,
                  magazine.data.keywordCategoryId2,
                  magazine.data.keywordNm2,
                ),
            },
            {
              id: magazine.data.keywordId3,
              title: magazine.data.keywordNm3,
              image:
                magazine.data.keywordImgUrl3 ||
                keywordCategories.find(
                  category => category.keywordCategoryId === magazine.data.keywordCategoryId3,
                )?.categoryImageUrl ||
                '',
              onClick: () =>
                goBrandPrizeDetail(
                  magazine.data.keywordId3,
                  magazine.data.keywordCategoryId3,
                  magazine.data.keywordNm3,
                ),
            },
          ]}
        />
        <CustomGap height={32} />
        <EventUBtn
          buttontype="primaryFilled"
          // buttontype="primaryFilled2"
          onClick={() => {
            //firebase analytics 매거진 콘텐츠 상세페이지에서 [다른 이야기 보러가기] 버튼 클릭시
            logAnalyticsEvent({ eventName: 'magazine_click_otherstory' });
            if (isStack) navigate(-1);
            else navigate(`/benefit/magazine`, { replace: true });
          }}
          fullWidth>
          다른 이야기 보러가기
        </EventUBtn>
        <CustomGap height={32} />
      </ListContainer>
    </Stack>
  );
};
export default MagazineDetail;
