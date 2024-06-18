import { styled } from '@mui/material';
import defaultImg from 'assets/images/list/default_brand_prize_img.png';
import { CSSProperties } from 'react';
import { useNavigate } from 'react-router-dom';
export interface BrandPrizeItemProps {
  title: string;
  image?: string;
  link?: string;
  rank?: number;
  textAlign?: CSSProperties['textAlign'];
  isRank?: boolean;
}
const BrandPrizeItemContainer = styled('div')(() => ({
  width: '100%',
  minWidth: 100,
  display: 'inline-block',
}));
const BrandPrizeItemImg = styled('img')({
  width: '100%',
  minWidth: 100,
  borderRadius: 20,
  textAlign: 'center',
  boxShadow: '0px 0px 4px 0px rgba(0, 0, 0, 0.10)',
});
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
  link = '',
  textAlign = 'center',
  isRank = false,
}: BrandPrizeItemProps) => {
  const navigate = useNavigate();

  const handleOnClick = () => {
    alert(`${title}클릭 -> ${rank}로 이동`);
    navigate(link);
  };

  return (
    <BrandPrizeItemContainer onClick={handleOnClick}>
      <BrandPrizeItemImg src={image} alt={title} />
      <BrandPrizeItemKeyword textAlign={textAlign}>
        {isRank && <ItemIndex>{rank + '  '}</ItemIndex>}
        {title}
      </BrandPrizeItemKeyword>
    </BrandPrizeItemContainer>
  );
};
export default BrandPrizeItem;
