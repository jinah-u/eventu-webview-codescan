import { styled } from '@mui/material';
import { EventUChip } from '../../../components';
import { useNavigate, useSearchParams } from 'react-router-dom';
import useSearchQuery from '../../../queries/useSearchQuery';
import { Search } from 'types';
import TrackingService from '../../../services/trackingService';
import dayjs from 'dayjs';
import dateTimeUtils from '../../../utils/dateTimeUtils';
import searchStore from '../../../stores/search.store';

interface RecommendKeywordsProps {
  noSearchResult?: boolean;
}
interface RecommendKeywordProps {
  keyword: string;
  onClick: () => void;
}

const RecommendKeywordsHeader = styled('div')(({ theme }) => ({
  ...theme.typography.body1M,
  marginBottom: '20px',
  textAlign: 'center',
  lineHeight: '24px',
  color: theme.palette.black80.main,
}));
const Highlight = styled('span')(({ theme }) => ({
  color: theme.palette.brand50.main,
}));
const KeywordChipsWrapper = styled('div')({
  display: 'flex',
  justifyContent: 'center',
  flexFlow: 'wrap',
});

const RecommendKeywordChip = ({ keyword, onClick }: RecommendKeywordProps) => (
  <div style={{ margin: '0 5px 10px' }}>
    <EventUChip chiptype="filled" label={keyword} onClick={onClick} />
  </div>
);

const RecommendKeywords = ({ noSearchResult }: RecommendKeywordsProps) => {
  const navigate = useNavigate();

  const [searchParams] = useSearchParams();
  const searchWordParam = searchParams.get('searchWord')?.trim();
  const activeTab = Number(searchParams.get('activeTab')) || 0;

  const todayNineAm = dayjs().set('hour', 9).set('minute', 0).set('second', 0);
  const isBefore = dayjs().isBefore(todayNineAm);

  const { setIsResearching, addRecentKeyword } = searchStore();

  const recommendKeywords = useSearchQuery.useGetRecommendKeywords(
    dateTimeUtils.dashedYYYYMMDD(todayNineAm.add(isBefore ? -1 : 0, 'day')),
  );
  const trackingService = new TrackingService();

  const handleMoveToResult = (searchWord: string) => {
    addRecentKeyword(searchWord);
    setIsResearching(false);
    trackingService.track({ searchWord: searchWord });
    if (searchWordParam === searchWord)
      navigate(`/search?searchWord=${encodeURIComponent(searchWord)}&activeTab=${activeTab}`);
    else navigate(`/search?searchWord=${encodeURIComponent(searchWord)}`);
  };

  return (
    !!recommendKeywords?.data &&
    recommendKeywords?.data?.length > 0 && (
      <>
        <RecommendKeywordsHeader>
          {!!noSearchResult ? (
            <>
              혹시 이런 <Highlight>경품</Highlight>은 어떠신가요?
            </>
          ) : (
            <>
              많은 사람들이 찾고 있는 <Highlight>추천경품</Highlight>이에요!
            </>
          )}
        </RecommendKeywordsHeader>
        <KeywordChipsWrapper>
          {recommendKeywords.data?.map((keyword: Search.RecommendKeyword) => (
            <RecommendKeywordChip
              key={keyword.recommendKeywordId}
              keyword={keyword.keywordNm}
              onClick={() => handleMoveToResult(keyword.keywordNm)}
            />
          ))}
        </KeywordChipsWrapper>
      </>
    )
  );
};

export default RecommendKeywords;
