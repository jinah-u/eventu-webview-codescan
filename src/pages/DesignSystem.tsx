import { Card, Divider, List, ListItem, Snackbar, Tooltip } from '@mui/material';
import { ReactComponent as Bubble } from 'assets/icons/apply_tooltip.svg';
import { ReactComponent as BellIcon } from 'assets/icons/secondary_ico_bell.svg';
import { ReactComponent as CloseIcon } from 'assets/icons/secondary_ico_close.svg';
import { ReactComponent as Back } from 'assets/icons/secondary_ico_left_arrow.svg';
import { ReactComponent as MoreIcon } from 'assets/icons/secondary_ico_more.svg';
import { ReactComponent as ShareIcon } from 'assets/icons/secondary_ico_share.svg';
import { ReactComponent as WriteIcon } from 'assets/icons/secondary_ico_write.svg';
import Footer from 'components/Footer';
import Section from 'components/Section';
import EventUBtn, { BasicBtn } from 'components/buttons/BasicBtn';
import EventUIconBtn from 'components/buttons/BasicIconBtn';
import EventCard from 'components/cards/EventCard';
import EventUCheckbox from 'components/checkbox/EventUCheckbox';
import EventUChip from 'components/chips/EventUChip';
import EventUDatePicker from 'components/forms/EventUDatePicker';
import EventUField from 'components/forms/EventUField';
import EventUInput from 'components/forms/EventUInput';
import EventUSelect from 'components/forms/EventUSelect';
import EventUList from 'components/lists/EventUList';
import PointProgressBar from 'components/progressBar/PointProgressBar';
import ProgressBar from 'components/progressBar/ProgressBar';
import EventURadio from 'components/radioGroup/EventURadio';
import EventURadioGroup from 'components/radioGroup/EventURadioGroup';
import EventUTypography from 'components/typography/BasicTypograpy';
import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import useSnackbarStore from 'stores/useSnackbarStore';
import dateTimeUtils from 'utils/dateTimeUtils';
import card from 'assets/images/card/default_event_card.png';
import EventUSwitch from 'components/switch/EventUSwitch';

