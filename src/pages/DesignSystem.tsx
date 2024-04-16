import { Divider, List, ListItem, Snackbar } from '@mui/material';
import { ReactComponent as Bubble } from 'assets/icons/apply_tooltip.svg';
import { ReactComponent as CloseIcon } from 'assets/icons/secondary_ico_close.svg';
import { ReactComponent as Back } from 'assets/icons/secondary_ico_left_arrow.svg';
import { ReactComponent as MoreIcon } from 'assets/icons/secondary_ico_more.svg';
import { ReactComponent as ShareIcon } from 'assets/icons/secondary_ico_share.svg';
import { ReactComponent as WriteIcon } from 'assets/icons/secondary_ico_write.svg';
import Footer from 'components/Footer';
import Section from 'components/Section';
import EventUBtn, { BasicBtn } from 'components/buttons/BasicBtn';
import EventUIconBtn from 'components/buttons/EventUIconBtn';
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
import EventUTypography from 'components/typography/EventUTypography';
import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import useSnackbarStore from 'stores/useSnackbarStore';
import dateTimeUtils from 'utils/dateTimeUtils';
import EventUSwitch from 'components/switch/EventUSwitch';
import ExplainFooter from 'components/footer/ExplainFooter';
import explainFooterText from 'assets/texts/explainFooterText.json';
import MessageTooltip from 'components/tooltips/MessageTooltip';
import useMessageTooltipStore from 'stores/useMessageTooltipStore';
import PointCard from 'components/cards/PointCard';
import SearchInput from './search/component/SearchInput';
import OneClickEventCard from 'components/cards/OneClickEventCard';
import BellIcon from 'assets/icons/BellIcon';
import MagazineCard from 'components/cards/MagazineCard';
import BubbleTooltip from '../components/tooltips/BubbleTooltip';
import InputWithBtn from '../components/forms/InputWithBtn';

const DesignSystem = () => {
  const { openToSnackbar, onClose, open: snackbar, message: snackbarMsg } = useSnackbarStore();
  const msgTooltipState = useMessageTooltipStore();
  const { openToMessageTooltip } = msgTooltipState;
  const [tooltip, setTooltip] = useState(false);
  const [errMsg, setErrMsg] = useState('');
  const [keyword, setKeyword] = useState('');
  const handleDelete = () => setKeyword('');
  const handleErr = () => {
    if (errMsg !== '') {
      setErrMsg('');
    } else {
      setErrMsg('에러메시지');
    }
  };
  useEffect(() => {}, []);
  return (
    <Section fixed>
      <Section>
        <List>
          <ListItem>
            <MagazineCard
              title={'콘텐츠 명'}
              prizes={[
                { title: '스타벅스' },
                { title: '메가커피' },
                { title: '이디야' },
                { title: '커피빈' },
              ]}
            />
          </ListItem>
          <ListItem>
            <OneClickEventCard
              endDt={dayjs().add(12, 'days').add(23, 'hours').add(29, 'minutes').add(31, 'seconds')}
              eventNm={'원클릭 이벤트'}
            />
          </ListItem>
          <ListItem>
            <PointCard
              title={'포인트 카드 타이틀'}
              nesesaryPoint={50}
              numberOfApplied={10}
              numberOfWinners={50}
              endDt={dayjs().add(7, 'day')}
              description={'포인트 카드 설명'}
              onClick={() => alert('point card click')}
            />
          </ListItem>

          <ListItem>
            <PointCard
              title={'포인트 카드 타이틀'}
              nesesaryPoint={50}
              numberOfApplied={10}
              numberOfWinners={0}
              endDt={dayjs().add(7, 'hour')}
              description={'포인트 카드 설명'}
              onClick={() => alert('point card click')}
            />
          </ListItem>
          <ListItem>
            <EventCard
              eventContent={'이벤트 내용'}
              paticipants={201}
              eventNm={'이벤트 제목'}
              eventEndDt={dayjs().add(7, 'days')}
              eventApplyType={0}
              prizeList={['prize1', 'prize2']}
              onClick={() => alert('event card click')}
            />
          </ListItem>

          <ListItem>
            <EventCard
              eventContent={'이벤트 내용'}
              paticipants={201}
              eventNm={'이벤트 제목'}
              eventEndDt={dayjs().add(7, 'hour')}
              eventApplyType={0}
              prizeList={['prize1', 'prize2']}
              onClick={() => alert('event card click')}
            />
          </ListItem>
        </List>
        <List>
          <ListItem>
            <SearchInput
              placeholder="이벤트/상품을 검색하세요!"
              value={keyword}
              onChange={e => setKeyword(e.target.value)}
              deleteBtnClick={handleDelete}
            />
          </ListItem>
          <ListItem>
            <EventUSwitch />
          </ListItem>
          <ListItem>
            <EventUChip chiptype="filled" label="filled chip" />
            <EventUChip chiptype="filled" label="filled chip" disabled />
          </ListItem>
          <ListItem>
            <EventUChip chiptype="outlined" label="outlined chip" />
            <EventUChip chiptype="outlined" label="outlined chip" disabled />
          </ListItem>
          <EventUBtn
            buttontype="primaryFilled"
            onClick={() => {
              openToMessageTooltip('message tooltip');
            }}>
            open message
          </EventUBtn>
          <ListItem>
            <MessageTooltip {...msgTooltipState} />
          </ListItem>
          <ListItem>
            <EventUBtn
              buttontype="primaryFilled"
              onClick={() => {
                openToSnackbar(
                  <div>
                    <div>[이벤트U] {dayjs().format('YYYY-MM-DD')}</div>
                    <div>마케팅 정보 수신 동의가 처리되었습니다.</div>
                  </div>,
                );
              }}>
              open toast
            </EventUBtn>
            <Snackbar open={snackbar} onClose={onClose} message={snackbarMsg} />
          </ListItem>
        </List>
        <List>
          textfields
          <ListItem>
            <EventUField
              title={'버튼 포함 컴포넌트'}
              descTop={'top'}
              descLeft={'left'}
              descRight={'right'}>
              <InputWithBtn
                btnComponent={
                  <EventUBtn
                    buttontype={'secondaryFilled'}
                    onClick={() => alert('click inner btn')}>
                    enable
                  </EventUBtn>
                }
              />
            </EventUField>
          </ListItem>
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
              descLeft="error message"
              error={errMsg !== ''}>
              <EventUInput placeholder="placeholder" error={errMsg !== ''} />
            </EventUField>
          </ListItem>
          <EventUBtn buttontype="secondaryFilled" onClick={() => handleErr()}>
            에러
          </EventUBtn>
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
            알림 설정중 <BellIcon disabled />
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
          <BubbleTooltip title={<Bubble />} placement="top" open={tooltip}>
            <BasicBtn
              buttontype="primaryOutline"
              variant="outlined"
              color="brand50"
              onClick={() => setTooltip(true)}>
              참여완료
            </BasicBtn>
          </BubbleTooltip>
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
      <ExplainFooter
        title={explainFooterText.attendance.title}
        contents={explainFooterText.attendance.contents}
      />
      <Footer />
    </Section>
  );
};
export default DesignSystem;
