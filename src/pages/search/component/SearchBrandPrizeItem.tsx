import { styled } from '@mui/material';
import NoImage from 'assets/images/card/default_magazine_card.png';

interface SearchBrandPrizeItemProps {
  categoryNm?: string;
  keywordNm: string;
  thumbnailImgUrl?: string;
  onClick?: () => void;
}

const SearchBrandPrizeItemContainer = styled('div')({
  display: 'grid',
  gridTemplateColumns: '56px auto',
  gap: '12px',
});
const BrandPrizeImg = styled('img')({
  width: '56px',
  height: '56px',
  borderRadius: '16px',
  boxShadow: '0px 0px 4px 0px rgba(0, 0, 0, 0.10)',
});
const BrandPrizeTextContainer = styled('div')({
  margin: 'auto 0',
  padding: '8px 0',
  overflow: 'hidden',
  display: 'flex',
  flexFlow: 'column',
  gap: '4px',
});
const BrandPrizeCategoryText = styled('div')(({ theme }) => ({
  ...theme.typography.body3,
  lineHeight: '16px',
  color: theme.palette.black50.main,
  overflow: 'hidden',
  whiteSpace: 'nowrap',
  textOverflow: 'ellipsis',
}));
const BrandPrizeKeywordText = styled('div')(({ theme }) => ({
  ...theme.typography.body2B,
  lineHeight: '20px',
  color: theme.palette.black90.main,
  overflow: 'hidden',
  whiteSpace: 'nowrap',
  textOverflow: 'ellipsis',
}));

const SearchBrandPrizeItem = ({
  categoryNm,
  keywordNm,
  thumbnailImgUrl,
  onClick,
}: SearchBrandPrizeItemProps) => {
  return (
    <SearchBrandPrizeItemContainer onClick={onClick}>
      <BrandPrizeImg src={thumbnailImgUrl || NoImage} alt={keywordNm} />
      <BrandPrizeTextContainer>
        <BrandPrizeCategoryText>{categoryNm}</BrandPrizeCategoryText>
        <BrandPrizeKeywordText>{keywordNm}</BrandPrizeKeywordText>
      </BrandPrizeTextContainer>
    </SearchBrandPrizeItemContainer>
  );
};

export default SearchBrandPrizeItem;
