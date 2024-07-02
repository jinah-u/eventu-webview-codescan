import { styled } from '@mui/material';
import defaultImg from 'assets/images/list/default_brand_prize_img.png';
import { CSSProperties } from 'react';

export interface BrandPrizeItemProps {
  title: string;
  image?: string;
  rank?: number;
  textAlign?: CSSProperties['textAlign'];
  isRank?: boolean;
  isSelect?: boolean;
  onClick?: () => void;
}
const BrandPrizeItemContainer = styled('div')(() => ({
  width: '100%',
  minWidth: 100,
  display: 'inline-block',
}));
const BrandPrizeItemImg = styled('img')<{ isSelect: boolean }>(({ theme, isSelect }) => ({
  width: '100%',
  minWidth: 100,
  borderRadius: 20,
  border: isSelect ? `1px solid ${theme.palette.brand50.main}` : 'none',
  textAlign: 'center',
  boxShadow: '0px 0px 4px 0px rgba(0, 0, 0, 0.10)',
}));
const BrandPrizeItemKeyword = styled('div')<Pick<BrandPrizeItemProps, 'textAlign'>>(
  ({ theme, textAlign }) => ({
    ...theme.typography.body3,
    color: theme.palette.black90.main,
    textAlign: textAlign,
    display: 'block',
    textOverflow: 'ellipsis',
    overflow: 'hidden',
    whiteSpace: 'nowrap',
  }),
);
const ItemIndex = styled('span')(({ theme }) => ({
  ...theme.typography.body3B,
  color: theme.palette.brand50.main,
}));
const BrandPrizeItem = ({
  rank,
  title = '키워드명',
  image = defaultImg,
  textAlign = 'center',
  isRank = false,
  isSelect = false,
  onClick,
}: BrandPrizeItemProps) => {
  return (
    <BrandPrizeItemContainer onClick={onClick}>
      <BrandPrizeItemImg src={image} alt={title} isSelect={isSelect} />
      <BrandPrizeItemKeyword textAlign={textAlign}>
        {isRank && <ItemIndex>{rank + '  '}</ItemIndex>}
        {title}
      </BrandPrizeItemKeyword>
    </BrandPrizeItemContainer>
  );
};
export default BrandPrizeItem;
