import { Card, CardHeader, CardMedia, styled } from '@mui/material';
import { ReactNode } from 'react';
import defaultImg from 'assets/images/card/default_magazine_card.png';
import BrandPrizeList from 'components/lists/brandPrizeList/BrandPrizeList';
import { BrandPrizeItemProps } from 'components/lists/brandPrizeList/BrandPrizeItem';
import { useRoute } from 'hooks';

export interface MagazineCardProps {
  title: ReactNode;
  mainImg?: string;
  prizes?: BrandPrizeItemProps[];
}
const MagazineCardStyle = styled(Card)({
  borderRadius: 0,
  padding: 0,
  boxShadow: 'none',
  background: 'none',
  gap: 'unset',
});
const MagazineCardHeader = styled(CardHeader)(({ theme }) => ({
  marginBottom: '20px',
  color: theme.palette.black90.main,
}));
const MagazineCardMedia = styled(CardMedia)({
  marginBottom: '10px',
});

const MagazineCard = ({ title, mainImg = defaultImg, prizes }: MagazineCardProps) => {
  const navigate = useRoute();
  return (
    <MagazineCardStyle
      onClick={() =>
        navigate({ pathname: 'magazineDetail', option: { pathParams: { magazineId: 0 } } })
      }>
      <MagazineCardHeader title={title} />
      <MagazineCardMedia src={mainImg} />
      <BrandPrizeList listType="magazine" items={prizes ?? []} />
    </MagazineCardStyle>
  );
};
export default MagazineCard;
