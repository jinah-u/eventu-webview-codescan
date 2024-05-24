import { styled } from '@mui/material';
import { EventUChip } from '../../../components';
import { useNavigate } from 'react-router-dom';

interface RecommendKeywordsProps {
  noSearchResult?: boolean;
  setIsResearching: React.Dispatch<React.SetStateAction<boolean>>;
  addRecentKeyword: (searchWord: string) => void;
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

const RecommendKeyword = ({ keyword, onClick }: RecommendKeywordProps) => (
  <div style={{ margin: '0 5px 10px' }}>
    <EventUChip chiptype="filled" label={keyword} onClick={onClick} />
  </div>
);

const RecommendKeywords = ({
  noSearchResult,
  setIsResearching,
  addRecentKeyword,
}: RecommendKeywordsProps) => {
  const navigate = useNavigate();

  const handleMoveToResult = (searchWord: string) => {
    addRecentKeyword(searchWord);
    setIsResearching(false);
    navigate(`/search?searchWord=${searchWord}`);
  };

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
        <RecommendKeyword keyword="스타벅스" onClick={() => handleMoveToResult('스타벅스')} />
        <RecommendKeyword keyword="커피" onClick={() => handleMoveToResult('커피')} />
        <RecommendKeyword keyword="좋아요" onClick={() => handleMoveToResult('좋아요')} />
        <RecommendKeyword keyword="디저트세트" onClick={() => handleMoveToResult('디저트세트')} />
        <RecommendKeyword keyword="구독" onClick={() => handleMoveToResult('구독')} />
        <RecommendKeyword keyword="맥도날드" onClick={() => handleMoveToResult('맥도날드')} />
        <RecommendKeyword keyword="버거킹" onClick={() => handleMoveToResult('버거킹')} />
      </KeywordChipsWrapper>
    </>
  );
};

export default RecommendKeywords;
