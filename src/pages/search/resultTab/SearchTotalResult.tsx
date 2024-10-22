import { Divider, styled } from '@mui/material';
import SearchBrandPrizeItem from '../component/SearchBrandPrizeItem';
import { Search } from 'types';
import { EventCard } from 'components';
import dayjs from 'dayjs';
import { useSearchParams } from 'react-router-dom';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import SearchBrandSkeleton from 'components/skeletons/SearchBrandSkeleton';
import EventCardListSkeleton from 'components/skeletons/EventCardListSkeleton';
import searchStore from '../../../stores/search.store';
import { eventStore } from 'stores';

interface SearchTotalResultProps {
  handleClickTab: (activeTab: number) => void;
  isPending: boolean;
}

const SearchResultListContainer = styled('div')({
  padding: '0 20px 40px',
});
const ResultTitle = styled('div')(({ theme }) => ({
  ...theme.typography.body1B,
  marginBottom: '20px',
  lineHeight: '24px',
  color: theme.palette.black80.main,
}));
const ResultItemsWrapper = styled('div')<{ dataValue: number }>(({ dataValue }) => ({
  display: 'grid',
  rowGap: dataValue === 1 ? '40px' : '16px',
}));
const ViewMoreBtnWrapper = styled('div')({
  display: 'flex',
  justifyContent: 'center',
  marginTop: '20px',
});
const ViewMoreBtn = styled('button')(({ theme }) => ({
  ...theme.typography.body3,
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  padding: '0, 12px',
  height: '30px',
  backgroundColor: 'white',
  border: `1px solid ${theme.palette.black90.main}`,
  borderRadius: '40px',
  lineHeight: '18px',
  color: theme.palette.black90.main,
}));
const HighLight = styled('span')(({ theme }) => ({
  color: theme.palette.brand50.main,
}));
const DivideLine = styled(Divider)({
  margin: '0 0 32px',
  borderBottomWidth: 'medium',
});

const SearchTotalResult = ({ handleClickTab, isPending }: SearchTotalResultProps) => {
  const navigate = useCustomNavigate();

  const [searchParams] = useSearchParams();
  const searchWordParam = searchParams.get('searchWord');

  const { totalBrandPrizeResults, totalEventResults, totalBrandPrizeCnt, totalEventCnt } =
    searchStore();
  const { keywordCategories } = eventStore();

  const handleClickViewMoreBtn = (value: number) => {
    handleClickTab(value);
  };

  const goBrandPrizeDetailPage = (keywordId: number) => {
    navigate(`/event/brand-prize/${keywordId}`);
  };

  const goEventDetailPage = (eventId: number) => {
    navigate(`/event/${eventId}`);
  };

  return (
    <>
      <SearchResultListContainer style={{ marginTop: '102px', paddingTop: '16px' }}>
        <ResultTitle>브랜드/경품</ResultTitle>
        {isPending ? (
          <SearchBrandSkeleton />
        ) : (
          <>
            {totalBrandPrizeCnt > 0 && (
              <ResultItemsWrapper dataValue={1}>
                {totalBrandPrizeResults?.map(result => {
                  const brandPrizeData = result as Search.SearchKeywordResponse;
                  return (
                    <SearchBrandPrizeItem
                      key={brandPrizeData.keyword_id}
                      categoryNm={brandPrizeData.category_nm}
                      keywordNm={brandPrizeData.keyword_nm}
                      thumbnailImgUrl={
                        brandPrizeData.thumbnail_img_url ||
                        keywordCategories.find(
                          ({ keywordCategoryId }) =>
                            keywordCategoryId === brandPrizeData.category_id,
                        )?.categoryImageUrl
                      }
                      onClick={() => goBrandPrizeDetailPage(brandPrizeData.keyword_id)}
                    />
                  );
                })}
              </ResultItemsWrapper>
            )}
            {totalBrandPrizeCnt > 4 && (
              <ViewMoreBtnWrapper>
                <ViewMoreBtn onClick={() => handleClickViewMoreBtn(1)}>
                  <HighLight>{searchWordParam}</HighLight>&nbsp;검색결과 더보기
                </ViewMoreBtn>
              </ViewMoreBtnWrapper>
            )}
          </>
        )}
      </SearchResultListContainer>
      {totalBrandPrizeCnt > 0 && totalEventCnt > 0 && <DivideLine />}
      <SearchResultListContainer>
        <ResultTitle>이벤트</ResultTitle>
        {isPending ? (
          <EventCardListSkeleton listSize={2} isSearch />
        ) : (
          <>
            {totalEventCnt > 0 && (
              <ResultItemsWrapper dataValue={2}>
                {totalEventResults?.map(result => {
                  const eventData = result as Search.SearchEventResponse;
                  return (
                    <EventCard
                      key={eventData.event_id}
                      image={eventData.thumbnail_img_url}
                      eventNm={eventData.event_nm}
                      participants={eventData.total_apply_member_cnt || 0}
                      eventEndDt={dayjs.unix(eventData.event_end_dt || 0)}
                      prizeList={eventData.keyword_nms?.replace(/[\[\]]/g, '').split(',') || []}
                      eventApplyType={eventData.apply_type_id || 0}
                      eventApplyPlatform={eventData.apply_platform_id}
                      onClick={() => goEventDetailPage(eventData.event_id)}
                    />
                  );
                })}
              </ResultItemsWrapper>
            )}
            {totalEventCnt > 4 && (
              <ViewMoreBtnWrapper>
                <ViewMoreBtn onClick={() => handleClickViewMoreBtn(2)}>
                  <HighLight>{searchWordParam}</HighLight>&nbsp;검색결과 더보기
                </ViewMoreBtn>
              </ViewMoreBtnWrapper>
            )}
          </>
        )}
      </SearchResultListContainer>
    </>
  );
};

export default SearchTotalResult;
