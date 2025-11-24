import { Stack, styled } from '@mui/material';
import { BrandPrizeList, EventUBtn } from 'components';
import { CustomGap } from '../friendInvit/friendInvite.style';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { useParams, useSearchParams } from 'react-router-dom';
import useMagazineQuery from 'queries/useMagazineQuery';
import { useEffect, useState } from 'react';
import { eventStore, snackbarStore } from 'stores';
import { PostMessageService } from 'services';
import { useModal } from 'hooks';

const MagazineMainImg = styled('img')({
  marginBottom: '32px',
});
const ListContainer = styled('div')({
  padding: '0 20px',
});
const MagazineDetail = () => {
  const msgService = new PostMessageService();

  const navigate = useCustomNavigate();
  const { openToSnackbar } = snackbarStore();
  const { openExpiredContent } = useModal(msgService);
  const { keywordCategories } = eventStore();

  const [searchParams] = useSearchParams();
  const params = useParams();
  const magazineId = Number(params.magazineId);
  const isStack = !!Number(searchParams.get('isStack')) || false;
  const magazine = useMagazineQuery.useGetMagazineById(magazineId);

  const [imageLoaded, setImageLoaded] = useState<boolean>(false);
  const [imageSrc, setImageSrc] = useState<string | null>(null);

  const goBrandPrizeDetail = (keywordId: number, keywordCategoryId: number, keywordNm: string) => {
    navigate(`/event/brand-prize/${keywordId}`);
  };

  useEffect(() => {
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

  // 로딩 시 이미지가 끊겨보이는 현상 수정 (로드 후 한번에 보여주도록)
  useEffect(() => {
    if (!magazine.data) return;
    const img = new Image();
    img.src = magazine.data.imageUrl;
    img.onload = () => {
      setImageSrc(img.src);
      setImageLoaded(true);
    };
  }, [magazine.data]);

  if (!magazine.data || !imageLoaded) return <></>;
  return (
    <Stack>
      <MagazineMainImg src={imageSrc} />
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
