import { Card, CardHeader, CardMedia, styled } from '@mui/material';
import { ReactNode } from 'react';
import defaultImg from 'assets/images/card/default_magazine_card.png';
import BrandPrizeList from 'components/lists/brandPrizeList/BrandPrizeList';
import { BrandPrizeItemProps } from 'components/lists/brandPrizeList/BrandPrizeItem';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { eventUColor } from '../../constants/colors';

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
const MagazineCardOverlay = styled('div')`
  position: relative;
  width: 100%;
  height: 100%;
  box-shadow: 0 0 4px 0 rgba(0, 0, 0, 0.1);
  margin-bottom: 12px;
  border-radius: 20px;
  overflow: hidden;
  &::before {
    content: '';
    position: absolute;
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    background: linear-gradient(180deg, rgba(0, 0, 0, 0) 50%, rgba(0, 0, 0, 0.8) 100%);
  }
`;
const MagazineCardHeader = styled(CardHeader)(({ theme }) => ({
  position: 'absolute',
  bottom: '16px',
  left: '16px',
  width: '100%',
  color: eventUColor.white,
  zIndex: 1,
  '& > div': { maxWidth: 'calc(100% - 32px)' },
  '& > div > span': { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
}));
const MagazineCardMedia = styled(CardMedia)({});

const MagazineCard = ({ id, title, mainImg = defaultImg, prizes }: MagazineCardProps) => {
  const navigate = useCustomNavigate();
  return (
    <MagazineCardStyle>
      <MagazineCardOverlay>
        <MagazineCardMedia src={mainImg} onClick={() => navigate(`/benefit/magazine/${id}`)} />
        <MagazineCardHeader title={title} />
      </MagazineCardOverlay>
      <BrandPrizeList listType="magazine" items={prizes ?? []} />
    </MagazineCardStyle>
  );
};
export default MagazineCard;
