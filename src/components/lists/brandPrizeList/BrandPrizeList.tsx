import { styled } from '@mui/material';
import BrandPrizeItem, { BrandPrizeItemProps } from './BrandPrizeItem';

export type ListType = 'magazine' | 'brand' | 'home';
export interface BrandPrizeListProps {
  listType: ListType;
  items: BrandPrizeItemProps[];
}

const BrandPrizeListContainer = styled('div')({
  display: 'grid',
  gridAutoFlow: 'column',
  gridAutoColumns: 'minmax(100px, 1fr)',

  gap: 10,
  padding: '0 2px',

  overflowX: 'auto',
  overflowY: 'visible',
  WebkitOverflowScrolling: 'touch',

  scrollbarWidth: 'none',
  '&::-webkit-scrollbar': {
    display: 'none',
  },
});

const BrandPrizeList = ({ listType = 'magazine', items = [] }: BrandPrizeListProps) => {
  const displayItems = (listType: ListType, items: BrandPrizeItemProps[]) => {
    switch (listType) {
      case 'magazine':
        return items.slice(0, 3);
      default:
        return items;
    }
  };
  return (
    <BrandPrizeListContainer>
      {displayItems(listType, items).map((item, index) => (
        <BrandPrizeItem key={`${index}-${item.title}`} rank={index + 1} {...item} />
      ))}
    </BrandPrizeListContainer>
  );
};
export default BrandPrizeList;
