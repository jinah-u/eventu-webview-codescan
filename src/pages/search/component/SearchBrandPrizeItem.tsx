import { styled } from '@mui/material';
import NoImage from 'assets/images/card/default_magazine_card.png';

interface SearchBrandPrizeItemProps {
  categoryNm?: string;
  keywordNm: string;
  thumbnailImgUrl?: string;
  onClick?: () => void;
}

const SearchBrandPrizeItemContainer = styled('div')({
  display: 'flex',
  overflow: 'hidden',
});
const BrandPrizeImg = styled('img')({
  marginRight: '12px',
  width: '56px',
  height: '56px',
  borderRadius: '16px',
  boxShadow: '0px 0px 4px 0px rgba(0, 0, 0, 0.10)',
});
const BrandPrizeTextContainer = styled('div')({
  margin: 'auto 0',
  padding: '8px 0',
  overflow: 'hidden',
});
const BrandPrizeCategoryText = styled('div')(({ theme }) => ({
  ...theme.typography.body3,
  // marginBottom: '4px',
  lineHeight: '16px',
  color: theme.palette.black50.main,
}));
const BrandPrizeKeywordTextWrapper = styled('div')({
  display: 'flex',
  alignItems: 'flex-end',
  height: '24px',
});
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
        <BrandPrizeKeywordTextWrapper>
          <BrandPrizeKeywordText>{keywordNm}</BrandPrizeKeywordText>
        </BrandPrizeKeywordTextWrapper>
      </BrandPrizeTextContainer>
    </SearchBrandPrizeItemContainer>
  );
};

export default SearchBrandPrizeItem;
