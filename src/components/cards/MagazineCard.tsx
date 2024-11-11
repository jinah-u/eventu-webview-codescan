import { Card, CardHeader, CardMedia, styled } from '@mui/material';
import { ReactNode } from 'react';
import defaultImg from 'assets/images/card/default_magazine_card.png';
import BrandPrizeList from 'components/lists/brandPrizeList/BrandPrizeList';
import { BrandPrizeItemProps } from 'components/lists/brandPrizeList/BrandPrizeItem';
import { useCustomNavigate } from 'hooks/useCustomNavigate';

export interface MagazineCardProps {
  id?: number;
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
  '& > div': { maxWidth: '100%' },
  '& > div > span': { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
}));
const MagazineCardMedia = styled(CardMedia)({
  marginBottom: '10px',
  boxShadow: '0px 0px 4px 0px rgba(0, 0, 0, 0.10)',
});

const MagazineCard = ({ id, title, mainImg = defaultImg, prizes }: MagazineCardProps) => {
  const navigate = useCustomNavigate();
  return (
    <MagazineCardStyle>
      <MagazineCardHeader title={title} />
      <MagazineCardMedia src={mainImg} onClick={() => navigate(`/benefit/magazine/${id}`)} />
      <BrandPrizeList listType="magazine" items={prizes ?? []} />
    </MagazineCardStyle>
  );
};
export default MagazineCard;
