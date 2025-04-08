import { styled } from '@mui/material';
import alertSrc from 'assets/images/pages/promotion/2and3/ic_alert.png';
import { EventUSwitch } from 'components';
import { useState } from 'react';

const Container = styled('div')(({ theme }) => ({
  background: theme.palette.brand90.main,
  padding: '0 20px 10px 20px',
}));

const YellowCard = styled('div')(() => ({
  backgroundColor: '#F9F7B9',
  borderRadius: 20,
  padding: '20px',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
}));

const AlertImage = styled('img')(() => ({
  width: 40,
  height: 40,
}));

const Description = styled('p')(({ theme }) => ({
  fontSize: 13,
  fontWeight: 700,
  fontFamily: 'Gmarket Sans TTF',
  color: theme.palette.black90.main,
  margin: 0,
}));

const PushAgreement = () => {
  const [isChecked, setIsChecked] = useState(false);

  return (
    <Container>
      <YellowCard>
        <div style={{ display: 'flex', gap: 10 }}>
          <AlertImage src={alertSrc} />
          <Description>
            이벤트 소식과 혜택을
            <br />
            푸시로 보내드려요
          </Description>
        </div>
        <EventUSwitch
          onChange={ev => {
            setIsChecked(ev.target.checked);
          }}
          checked={isChecked}
        />
      </YellowCard>
    </Container>
  );
};

export default PushAgreement;
