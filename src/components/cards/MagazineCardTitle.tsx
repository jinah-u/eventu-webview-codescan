import { Divider, Stack, styled } from '@mui/material';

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
  onClick?: () => unknown;
}
interface MagazineCardTitleProps {
  menuList: Menu[];
}
const MagazineCardTitle = ({ menuList }: MagazineCardTitleProps) => {
  return (
    <MagazineTitleContainer>
      <MagazineBtnGroup direction={'row'} divider={<Divider orientation="vertical" />}>
        {menuList.map((menu, index) => (
          <Btn key={`magazine-btn-${index}`} onClick={menu.onClick}>
            {menu.name}
          </Btn>
        ))}
      </MagazineBtnGroup>
    </MagazineTitleContainer>
  );
};
export default MagazineCardTitle;
