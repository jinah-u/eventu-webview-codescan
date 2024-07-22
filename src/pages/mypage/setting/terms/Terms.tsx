import { styled } from '@mui/material';
import { List, Item } from 'components/lists/settingList/SettingList';
import { TERMS_CD_DATA } from 'constants/cs';
import { useRoute } from 'hooks';

const Container = styled('div')``;

const TermsPage = () => {
  const navigate = useRoute();

  return (
    <Container>
      <List>
        {Object.entries(TERMS_CD_DATA)
          .map(([_, value]) => value)
          .filter(({ displayYn }) => displayYn === 'Y')
          .map(({ termsCd, termsTitle }) => (
            <Item
              key={termsCd}
              title={termsTitle}
              onClick={() =>
                navigate({
                  pathname: 'termsDetail',
                  option: { overrides: { title: termsTitle }, pathParams: { termsCd } },
                })
              }
            />
          ))}
      </List>
    </Container>
  );
};

export default TermsPage;
