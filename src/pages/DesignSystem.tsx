import { List, ListItem } from '@mui/material';
import BaseTypography from 'components/typography/BaseTypograpy';
import Section from '../components/Section';
import { BaseTextField } from '../components/textfields/TextFields';
import EventUBtn from 'components/buttons/BasicBtn';
import { ReactComponent as ShareIcon } from 'assets/icons/secondary_ico_share.svg';
import EventUIconBtn from 'components/buttons/BasicIconBtn';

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
      </Section>
      <Section>
        <List>
          <EventUBtn buttonType="primaryFilled">primary filled btn</EventUBtn>
          <EventUBtn buttonType="primaryFilled" disabled>
            primary filled btn
          </EventUBtn>
          <EventUBtn buttonType="primaryFilled">primary outline btn</EventUBtn>
          <EventUBtn buttonType="primaryOutline" disabled>
            primary outline btn
          </EventUBtn>
        </List>
        <List>
          <EventUBtn buttonType="secondaryOutlineBrand50">secondary btn</EventUBtn>
          <EventUBtn buttonType="secondaryOutlineBrand50" disabled>
            secondary btn
          </EventUBtn>
          <EventUBtn buttonType="secondaryOutlineBlack90">secondary btn</EventUBtn>
          <EventUBtn buttonType="secondaryOutlineBlack90" disabled>
            secondary btn
          </EventUBtn>
          <EventUBtn buttonType="secondaryFilled">secondary filled btn</EventUBtn>
          <EventUBtn buttonType="secondaryFilled" disabled>
            secondary filled btn
          </EventUBtn>
        </List>
        <List>
          <EventUIconBtn outline>
            <ShareIcon />
          </EventUIconBtn>
        </List>
      </Section>
      <Section>
        typograpy
        <List>
          <ListItem>
            <BaseTypography typographyKey="display1">display1</BaseTypography>
            <BaseTypography typographyKey="display2">display2</BaseTypography>
          </ListItem>
          <ListItem>
            <BaseTypography typographyKey="heading1">heading1</BaseTypography>
            <BaseTypography typographyKey="heading2">heading2</BaseTypography>
            <BaseTypography typographyKey="heading2B">heading2B</BaseTypography>
            <BaseTypography typographyKey="heading3">heading3</BaseTypography>
            <BaseTypography typographyKey="heading3B">heading3B</BaseTypography>
          </ListItem>
          <ListItem>
            <BaseTypography typographyKey="subHeading">subheading</BaseTypography>
            <BaseTypography typographyKey="subHeadingB">subheadingB</BaseTypography>
          </ListItem>
          <ListItem>
            <BaseTypography typographyKey="body1">body1</BaseTypography>
            <BaseTypography typographyKey="body1M">body1M</BaseTypography>
            <BaseTypography typographyKey="body1B">body1B</BaseTypography>
          </ListItem>
          <ListItem>
            <BaseTypography typographyKey="body2">body2</BaseTypography>
            <BaseTypography typographyKey="body2M">body2M</BaseTypography>
            <BaseTypography typographyKey="body2B">body2B</BaseTypography>
          </ListItem>
          <ListItem>
            <BaseTypography typographyKey="body3">body3</BaseTypography>
            <BaseTypography typographyKey="body3M">body3M</BaseTypography>
            <BaseTypography typographyKey="body3B">body3B</BaseTypography>
          </ListItem>
          <ListItem>
            <BaseTypography typographyKey="description">description</BaseTypography>
            <BaseTypography typographyKey="descriptionB">descriptionB</BaseTypography>
          </ListItem>
          <ListItem>
            <BaseTypography typographyKey="number1">number1</BaseTypography>
            <BaseTypography typographyKey="number1B">number1B</BaseTypography>
            <BaseTypography typographyKey="number2">number2</BaseTypography>
            <BaseTypography typographyKey="number2B">number2B</BaseTypography>
            <BaseTypography typographyKey="number3">number3</BaseTypography>
            <BaseTypography typographyKey="number3B">number3B</BaseTypography>
            <BaseTypography typographyKey="number3ST">number3ST</BaseTypography>
            <BaseTypography typographyKey="number4">number4</BaseTypography>
            <BaseTypography typographyKey="number4B">number4B</BaseTypography>
            <BaseTypography typographyKey="number4ST">number4ST</BaseTypography>
            <BaseTypography typographyKey="number5">number5</BaseTypography>
            <BaseTypography typographyKey="number5B">number5B</BaseTypography>
            <BaseTypography typographyKey="number5ST">number5ST</BaseTypography>
          </ListItem>
        </List>
      </Section>
      <Section>
        <List></List>
      </Section>
    </div>
  );
};
export default DesignSystem;
