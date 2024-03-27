import { Divider, List, ListItem } from '@mui/material';
import EventUTypography from 'components/typography/BasicTypograpy';
import Section from 'components/Section';
import EventUBtn from 'components/buttons/BasicBtn';
import { ReactComponent as ShareIcon } from 'assets/icons/secondary_ico_share.svg';
import EventUIconBtn from 'components/buttons/BasicIconBtn';
import { ReactComponent as MoreIcon } from 'assets/icons/secondary_ico_more.svg';
import { ReactComponent as CloseIcon } from 'assets/icons/secondary_ico_close.svg';
import { ReactComponent as Back } from 'assets/icons/secondary_ico_left_arrow.svg';
import { ReactComponent as WriteIcon } from 'assets/icons/secondary_ico_write.svg';
import { ReactComponent as BellIcon } from 'assets/icons/secondary_ico_bell.svg';
import EventUInput from 'components/forms/EventUInput';
import EventUSelect from 'components/forms/EventUSelect';
import EventUList from 'components/lists/EventUList';

const DesignSystem = () => {
  return (
    <div>
      <Section>
        <List>
          textfields
          <ListItem>
            <EventUInput placeholder="placeholder" />
            <EventUInput placeholder="placeholder" value={'입력 시 상태'} />
            <EventUSelect placeholder="placeholder" />
            <EventUSelect placeholder="placeholder" selected />
          </ListItem>
        </List>
        list - eventList
        <EventUList listType="eventList">
          <EventUBtn buttonType="primaryFilled">primary filled btn</EventUBtn>
          <EventUBtn buttonType="primaryFilled" disabled>
            primary filled btn
          </EventUBtn>
          <EventUBtn buttonType="primaryOutline">primary outline btn</EventUBtn>
          <EventUBtn buttonType="primaryOutline" disabled>
            primary outline btn
          </EventUBtn>
        </EventUList>
        list - storyKeywordList
        <EventUList listType="storyKeywordList">
          <EventUBtn buttonType="secondaryOutlineBrand50">secondary btn</EventUBtn>
          <EventUBtn buttonType="secondaryOutlineBrand50" disabled>
            secondary btn
          </EventUBtn>
          <EventUBtn buttonType="secondaryOutlineBlack90">
            알림 설정중
            <BellIcon />
          </EventUBtn>
          <EventUBtn buttonType="secondaryOutlineBlack90" disabled>
            알림 설정중 <BellIcon />
          </EventUBtn>
          <EventUBtn buttonType="secondaryFilled">secondary filled btn</EventUBtn>
          <EventUBtn buttonType="secondaryFilled" disabled>
            secondary filled btn
          </EventUBtn>
          <Divider />
          <EventUBtn buttonType="secondaryOutlineGray">
            <EventUTypography typographyKey="body3" colorKey="brand50">
              커피{' '}
            </EventUTypography>
            검색결과 더보기
          </EventUBtn>
        </EventUList>
      </Section>
      <Section>
        <List>
          <EventUIconBtn outline>
            <ShareIcon />
          </EventUIconBtn>
          <EventUIconBtn>
            <Back />
          </EventUIconBtn>
          <EventUIconBtn>
            <MoreIcon />
          </EventUIconBtn>
          <EventUIconBtn>
            <CloseIcon />
          </EventUIconBtn>
          <EventUIconBtn>
            <WriteIcon />
          </EventUIconBtn>
        </List>
      </Section>
      <Section>
        typograpy
        <List>
          <ListItem>
            <EventUTypography typographyKey="display1">display1</EventUTypography>
            <EventUTypography typographyKey="display2">display2</EventUTypography>
          </ListItem>
          <ListItem>
            <EventUTypography typographyKey="heading1">heading1</EventUTypography>
            <EventUTypography typographyKey="heading2">heading2</EventUTypography>
            <EventUTypography typographyKey="heading2B">heading2B</EventUTypography>
            <EventUTypography typographyKey="heading3">heading3</EventUTypography>
            <EventUTypography typographyKey="heading3B">heading3B</EventUTypography>
          </ListItem>
          <ListItem>
            <EventUTypography typographyKey="subHeading">subheading</EventUTypography>
            <EventUTypography typographyKey="subHeadingB">subheadingB</EventUTypography>
          </ListItem>
          <ListItem>
            <EventUTypography typographyKey="body1">body1</EventUTypography>
            <EventUTypography typographyKey="body1M">body1M</EventUTypography>
            <EventUTypography typographyKey="body1B">body1B</EventUTypography>
          </ListItem>
          <ListItem>
            <EventUTypography typographyKey="body2">body2</EventUTypography>
            <EventUTypography typographyKey="body2M">body2M</EventUTypography>
            <EventUTypography typographyKey="body2B">body2B</EventUTypography>
          </ListItem>
          <ListItem>
            <EventUTypography typographyKey="body3">body3</EventUTypography>
            <EventUTypography typographyKey="body3M">body3M</EventUTypography>
            <EventUTypography typographyKey="body3B">body3B</EventUTypography>
          </ListItem>
          <ListItem>
            <EventUTypography typographyKey="description">description</EventUTypography>
            <EventUTypography typographyKey="descriptionB">descriptionB</EventUTypography>
          </ListItem>
          <ListItem>
            <EventUTypography typographyKey="number1">number1</EventUTypography>
            <EventUTypography typographyKey="number1B">number1B</EventUTypography>
            <EventUTypography typographyKey="number2">number2</EventUTypography>
            <EventUTypography typographyKey="number2B">number2B</EventUTypography>
            <EventUTypography typographyKey="number3">number3</EventUTypography>
            <EventUTypography typographyKey="number3B">number3B</EventUTypography>
            <EventUTypography typographyKey="number3ST">number3ST</EventUTypography>
            <EventUTypography typographyKey="number4">number4</EventUTypography>
            <EventUTypography typographyKey="number4B">number4B</EventUTypography>
            <EventUTypography typographyKey="number4ST">number4ST</EventUTypography>
            <EventUTypography typographyKey="number5">number5</EventUTypography>
            <EventUTypography typographyKey="number5B">number5B</EventUTypography>
            <EventUTypography typographyKey="number5ST">number5ST</EventUTypography>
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
