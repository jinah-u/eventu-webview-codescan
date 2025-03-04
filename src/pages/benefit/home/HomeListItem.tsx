import { BenefitHomeMenuItem } from './Benefit';
import * as S from './home.style';

const HomeListItem = ({ icon, description, onClick }: BenefitHomeMenuItem) => {
  return (
    <S.ListItemBox onClick={onClick} aria-label={description.bottom}>
      {icon}
      <S.ItemDescBox>
        <S.TopDesc>{description.top}</S.TopDesc>
        <S.BottomDesc>{description.bottom}</S.BottomDesc>
      </S.ItemDescBox>
      <S.ArrowIcon />
    </S.ListItemBox>
  );
};
export default HomeListItem;
