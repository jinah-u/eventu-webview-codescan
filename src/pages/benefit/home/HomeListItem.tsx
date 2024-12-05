import { BenefitHomeMenuItem } from './Benefit';
import * as S from './home.style';
import { useCustomNavigate } from 'hooks/useCustomNavigate';

const HomeListItem = ({ icon, description, path }: BenefitHomeMenuItem) => {
  const navigate = useCustomNavigate();
  return (
    <S.ListItemBox onClick={() => navigate(path)} aria-label={description.bottom}>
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
