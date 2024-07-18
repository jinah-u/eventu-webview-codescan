import { styled } from '@mui/material';
import { List, Item } from 'components/lists/settingList/SettingList';
import { termsList } from 'constants/cs';
import { useRoute } from 'hooks';

const Container = styled('div')``;

const TermsPage = () => {
  const navigate = useRoute();

  return (
    <Container>
      <List>
        {termsList
          .filter(({ displayYn }) => displayYn === 'Y')
          .map(({ termsCd, termsTitle }) => (
            <Item
              key={termsCd}
              title={termsTitle}
              onClick={() =>
                navigate({ pathname: 'termsDetail', option: { pathParams: { termsCd } } })
              }
            />
          ))}
      </List>
    </Container>
  );
};

export default TermsPage;
