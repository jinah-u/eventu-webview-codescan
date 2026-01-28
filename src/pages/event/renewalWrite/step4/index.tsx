import EventUTypography from '../../../../components/typography/EventUTypography';
import { Controller } from 'react-hook-form';
import { EventUBtn, EventUField, EventUInput, EventUTextarea } from '../../../../components';
import { banWordApiSchema } from '../schema';
import {
  ChipTextWrap,
  FooterContainer,
  LabelWrap,
  Step4,
  StepProgressBar,
  TitleContainer,
} from '../event.write.style';
import EventUChip from '../../../../components/chips/EventUChip';
import { ValidationError } from 'yup';
import imgCoin from '../../../../assets/images/pages/event/img_coin.png';
import useEventWriteStep4 from '../hook/useEventWriteStep4';

const EventWriteStep4 = () => {
  const {
    msgService,
    isNew,
    isButtonEnabled,
    navigate,
    handleSubmit,
    control,
    hintInputRef,
    eventContentRef,
    isKeyboardVisible,
    setIsKeyboardVisible,
    trigger,
    setError,
  } = useEventWriteStep4();

  const renderButton = () => {
    return isNew ? (
      <EventUBtn buttontype="primaryFilled" type="submit" disabled={!isButtonEnabled} fullWidth>
        완료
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
        <EventUBtn buttontype="primaryFilled" type="submit" disabled={!isButtonEnabled} fullWidth>
          완료
        </EventUBtn>
      </>
    );
  };

  return (
    <form onSubmit={handleSubmit}>
      <TitleContainer>
        <EventUTypography typographyKey="subHeadingB">
          이벤트에 대한 설명이 있나요?
        </EventUTypography>
        <EventUTypography typographyKey="subHeadingB" colorKey="brand50">
          참여방법/정답
          <EventUTypography typographyKey="subHeadingB" inline>
            이 있다면
          </EventUTypography>
        </EventUTypography>
        <ChipTextWrap>
          <EventUTypography typographyKey="subHeadingB">입력해 주세요</EventUTypography>
          <EventUChip
            chiptype="outlinedPoint"
            label={
              <LabelWrap>
                <img src={imgCoin} alt="" width={18} />
                +20P
              </LabelWrap>
            }
          />
        </ChipTextWrap>
      </TitleContainer>
      <Step4.InputContainer>
        <Controller
          name="eventHint"
          control={control}
          render={({ field, fieldState: { error } }) => (
            <EventUField light descLeft={error?.message} error={!!error}>
              <EventUInput
                {...field}
                ref={hintInputRef}
                placeholder="정답을 입력해 주세요 (선택 사항)"
                error={!!error}
                maxLength={30}
                onKeyDown={e => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    eventContentRef.current?.focus();
                  }
                }}
              />
            </EventUField>
          )}
        />
        <Controller
          name="eventContent"
          control={control}
          render={({ field: { value, onBlur, ...field }, fieldState: { error } }) => (
            <EventUField
              light
              descLeft={error?.message}
              error={!!error}
              descRight={`${value ? value.length : 0}/${500}`}>
              <EventUTextarea
                {...field}
                ref={eventContentRef}
                placeholder={`이벤트 설명/참여 방법을 간단하게 입력해 주세요. 텍스트 복사/붙여넣기도 가능해요!\n\n잘못된 허위 정보, 게시글 정책의 위반되는 내용의 게시글은 제한될 수 있어요.`}
                minRows={6}
                value={value}
                error={!!error}
                maxLength={500}
                onFocus={() => {
                  setIsKeyboardVisible(true);
                }}
                onBlur={async () => {
                  await trigger('eventContent'); // 포커스 아웃 시 유효성 검사 트리거
                  setIsKeyboardVisible(false);
                  try {
                    await banWordApiSchema.validate(value);
                  } catch (error) {
                    if (error instanceof ValidationError) {
                      setError('eventContent', { type: error.type, message: error.message });
                    }
                  }
                }}
              />
            </EventUField>
          )}
        />
      </Step4.InputContainer>
      <Step4.Lifter
        extraHeight={msgService.platform.os === 'android' && isKeyboardVisible ? 250 : 50}
      />
      <StepProgressBar variant="determinate" value={100} />
      <FooterContainer>{renderButton()}</FooterContainer>
    </form>
  );
};

export default EventWriteStep4;
