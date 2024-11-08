import { styled } from '@mui/material';
import { List, Item } from 'components/lists/settingList/SettingList';
import { TERMS_CD, TERMS_CD_DATA } from 'constants/cs';
import { useCustomNavigate } from 'hooks/useCustomNavigate';

const Container = styled('div')``;

const TermsPage = () => {
  const navigate = useCustomNavigate();

  const TERMS_LIST = [
    TERMS_CD.TERM_OF_USE,
    TERMS_CD.TERM_OF_PRIVACY_POLICY,
    TERMS_CD.TERM_OF_EVENT_WRITE,
    TERMS_CD.TERM_OF_MARKETING,
  ];

  return (
    <Container>
      <List>
        {TERMS_LIST.map(termsCd => TERMS_CD_DATA[termsCd])
          .filter(({ displayYn }) => displayYn === 'Y')
          .map(({ termsCd, termsTitle }) => (
            <Item
              key={termsCd}
              title={termsTitle}
              onClick={() => navigate(`/mypage/setting/terms/${termsCd}`)}
            />
          ))}
      </List>
    </Container>
  );
};

export default TermsPage;
