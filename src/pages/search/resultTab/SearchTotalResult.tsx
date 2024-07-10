import React from 'react';
import { Divider, styled } from '@mui/material';
import SearchBrandPrizeItem from '../component/SearchBrandPrizeItem';
import { SearchEventResponse, SearchKeywordResponse } from 'Search';
import { EventCard } from '../../../components';
import dayjs from 'dayjs';
import { useSearchParams } from 'react-router-dom';
import { useRoute } from '../../../hooks';

interface SearchTotalResultProps {
  setActiveTab: React.Dispatch<React.SetStateAction<number>>;
  totalBrandPrizeResults: Array<SearchKeywordResponse>;
  totalEventResults: Array<SearchEventResponse>;
  totalBrandPrizeCnt: number;
  totalEventCnt: number;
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
  rowGap: dataValue === 1 ? '36px' : '16px',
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

const SearchTotalResult = ({
  setActiveTab,
  totalBrandPrizeResults,
  totalEventResults,
  totalBrandPrizeCnt,
  totalEventCnt,
}: SearchTotalResultProps) => {
  const navigate = useRoute();

  const [searchParams, setSearchParms] = useSearchParams();
  const searchWordParam = searchParams.get('searchWord');

  const handleClickViewMoreBtn = (value: number) => {
    !!setActiveTab && setActiveTab(value);
  };

  const goEventDetailPage = (eventId: number) => {
    navigate({ pathname: 'eventDetail', option: { pathParams: { eventId } } });
  };

  return (
    <>
      {totalBrandPrizeCnt > 0 && (
        <SearchResultListContainer style={{ marginTop: '102px', paddingTop: '16px' }}>
          <ResultTitle>브랜드/경품</ResultTitle>
          <ResultItemsWrapper dataValue={1}>
            {totalBrandPrizeResults?.map(result => {
              const brandPrizeData = result as SearchKeywordResponse;
              return (
                <SearchBrandPrizeItem
                  key={brandPrizeData.keyword_id}
                  categoryNm={brandPrizeData.category_nm}
                  keywordNm={brandPrizeData.keyword_nm}
                  // thumbnailImgUrl={brandPrizeData.thumbnail_img_url}
                  thumbnailImgUrl={
                    'https://i.namu.wiki/i/9p8OVxJTce_f2HnuZF1QOU6qMSHqXBHdkcx3q_hlGxvhcyaOXKxBVyoDkeg-Cb4Nx2p60W0AUh6RzjAH59vHwQ.svg'
                  }
                />
              );
            })}
          </ResultItemsWrapper>
          {totalBrandPrizeCnt > 4 && (
            <ViewMoreBtnWrapper>
              <ViewMoreBtn onClick={() => handleClickViewMoreBtn(1)}>
                <HighLight>{searchWordParam}</HighLight>&nbsp;검색결과 더보기
              </ViewMoreBtn>
            </ViewMoreBtnWrapper>
          )}
        </SearchResultListContainer>
      )}
      {totalBrandPrizeCnt > 0 && totalEventCnt > 0 && <Divider style={{ margin: '0 0 32px' }} />}
      {totalEventCnt > 0 && (
        <SearchResultListContainer>
          <ResultTitle>이벤트</ResultTitle>
          <ResultItemsWrapper dataValue={2}>
            {totalEventResults?.map(result => {
              const eventData = result as SearchEventResponse;
              return (
                <EventCard
                  key={eventData.event_id}
                  // image={eventData.thumbnail_img_url}
                  image={'https://thumb.mt.co.kr/06/2023/12/2023122717243956031_2.jpg'}
                  eventNm={eventData.event_nm}
                  participants={eventData.total_apply_member_cnt || 0}
                  eventEndDt={dayjs.unix(eventData.event_end_dt || 0)}
                  prizeList={[
                    eventData.apply_platform_nm || '',
                    ...(eventData.keyword_nms?.replace(/[\[\]]/g, '').split(',') || []),
                    eventData.apply_type_nm || '',
                  ]}
                  eventApplyType={0}
                  onClick={() => goEventDetailPage(eventData.event_id)}
                />
              );
            })}
          </ResultItemsWrapper>
          {totalEventCnt > 4 && (
            <ViewMoreBtnWrapper>
              <ViewMoreBtn onClick={() => handleClickViewMoreBtn(2)}>
                <HighLight>{searchWordParam}</HighLight>&nbsp;검색결과 더보기
              </ViewMoreBtn>
            </ViewMoreBtnWrapper>
          )}
        </SearchResultListContainer>
      )}
    </>
  );
};

export default SearchTotalResult;
