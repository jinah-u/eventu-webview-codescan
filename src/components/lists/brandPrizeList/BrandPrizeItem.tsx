import { styled } from '@mui/material';
import defaultImg from 'assets/images/list/default_brand_prize_img.png';
import { CSSProperties, forwardRef } from 'react';
import { eventStore } from '../../../stores';

export interface BrandPrizeItemProps {
  id?: number;
  title: string;
  image?: string;
  rank?: number;
  width?: string;
  textAlign?: CSSProperties['textAlign'];
  isRank?: boolean;
  isSelect?: boolean;
  onClick?: () => void;
  categoryId?: number;
}
const BrandPrizeItemContainer = styled('div')((props: { width?: string }) => ({
  width: props.width ? props.width : '100%',
  minWidth: 100,
  display: 'inline-block',
}));
const BrandPrizeImgContainer = styled('div')<{ isSelect: boolean }>(({ theme, isSelect }) => ({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  marginBottom: '8px',
  width: '100%',
  minWidth: 100,
  borderRadius: 20,
  border: isSelect ? `1.5px solid ${theme.palette.brand50.main}` : 'none',
  boxShadow: '0px 0px 4px 0px rgba(0, 0, 0, 0.10)',
  aspectRatio: '1 / 1',
  overflow: 'hidden',
  // backgroundColor: 'white'
}));
const BrandPrizeItemImg = styled('img')({
  maxWidth: '100%',
  maxHeight: '100%',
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
const BrandPrizeItem = forwardRef<HTMLDivElement, BrandPrizeItemProps>(
  (
    {
      rank,
      title = '키워드명',
      image = defaultImg,
      textAlign = 'center',
      isRank = false,
      isSelect = false,
      width,
      onClick,
      categoryId,
    },
    ref,
  ) => {
    const { keywordCategories } = eventStore();

    const categoryImg = keywordCategories?.filter(el => el.keywordCategoryId === categoryId)[0]
      ?.categoryImageUrl;

    return (
      <BrandPrizeItemContainer onClick={onClick} width={width} ref={ref}>
        <BrandPrizeImgContainer isSelect={isSelect}>
          <BrandPrizeItemImg src={image || categoryImg || defaultImg} alt={title} />
        </BrandPrizeImgContainer>
        <BrandPrizeItemKeyword textAlign={textAlign}>
          {isRank && <ItemIndex>{rank + '  '}</ItemIndex>}
          {title}
        </BrandPrizeItemKeyword>
      </BrandPrizeItemContainer>
    );
  },
);

export default BrandPrizeItem;
