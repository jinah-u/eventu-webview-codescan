import { Divider, Stack, styled } from '@mui/material';
import ListContainer from './ListContainer';
import MagazineCard, { MagazineCardProps } from 'components/cards/MagazineCard';
import EventUTypography from 'components/typography/EventUTypography';

interface MagazineListProps {
  listType: 'default' | 'home';
  items: MagazineCardProps[];
}
const MagazineContents = styled('div')({
  display: 'grid',
  gap: 16,
  margin: '20px 0',
  background: 'none',
});
const MagazineTitleContainer = styled('div')({
  display: 'grid',
  gap: 20,
});
const MagazineBtnGroup = styled(Stack)(({ theme }) => ({
  display: 'flex',
  height: 14,
}));
const Btn = styled('button')(({ theme }) => ({
  ...theme.typography.body2M,
  color: theme.palette.black90.main,
  background: 'none',
  border: 'none',
}));
const MagazineList = ({ items }: MagazineListProps) => {
  return (
    <ListContainer
      title={
        <MagazineTitleContainer>
          <EventUTypography typographyKey="body1B" colorKey="black90">
            매거진
          </EventUTypography>
          <MagazineBtnGroup direction={'row'} divider={<Divider orientation="vertical" />}>
            <Btn>겨울</Btn>
            <Btn>애플</Btn>
            <Btn>설날</Btn>
          </MagazineBtnGroup>
        </MagazineTitleContainer>
      }
      isPadding={true}>
      <MagazineContents>
        {items.map((item, index) => (
          <MagazineCard key={`magazine-${index}`} {...item} />
        ))}
      </MagazineContents>
    </ListContainer>
  );
};
export default MagazineList;