const DesignSystem = () => {
  const { openToSnackbar, onClose, open: snackbar, message: snackbarMsg } = useSnackbarStore();
  const [tooltip, setTooltip] = useState(false);
  useEffect(() => {}, []);
  return (
    <Section fixed>
      <Section>
        <List>
          <ListItem>
            <EventUSwitch />
          </ListItem>
          <ListItem>
            <EventUChip chiptype="filled" label="filled chip" />
            <EventUChip chiptype="filled" label="filled chip" disabled />
            <EventUChip chiptype="outlined" label="outlined chip" />
            <EventUChip chiptype="outlined" label="outlined chip" disabled />
          </ListItem>
          <ListItem>
            <EventUBtn
              buttontype="primaryFilled"
              onClick={() => {
                openToSnackbar(prompt('스낵바에 띄울 메시지를 입력해주세요') ?? '스낵바 메시지');
              }}>
              open toast
            </EventUBtn>
            <Snackbar open={snackbar} onClose={onClose} message={snackbarMsg} />
          </ListItem>
        </List>
        <List>
          <ListItem>
            <EventCard
              image={card}
              eventContent={'이벤트 내용'}
              paticipants={201}
              eventNm={'이벤트 제목'}
              eventEndDt={dayjs().add(7, 'days').format('YYYY-MM-DD')}
              eventApplyType={0}
              prizeList={['prize1', 'prize2']}
            />
          </ListItem>
        </List>
        <List>
          textfields
          <ListItem>
            <EventUField
              title={'기본상태'}
              descTop="description top"
              descLeft="description left"
              descRight="description right">
              <EventUInput placeholder="placeholder" />
            </EventUField>
          </ListItem>
          <ListItem>
            <EventUField
              title={'유효성검사 오류발생'}
              descTop="description top"
              descLeft="description left"
              descRight="description right"
              error>
              <EventUInput placeholder="placeholder" error />
            </EventUField>
          </ListItem>
          <ListItem>
            <EventUField
              title={'유효성검사 통과'}
              descTop="description top"
              descLeft="description left"
              descRight="description right"
              correct>
              <EventUInput placeholder="placeholder" />
            </EventUField>
          </ListItem>
          <ListItem>
            <EventUField
              title={'커스텀 셀렉트 컴포넌트'}
              descTop="description top"
              descLeft="description left"
              descRight="description right">
              <EventUSelect onClick={() => alert('select click')} placeholder="placeholder" />
            </EventUField>
          </ListItem>
          <ListItem>
            <EventUField
              title={'DatePicker 컴포넌트'}
              descTop="description top"
              descLeft="description left"
              descRight="description right">
              <EventUDatePicker
                onClick={() => alert('date picker click')}
                placeholder={dateTimeUtils.toDayYYYYMMDD()}
              />
            </EventUField>
          </ListItem>
        </List>
        <Divider />
        list - eventList
        <EventUList listType="eventList">
          <EventUBtn buttontype="primaryFilled">primary filled btn</EventUBtn>
          <EventUBtn buttontype="primaryFilled" disabled>
            primary filled btn
          </EventUBtn>
          <EventUBtn buttontype="primaryOutline">primary outline btn</EventUBtn>
          <EventUBtn buttontype="primaryOutline" disabled>
            primary outline btn
          </EventUBtn>
        </EventUList>
        <Divider />
        list - storyKeywordList
        <EventUList listType="eventList">
          <EventUBtn buttontype="secondaryOutlineBrand50">secondary btn</EventUBtn>
          <EventUBtn buttontype="secondaryOutlineBrand50" disabled>
            secondary btn
          </EventUBtn>
          <EventUBtn buttontype="secondaryOutlineBlack90">
            알림 설정중
            <BellIcon />
          </EventUBtn>
          <EventUBtn buttontype="secondaryOutlineBlack90" disabled>
            알림 설정중 <BellIcon />
          </EventUBtn>
          <EventUBtn buttontype="secondaryFilled">secondary filled btn</EventUBtn>
          <EventUBtn buttontype="secondaryFilled" disabled>
            secondary filled btn
          </EventUBtn>
          <EventUBtn buttontype="secondaryOutlineGray">
            <EventUTypography typographyKey="body3" colorKey="brand50">
              커피{' '}
            </EventUTypography>
            검색결과 더보기
          </EventUBtn>
        </EventUList>
      </Section>
      <Divider />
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
      <Divider />
      <Section>
        <EventUList listType="storyKeywordList">
          <EventUCheckbox label="enable" />
          <EventUCheckbox label="disabled" disabled />
        </EventUList>
        <EventUList listType="storyKeywordList">
          <Tooltip title={<Bubble />} placement="top" open={tooltip}>
            <BasicBtn
              buttontype="primaryOutline"
              variant="outlined"
              color="brand50"
              onClick={() => setTooltip(true)}>
              참여완료
            </BasicBtn>
          </Tooltip>
        </EventUList>
      </Section>
      <Section>
        <EventUList listType="eventList">
          <ProgressBar variant="indeterminate" />
          <PointProgressBar currentPoint={0} prevLvPoint={0} nextLvPoint={100000} />
          <PointProgressBar currentPoint={25000} prevLvPoint={0} nextLvPoint={100000} />
          <PointProgressBar currentPoint={50000} prevLvPoint={0} nextLvPoint={100000} />
          <PointProgressBar currentPoint={75000} prevLvPoint={0} nextLvPoint={100000} />
          <PointProgressBar currentPoint={100000} prevLvPoint={0} nextLvPoint={100000} />
        </EventUList>
      </Section>
      <Section>
        <EventURadioGroup>
          <EventURadio label={'이벤트'} value={'event'} />
          <EventURadio label={'혜택'} value={'benefit'} />
          <EventURadio label={'오늘의 미션'} value={'mission'} />
          <EventURadio label={'취소'} value={'cancel'} disabled />
        </EventURadioGroup>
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
          </ListItem>
          <ListItem>
            <EventUTypography typographyKey="heading2">heading2</EventUTypography>
            <EventUTypography typographyKey="heading2B">heading2B</EventUTypography>
          </ListItem>
          <ListItem>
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
          </ListItem>
          <ListItem>
            <EventUTypography typographyKey="number3">number3</EventUTypography>
            <EventUTypography typographyKey="number3B">number3B</EventUTypography>
            <EventUTypography typographyKey="number3ST">number3ST</EventUTypography>
          </ListItem>
          <ListItem>
            <EventUTypography typographyKey="number4">number4</EventUTypography>
            <EventUTypography typographyKey="number4B">number4B</EventUTypography>
            <EventUTypography typographyKey="number4ST">number4ST</EventUTypography>
          </ListItem>
          <ListItem>
            <EventUTypography typographyKey="number5">number5</EventUTypography>
            <EventUTypography typographyKey="number5B">number5B</EventUTypography>
            <EventUTypography typographyKey="number5ST">number5ST</EventUTypography>
          </ListItem>
        </List>
      </Section>
      <Footer />
    </Section>
  );
};
export default DesignSystem;
