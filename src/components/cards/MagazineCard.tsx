import { Card, CardHeader, CardMedia, styled } from '@mui/material';
import { ReactNode } from 'react';
import defaultImg from 'assets/images/card/default_magazine_card.png';
import BrandPrizeList from 'components/lists/brandPrizeList/BrandPrizeList';
import { BrandPrizeItemProps } from 'components/lists/brandPrizeList/BrandPrizeItem';
import { useCustomNavigate } from 'hooks/useCustomNavigate';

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
});
const MagazineCardHeader = styled(CardHeader)(({ theme }) => ({
  color: theme.palette.black90.main,
}));
const MagazineCardMedia = styled(CardMedia)({});

const MagazineCard = ({ title, mainImg = defaultImg, prizes }: MagazineCardProps) => {
  const navigate = useCustomNavigate();
  return (
    <MagazineCardStyle onClick={() => navigate(`/benefit/magazine/0`)}>
      <MagazineCardHeader title={title} />
      <MagazineCardMedia src={mainImg} />
      <BrandPrizeList listType="magazine" items={prizes ?? []} />
    </MagazineCardStyle>
  );
};
export default MagazineCard;
