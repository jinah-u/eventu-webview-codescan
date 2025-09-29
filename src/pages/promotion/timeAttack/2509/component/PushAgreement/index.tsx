import { styled } from '@mui/material';
import alertSrc from 'assets/images/pages/promotion/timeAttack/ic_alert.png';
import { EventUSwitch } from 'components';

const Container = styled('div')({
  background: 'linear-gradient(180deg, #011A43 0%, #00113F 100%)',
  padding: '0 14px 0px 14px',
});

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

interface Props {
  onClickToggle: (event: React.ChangeEvent<HTMLInputElement>, checked: boolean) => void;
  isToggleOn?: boolean;
}

const PushAgreement = ({ onClickToggle, isToggleOn }: Props) => {
  return (
    <Container>
      <YellowCard>
        <div style={{ display: 'flex', gap: 10 }}>
          <AlertImage src={alertSrc} />
          <Description>
            이벤트유 타임어택
            <br />
            스테이지 오픈 알림
          </Description>
        </div>
        <EventUSwitch onChange={onClickToggle} checked={isToggleOn} />
      </YellowCard>
    </Container>
  );
};

export default PushAgreement;
