import { useRoute } from 'hooks';
import { BenefitHomeMenuItem } from './Benefit';
import * as S from './home.style';
const HomeListItem = ({ icon, description, pathname }: BenefitHomeMenuItem) => {
  const navigate = useRoute();
  return (
    <S.ListItemBox onClick={() => navigate({ pathname })}>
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
