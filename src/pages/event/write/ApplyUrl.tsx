import { EventUBtn, EventUField, EventUInput, EventUTypography } from 'components';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { Event } from 'types/event';
import { ReactComponent as ShieldIcon } from 'assets/images/pages/shield_checked.svg';
import { ReactComponent as InfoIcon } from 'assets/icons/ico_info.svg';
import * as Container from './component/Container';
import { applyUrlFormDefaultValues } from 'constants/eventWrite';
import { applyUrlApiSchema, applyUrlFormSchema } from './formValidator';
import { useState } from 'react';
import { Collapse } from '@mui/material';
import ApplyUrlInfoBanner from './component/banner/ApplyUrlInfoBanner';
import { eventUColor } from 'constants/colors';
import { ValidationError } from 'yup';
import { snackbarStore } from 'stores';
import { useLocation } from 'react-router-dom';
import { useRoute } from 'hooks';

/**
 * 이벤트 응모 URL 검사 페이지
 */
const EventWriteApplyUrlPage = () => {
  const navigate = useRoute();
  const location = useLocation();
  const { openToSnackbar } = snackbarStore();

  const detailFormValues: Event.Write.DetailFormValues = location.state?.detailFormValues;

  const [isInfoBannerHidden, setIsInfoBannerHidden] = useState<boolean>(true);
  const { control, handleSubmit, setError, setFocus } = useForm<Event.Write.ApplyUrlFormValues>({
    resolver: yupResolver(applyUrlFormSchema),
    mode: 'onSubmit',
    reValidateMode: 'onChange',
    defaultValues: { ...applyUrlFormDefaultValues },
  });

  // yup validate 성공 시
  const onFormValid = async ({ eventApplyUrl }: Event.Write.ApplyUrlFormValues) => {
    try {
      // 중복 확인
      await applyUrlApiSchema.validate(eventApplyUrl);

      // 작성 상세(step) 페이지로 이동
      navigate({
        pathname: 'eventRegisterDetail',
        option: {
          pathParams: { eventId: 0 },
          state: { detailFormValues: { ...detailFormValues, eventApplyUrl } },
        },
      });
    } catch (ex) {
      if (ex instanceof ValidationError) {
        setError('eventApplyUrl', { message: ex.message });
      } else throw ex;
    }
  };

  // yup validate 실패 시
  const onFormInvalid = (invalidFields: unknown) => {
    openToSnackbar('필수 항목을 확인해주세요');
    const firstField = Object.keys(invalidFields as object)[0];
    setFocus(firstField as keyof Event.Write.ApplyUrlFormValues);
  };

  const sanitizeApplyUrl = (value: string, callback: (e: any) => any) => {
    let newValue = value;
    newValue = newValue.replaceAll(' ', '');

    if (newValue.startsWith('http://http://'))
      newValue = newValue.replace('http://http://', 'http://');
    if (newValue.startsWith('http://https://'))
      newValue = newValue.replace('http://https://', 'https://');
    if (newValue.startsWith('https://http://'))
      newValue = newValue.replace('https://http://', 'http://');
    if (newValue.startsWith('https://https://'))
      newValue = newValue.replace('https://https://', 'https://');

    callback(newValue);
  };

  const handleClickInfo = () => setIsInfoBannerHidden(false);
  const handleClickInfoClose = () => setIsInfoBannerHidden(true);

  return (
    <Container.ApplyUrlPageContainer>
      <form onSubmit={handleSubmit(onFormValid, onFormInvalid)}>
        <Container.FormContentContainer>
          <div style={{ marginTop: 74, textAlign: 'center' }}>
            <ShieldIcon />
          </div>
          <div style={{ marginTop: 32, textAlign: 'center' }}>
            <div
              style={{ display: 'flex', gap: 6, alignItems: 'center', justifyContent: 'center' }}>
              <EventUTypography typographyKey="subHeadingB" colorKey="black90">
                이벤트 중복 확인
              </EventUTypography>
              <InfoIcon onClick={handleClickInfo} />
            </div>
            <EventUTypography typographyKey="body2" colorKey="black80">
              공유하고 싶은 이벤트 URL 주소를 입력해주세요
            </EventUTypography>
          </div>
          <div style={{ marginTop: 22 }}>
            <Controller
              name="eventApplyUrl"
              control={control}
              render={({ field: { value, onChange, ...field }, fieldState: { error } }) => (
                <EventUField descLeft={error?.message} error={!!error}>
                  <EventUInput
                    style={{
                      color: value?.match(/^http(s)?:\/\/$/)
                        ? eventUColor.black40
                        : eventUColor.black100,
                    }}
                    value={value}
                    onChange={e => sanitizeApplyUrl(e.target.value, onChange)}
                    error={!!error}
                    {...field}
                  />
                </EventUField>
              )}
            />
          </div>
          <div style={{ marginTop: 20 }}>
            <Collapse in={!isInfoBannerHidden}>
              <ApplyUrlInfoBanner onClickClose={handleClickInfoClose} />
            </Collapse>
          </div>
        </Container.FormContentContainer>
        <Container.FooterContainer>
          <EventUBtn type="submit" buttontype="primaryFilled" fullWidth>
            다음
          </EventUBtn>
        </Container.FooterContainer>
      </form>
    </Container.ApplyUrlPageContainer>
  );
};

export default EventWriteApplyUrlPage;
