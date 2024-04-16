import { Divider, Stack, styled } from '@mui/material';
import EventUTypography from 'components/typography/EventUTypography';

const MagazineTitleContainer = styled('div')({
  display: 'grid',
  gap: 20,
});
const MagazineBtnGroup = styled(Stack)(() => ({
  display: 'flex',
  height: 14,
}));
const Btn = styled('button')(({ theme }) => ({
  ...theme.typography.body2M,
  color: theme.palette.black90.main,
  background: 'none',
  border: 'none',
}));
interface Menu {
  name: string;
  to: string;
}
interface MagazineCardTitleProps {
  title: string;
  menuList: Menu[];
}
const MagazineCardTitle = ({ title, menuList }: MagazineCardTitleProps) => {
  return (
    <MagazineTitleContainer>
      <EventUTypography typographyKey="body1B" colorKey="black90">
        {title}
      </EventUTypography>
      <MagazineBtnGroup direction={'row'} divider={<Divider orientation="vertical" />}>
        {menuList.map((menu, index) => (
          <Btn key={`magazine-btn-${index}`} onClick={() => alert(`click ${menu.name}`)}>
            {menu.name}
          </Btn>
        ))}
      </MagazineBtnGroup>
    </MagazineTitleContainer>
  );
};
export default MagazineCardTitle;
