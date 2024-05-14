import { styled } from '@mui/material';
import { EventUChip } from '../../../components';

interface Keyword {
  keyword: String;
}
interface RecommendKeywordsProps {
  noSearchResult?: boolean;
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

const RecommendKeyword = ({ keyword }: Keyword) => (
  <div style={{ margin: '0 5px 10px' }}>
    <EventUChip chiptype="filled" label={keyword} />
  </div>
);

const RecommendKeywords = ({ noSearchResult }: RecommendKeywordsProps) => {
  return (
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
        <RecommendKeyword keyword="스타벅스" />
        <RecommendKeyword keyword="커피" />
        <RecommendKeyword keyword="좋아요" />
        <RecommendKeyword keyword="디저트세트" />
        <RecommendKeyword keyword="구독" />
        <RecommendKeyword keyword="좋아요" />
        <RecommendKeyword keyword="맥도날드" />
      </KeywordChipsWrapper>
    </>
  );
};

export default RecommendKeywords;
