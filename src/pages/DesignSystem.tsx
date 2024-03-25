import { List, ListItem, Button, Typography } from '@mui/material';
import Section from '../components/Section';
import { ReactComponent as Check } from '../assets/icons/ico-animation-check.svg';
import {
  PrimaryFilledBtn,
  PrimaryOutline2Btn,
  PrimaryOutlinedBtn,
  SecondaryOutlineBlackBtn,
  SecondaryOutlineColorBtn,
  SecondaryOutlineGrayBtn,
  SecondarySubFilledBtn,
} from '../components/buttons/FilledButton';
declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    black100: true;
    black90: true;
    black80: true;
    black70: true;
    black60: true;
    black50: true;
    black40: true;
    black30: true;
    black20: true;
    black10: true;
    black8: true;
    black6: true;
    black4: true;
    black2: true;
    red: true;
    blue: true;
    green: true;
    brand5: true;
    brand20: true;
    brand40: true;
    brand50: true;
    brand70: true;
    brandBlue: true;
    brandYellow: true;
  }
}
const DesignSystem = () => {
  return (
    <div>
      <Section>
        CommonColors
        <List>
          <ListItem>
            <Button variant="contained" color="black100">
              black100
            </Button>
          </ListItem>
          <ListItem>
            <Button variant="contained" color={'black90'}>
              black90
            </Button>
          </ListItem>
          <ListItem>
            <Button variant="contained" color={'black80'}>
              black80
            </Button>
          </ListItem>
          <ListItem>
            <Button variant="contained" color={'black70'}>
              black70
            </Button>
          </ListItem>
          <ListItem>
            <Button variant="contained" color={'black60'}>
              black60
            </Button>
          </ListItem>
          <ListItem>
            <Button variant="contained" color={'black50'}>
              black50
            </Button>
          </ListItem>
          <ListItem>
            <Button variant="contained" color={'black40'}>
              black40
            </Button>
          </ListItem>
          <ListItem>
            <Button variant="contained" color={'black30'}>
              black30
            </Button>
          </ListItem>
          <ListItem>
            <Button variant="contained" color={'black20'}>
              black20
            </Button>
          </ListItem>
          <ListItem>
            <Button variant="contained" color={'black10'}>
              black10
            </Button>
          </ListItem>
          <ListItem>
            <Button variant="contained" color={'black8'}>
              black8
            </Button>
          </ListItem>
          <ListItem>
            <Button variant="contained" color={'black6'}>
              black6
            </Button>
          </ListItem>
          <ListItem>
            <Button variant="contained" color={'black4'}>
              black4
            </Button>
          </ListItem>
          <ListItem>
            <Button variant="contained" color={'black2'}>
              black2
            </Button>
          </ListItem>
          <ListItem>
            <Button variant="contained" color={'red'}>
              red
            </Button>
          </ListItem>
          <ListItem>
            <Button variant="contained" color={'green'}>
              green
            </Button>
          </ListItem>
          <ListItem>
            <Button variant="contained" color={'blue'}>
              blue
            </Button>
          </ListItem>
        </List>
      </Section>
      <Section>
        LocalColors
        <List>
          <ListItem>
            <Button variant="contained" color={'brand5'}>
              brand5
            </Button>
          </ListItem>
          <ListItem>
            <Button variant="contained" color="brand20">
              brand20
            </Button>
          </ListItem>
          <ListItem>
            <Button variant="contained" color="brand40">
              brand40
            </Button>
          </ListItem>
          <ListItem>
            <Button variant="contained" color="brand50">
              brand50
            </Button>
          </ListItem>
          <ListItem>
            <Button variant="contained" color="brand70">
              brand70
            </Button>
          </ListItem>
          <ListItem>
            <Button variant="contained" color="brandBlue">
              brandBlue
            </Button>
          </ListItem>
          <ListItem>
            <Button variant="contained" color="brandYellow">
              brandYellow
            </Button>
          </ListItem>
        </List>
      </Section>
      <Section>
        typograpy
        <List>
          <ListItem>
            <Typography variant="display1">display1</Typography>
          </ListItem>
          <ListItem>
            <Typography variant="display2">display2</Typography>
          </ListItem>
          <ListItem>
            <Typography variant="heading1">heading1</Typography>
          </ListItem>
          <ListItem>
            <Typography variant="heading2">heading2</Typography>
          </ListItem>
          <ListItem>
            <Typography variant="heading2B">heading2B</Typography>
          </ListItem>
          <ListItem>
            <Typography variant="heading3">heading3</Typography>
          </ListItem>
          <ListItem>
            <Typography variant="heading3B">heading3B</Typography>
          </ListItem>
          <ListItem>
            <Typography variant="subheading">subheading</Typography>
          </ListItem>
          <ListItem>
            <Typography variant="subheadingB">subheadingB</Typography>
          </ListItem>
          <ListItem>
            <Typography variant="body1">body1</Typography>
          </ListItem>
          <ListItem>
            <Typography variant="body1B">body1B</Typography>
          </ListItem>
          <ListItem>
            <Typography variant="body1M">body1M</Typography>
          </ListItem>
          <ListItem>
            <Typography variant="body2">body1</Typography>
          </ListItem>
          <ListItem>
            <Typography variant="body2B">body1B</Typography>
          </ListItem>
          <ListItem>
            <Typography variant="body2M">body1M</Typography>
          </ListItem>
          <ListItem>
            <Typography variant="body3">body1</Typography>
          </ListItem>
          <ListItem>
            <Typography variant="body3B">body1B</Typography>
          </ListItem>
          <ListItem>
            <Typography variant="body3M">body1M</Typography>
          </ListItem>
          <ListItem>
            <Typography variant="description">description</Typography>
          </ListItem>
          <ListItem>
            <Typography variant="descriptionB">descriptionB</Typography>
          </ListItem>
          <ListItem>
            <Typography variant="number1">number1</Typography>
          </ListItem>
          <ListItem>
            <Typography variant="number1B">number1B</Typography>
          </ListItem>
          <ListItem>
            <Typography variant="number2">number2</Typography>
          </ListItem>
          <ListItem>
            <Typography variant="number2B">number2B</Typography>
          </ListItem>
          <ListItem>
            <Typography variant="number3">number3</Typography>
          </ListItem>
          <ListItem>
            <Typography variant="number3B">number3B</Typography>
          </ListItem>
          <ListItem>
            <Typography variant="number3ST">number3ST</Typography>
          </ListItem>
          <ListItem>
            <Typography variant="number4">number4</Typography>
          </ListItem>
          <ListItem>
            <Typography variant="number4B">number4B</Typography>
          </ListItem>
          <ListItem>
            <Typography variant="number4ST">number4ST</Typography>
          </ListItem>
          <ListItem>
            <Typography variant="number5">number5</Typography>
          </ListItem>
          <ListItem>
            <Typography variant="number5B">number5B</Typography>
          </ListItem>
          <ListItem>
            <Typography variant="number5ST">number5ST</Typography>
          </ListItem>
        </List>
      </Section>
      <Section>
        <List>
          <ListItem>
            <PrimaryFilledBtn>enable</PrimaryFilledBtn>
          </ListItem>
          <ListItem>
            <PrimaryFilledBtn disabled>enable</PrimaryFilledBtn>
          </ListItem>
          <ListItem>
            <PrimaryOutlinedBtn>enable</PrimaryOutlinedBtn>
          </ListItem>
          <ListItem>
            <PrimaryOutlinedBtn>
              enable <Check />
            </PrimaryOutlinedBtn>
          </ListItem>
          <ListItem>
            <PrimaryOutlinedBtn disabled>enable</PrimaryOutlinedBtn>
          </ListItem>
          <ListItem>
            <PrimaryOutline2Btn
              mainText={'포인트로 응모하는'}
              subText={'행운경품'}></PrimaryOutline2Btn>
          </ListItem>
          <ListItem>
            <SecondaryOutlineColorBtn>인기경품 순위 보러가기</SecondaryOutlineColorBtn>
          </ListItem>
          <ListItem>
            <SecondaryOutlineColorBtn disabled>인기경품 순위 보러가기</SecondaryOutlineColorBtn>
          </ListItem>
          <ListItem>
            <SecondaryOutlineBlackBtn>2024년 01월</SecondaryOutlineBlackBtn>
          </ListItem>
          <ListItem>
            <SecondaryOutlineBlackBtn disabled>2024년 01월</SecondaryOutlineBlackBtn>
          </ListItem>
          <ListItem>
            <SecondaryOutlineGrayBtn>프로필관리</SecondaryOutlineGrayBtn>
          </ListItem>
          <ListItem>
            <SecondaryOutlineGrayBtn disabled>프로필관리</SecondaryOutlineGrayBtn>
          </ListItem>
          <ListItem>
            <SecondarySubFilledBtn>임시저장</SecondarySubFilledBtn>
          </ListItem>
          <ListItem>
            <SecondarySubFilledBtn disabled>임시저장</SecondarySubFilledBtn>
          </ListItem>
          {/*<ListItem><ShareBtn /></ListItem>*/}
        </List>
      </Section>
    </div>
  );
};
export default DesignSystem;
