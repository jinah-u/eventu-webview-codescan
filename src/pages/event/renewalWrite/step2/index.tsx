import EventUTypography from '../../../../components/typography/EventUTypography';
import {
  EventUBtn,
  EventUChip,
  EventUField,
  EventUInput,
  EventUSelect,
} from '../../../../components';
import { Controller } from 'react-hook-form';
import {
  ChipTextWrap,
  FooterContainer,
  StepProgressBar,
  TitleContainer,
  PageContainer,
  LabelWrap,
  Step2,
} from '../event.write.style';
import imgCoin from '../../../../assets/images/pages/event/img_coin.png';
import icoClose from 'assets/icons/ico_close_circle.png';
import useEventWriteStep2 from '../hook/useEventWriteStep2';

const EventWriteStep2 = () => {
  const {
    isNew,
    eventApplyTypeId,
    errors,
    applyTypes,
    navigate,
    handleSubmit,
    handleDateRangeClick,
    handleAnnouncementDateClick,
    control,
    setValue,
    dateFormat,
    dateFormatYYYYMMDD,
    openSelectEventApplyTypeId,
  } = useEventWriteStep2();

  const renderButton = () => {
    return isNew ? (
      <EventUBtn buttontype="primaryFilled" type="submit" fullWidth disabled={!eventApplyTypeId}>
        다음
      </EventUBtn>
    ) : (
      <>
        <EventUBtn
          buttontype="primaryFilled2"
          fullWidth
          onClick={() => {
            navigate(-1);
          }}>
          이전
        </EventUBtn>
        <EventUBtn buttontype="primaryFilled" type="submit" fullWidth disabled={!eventApplyTypeId}>
          다음
        </EventUBtn>
      </>
    );
  };

  return (
    <form onSubmit={handleSubmit}>
      <PageContainer>
        <TitleContainer>
          <EventUTypography typographyKey="subHeadingB">이벤트를 진행하는</EventUTypography>
          <ChipTextWrap>
            <EventUTypography typographyKey="subHeadingB" colorKey="brand50">
              응모방법
              <EventUTypography typographyKey="subHeadingB" inline>
                을 선택해주세요
              </EventUTypography>
            </EventUTypography>
            <EventUChip
              chiptype="outlinedPoint"
              label={
                <LabelWrap>
                  <img src={imgCoin} alt="" width={18} />
                  +10P
                </LabelWrap>
              }
            />
          </ChipTextWrap>
        </TitleContainer>
        <Step2.ItemWrapper>
          <Controller
            name="eventApplyTypeId"
            control={control}
            render={({ field: { value, ...field }, fieldState: { error } }) => (
              <EventUField light descLeft={error?.message} error={!!error}>
                <EventUSelect
                  {...field}
                  placeholder={applyTypes.find(type => type.value === value)?.label}
                  selected={!!value}
                  onClick={async () => {
                    const result = await openSelectEventApplyTypeId(applyTypes, value);
                    field.onChange(result);
                  }}
                  error={!!error}
                />
              </EventUField>
            )}
          />
        </Step2.ItemWrapper>
        <TitleContainer style={{ marginTop: '10px' }}>
          <ChipTextWrap>
            <EventUTypography typographyKey="subHeadingB" colorKey="brand50">
              이벤트 기간
              <EventUTypography typographyKey="subHeadingB" inline>
                을 선택해주세요
              </EventUTypography>
            </EventUTypography>
            <EventUChip
              chiptype="outlinedPoint"
              label={
                <LabelWrap>
                  <img src={imgCoin} alt="" width={18} />
                  +10P
                </LabelWrap>
              }
            />
          </ChipTextWrap>
        </TitleContainer>
        <Step2.ItemWrapper>
          <Step2.DateRangeContainer>
            <Controller
              name="eventDtRange.eventStartDt"
              control={control}
              render={({ field, fieldState }) => (
                <Step2.StyledFieldWrapper>
                  <EventUField light error={!!fieldState.error || !!errors.eventDtRange?.message}>
                    <Step2.StyledTypographyWrapper>
                      <EventUTypography typographyKey="body1B">시작일</EventUTypography>
                    </Step2.StyledTypographyWrapper>
                    <EventUInput
                      {...field}
                      readOnly
                      placeholder="날짜 선택"
                      value={dateFormat(field.value)}
                      onClick={handleDateRangeClick}
                      error={!!fieldState.error || !!errors.eventDtRange?.message}
                    />
                  </EventUField>
                </Step2.StyledFieldWrapper>
              )}
            />
            <div
              style={{
                paddingTop: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
              }}>
              <EventUTypography typographyKey="body1B">-</EventUTypography>
            </div>
            <Controller
              name="eventDtRange.eventEndDt"
              control={control}
              render={({ field, fieldState }) => (
                <Step2.StyledFieldWrapper>
                  <EventUField
                    light
                    error={!!fieldState.error || !!errors.eventDtRange?.message}
                    descLeft={errors.eventDtRange?.message}>
                    <Step2.StyledTypographyWrapper>
                      <EventUTypography typographyKey="body1B">종료일</EventUTypography>
                    </Step2.StyledTypographyWrapper>
                    <EventUInput
                      {...field}
                      readOnly
                      placeholder="날짜 선택"
                      value={dateFormat(field.value)}
                      onClick={handleDateRangeClick}
                      error={!!fieldState.error || !!errors.eventDtRange?.message}
                    />
                  </EventUField>
                </Step2.StyledFieldWrapper>
              )}
            />
          </Step2.DateRangeContainer>
        </Step2.ItemWrapper>
        <TitleContainer style={{ marginTop: '10px' }}>
          <EventUTypography typographyKey="body1B">당첨자 발표일자(선택)</EventUTypography>
        </TitleContainer>
        <Step2.ItemWrapper>
          <Controller
            name="eventAnnouncementDt"
            control={control}
            render={({ field, fieldState }) => (
              <EventUField light descLeft={fieldState.error?.message} error={!!fieldState.error}>
                <EventUInput
                  {...field}
                  readOnly
                  autoComplete="off"
                  placeholder="일정 선택"
                  value={dateFormatYYYYMMDD(field.value)}
                  onClick={handleAnnouncementDateClick}
                  error={!!fieldState.error}
                  endButton={field.value && <img src={icoClose} alt="" width={28} />}
                  onEndButtonClick={() => setValue('eventAnnouncementDt', '')}
                />
              </EventUField>
            )}
          />
        </Step2.ItemWrapper>
        <StepProgressBar variant="determinate" value={50} />
        <FooterContainer>{renderButton()}</FooterContainer>
      </PageContainer>
    </form>
  );
};

export default EventWriteStep2;
