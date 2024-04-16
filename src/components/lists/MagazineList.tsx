import { styled } from '@mui/material';
import ListContainer from './ListContainer';
import MagazineCard, { MagazineCardProps } from 'components/cards/MagazineCard';
import { ReactNode } from 'react';

interface MagazineListProps {
  listType: 'default' | 'home';
  title: ReactNode;
  items: MagazineCardProps[];
}
const MagazineContents = styled('div')({
  display: 'grid',
  gap: 16,
  margin: '20px 0',
  background: 'none',
});
const MagazineList = ({ listType, title, items }: MagazineListProps) => {
  return (
    <ListContainer title={listType === 'home' ? title : undefined} isPadding={true}>
      <MagazineContents>
        {items.map((item, index) => (
          <MagazineCard key={`magazine-${index}`} {...item} />
        ))}
      </MagazineContents>
    </ListContainer>
  );
};
export default MagazineList;
