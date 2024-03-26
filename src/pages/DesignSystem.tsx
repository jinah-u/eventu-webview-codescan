import { List, ListItem, Button } from '@mui/material';
import Typography from 'components/typography/Typograpy';
import Section from '../components/Section';
import { ReactComponent as Check } from '../assets/icons/ico-animation-check.svg';
import {
  BackBtn,
  CloseBtn,
  MoreBtn,
  PrimaryFilledBtn,
  PrimaryOutline2Btn,
  PrimaryOutlinedBtn,
  SecondaryOutlineBlackBtn,
  SecondaryOutlineColorBtn,
  SecondaryOutlineGrayBtn,
  SecondarySubFilledBtn,
  ShareBtn,
  WriteBtn,
} from '../components/buttons/Buttons';
import { BaseTextField } from '../components/textfields/TextFields';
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
        <List>
          textfields
          <ListItem>
            <BaseTextField placeholder="placeholder" />
          </ListItem>
        </List>
        CommonColors
        <List>
          <ListItem>
            <Button variant="contained" color="black100">
              black100
            </Button>
            <Button variant="contained" color={'black90'}>
              black90
            </Button>
            <Button variant="contained" color={'black80'}>
              black80
            </Button>
            <Button variant="contained" color={'black70'}>
              black70
            </Button>
            <Button variant="contained" color={'black60'}>
              black60
            </Button>
            <Button variant="contained" color={'black50'}>
              black50
            </Button>
            <Button variant="contained" color={'black40'}>
              black40
            </Button>
            <Button variant="contained" color={'black30'}>
              black30
            </Button>
            <Button variant="contained" color={'black20'}>
              black20
            </Button>
            <Button variant="contained" color={'black10'}>
              black10
            </Button>
            <Button variant="contained" color={'black8'}>
              black8
            </Button>
            <Button variant="contained" color={'black6'}>
              black6
            </Button>
            <Button variant="contained" color={'black4'}>
              black4
            </Button>
            <Button variant="contained" color={'black2'}>
              black2
            </Button>
            <Button variant="contained" color={'red'}>
              red
            </Button>
            <Button variant="contained" color={'green'}>
              green
            </Button>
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
            <Button variant="contained" color="brand20">
              brand20
            </Button>
            <Button variant="contained" color="brand40">
              brand40
            </Button>
            <Button variant="contained" color="brand50">
              brand50
            </Button>
            <Button variant="contained" color="brand70">
              brand70
            </Button>
            <Button variant="contained" color="brandBlue">
              brandBlue
            </Button>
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
            <Typography style={'display1'}>display1</Typography>
            <Typography variant="display2">display2</Typography>
          </ListItem>
          <ListItem>
            <Typography variant="heading1">heading1</Typography>
            <Typography variant="heading2">heading2</Typography>
            <Typography variant="heading2B">heading2B</Typography>
            <Typography variant="heading3">heading3</Typography>
            <Typography variant="heading3B">heading3B</Typography>
          </ListItem>
          <ListItem>
            <Typography variant="subHeading">subheading</Typography>
            <Typography variant="subHeadingB">subheadingB</Typography>
          </ListItem>
          <ListItem>
            <Typography variant="body1">body1</Typography>
            <Typography variant="body1M">body1M</Typography>
            <Typography variant="body1B">body1B</Typography>
          </ListItem>
          <ListItem>
            <Typography variant="body2">body2</Typography>
            <Typography variant="body2M">body2M</Typography>
            <Typography variant="body2B">body2B</Typography>
          </ListItem>
          <ListItem>
            <Typography variant="body3">body3</Typography>
            <Typography variant="body3M">body3M</Typography>
            <Typography variant="body3B">body3B</Typography>
          </ListItem>
          <ListItem>
            <Typography variant="description">description</Typography>
            <Typography variant="descriptionB">descriptionB</Typography>
          </ListItem>
          <ListItem>
            <Typography variant="number1">number1</Typography>
            <Typography variant="number1B">number1B</Typography>
            <Typography variant="number2">number2</Typography>
            <Typography variant="number2B">number2B</Typography>
            <Typography variant="number3">number3</Typography>
            <Typography variant="number3B">number3B</Typography>
            <Typography variant="number3ST">number3ST</Typography>
            <Typography variant="number4">number4</Typography>
            <Typography variant="number4B">number4B</Typography>
            <Typography variant="number4ST">number4ST</Typography>
            <Typography variant="number5">number5</Typography>
            <Typography variant="number5B">number5B</Typography>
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
            <SecondaryOutlineColorBtn disabled>인기경품 순위 보러가기</SecondaryOutlineColorBtn>
            <SecondaryOutlineBlackBtn>2024년 01월</SecondaryOutlineBlackBtn>
            <SecondaryOutlineBlackBtn disabled>2024년 01월</SecondaryOutlineBlackBtn>
            <SecondaryOutlineGrayBtn>프로필관리</SecondaryOutlineGrayBtn>
            <SecondaryOutlineGrayBtn disabled>프로필관리</SecondaryOutlineGrayBtn>
            <SecondarySubFilledBtn>임시저장</SecondarySubFilledBtn>
            <SecondarySubFilledBtn disabled>임시저장</SecondarySubFilledBtn>
          </ListItem>
        </List>
        <List>
          secondarySub
          <ListItem>
            <ShareBtn />
            <BackBtn />
            <MoreBtn />
            <CloseBtn />
            <WriteBtn />
          </ListItem>
        </List>
      </Section>
    </div>
  );
};
export default DesignSystem;
