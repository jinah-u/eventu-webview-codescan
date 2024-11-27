import { EventUBtn, EventUField, EventUInput } from 'components';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import Event from 'types/event';
import * as S from './ApplyUrl.style';
import { applyUrlFormDefaultValues } from 'constants/eventWrite';
import { applyUrlApiSchema, applyUrlFormSchema } from './schema';
import { useState } from 'react';
import { Box, Collapse } from '@mui/material';
import ApplyUrlInfoBanner from './component/banner/ApplyUrlInfoBanner';
import { eventUColor } from 'constants/colors';
import { ReactComponent as InfoIcon } from 'assets/icons/ico_info.svg';
import ShieldImgSrc from 'assets/images/list/shield_checked.png';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { useCheckSession } from 'queries/useMemberQuery';
import { useParams, useSearchParams } from 'react-router-dom';
import { parserUtils } from 'utils';
import { useObjectChangeObserver } from 'hooks/useObjectChangeObserver';
import React from 'react';
import { PostMessageService } from 'services';
import { usePostMessage } from 'hooks';
import { ValidationError } from 'yup';

/**
 * 이벤트 응모 URL 검사 페이지
 */
const EventWriteApplyUrlPage = () => {
  const msgService = new PostMessageService();
  const { logAnalyticsEvent } = usePostMessage(msgService);

  // 로그인 여부 확인
  useCheckSession(true);

  const navigate = useCustomNavigate();
  const [searchParams] = useSearchParams();
  const pathParams = useParams();
  const eventId = Number(pathParams.eventId) || 0;

  //firebase analytics 이벤트 글쓰기 화면 도달 시
  React.useEffect(() => {
    logAnalyticsEvent({ eventName: 'event_view_write' });
  }, []);

  const initValues =
    parserUtils.decode<Event.Write.DetailFormValues>(searchParams.get('initValues')) || {};

  const [isInfoBannerHidden, setIsInfoBannerHidden] = useState<boolean>(true);
  const { control, handleSubmit, setError, clearErrors } = useForm<Event.Write.ApplyUrlFormValues>({
    resolver: yupResolver(applyUrlFormSchema),
    mode: 'onSubmit',
    reValidateMode: 'onSubmit',
    defaultValues: { ...applyUrlFormDefaultValues, ...initValues },
    shouldFocusError: false,
  });
  const formValues = useWatch<Event.Write.ApplyUrlFormValues>({ control });
  useObjectChangeObserver(formValues, ({ changedFieldName }) => {
    clearErrors(changedFieldName);
  });

  // yup validate 성공 시
  const onFormValid = async ({ eventApplyUrl }: Event.Write.ApplyUrlFormValues) => {
    if (eventApplyUrl !== initValues.eventApplyUrl) {
      try {
        await applyUrlApiSchema.validate(eventApplyUrl);
      } catch (error) {
        if (!(error instanceof ValidationError)) {
          throw error;
        }
        if (error.type === 'network-error') {
          return;
        }
        return setError('eventApplyUrl', { message: '알 수 없는 오류가 발생했습니다' });
      }
    }

    navigate(
      `/event/${eventId}/write?initValues=${parserUtils.encode({ ...initValues, eventApplyUrl })}`,
      {
        replace: true,
      },
    );
  };

  const removeDuplicatedHttp = (url: string) =>
    url.replace(/^(https?:\/\/){1,}(https?:\/\/)/, '$2');

  const handleClickInfoOpen = () => setIsInfoBannerHidden(false);
  const handleClickInfoClose = () => setIsInfoBannerHidden(true);

  return (
    <S.PageContainer>
      <form onSubmit={handleSubmit(onFormValid)}>
        <S.FormContentContainer>
          <Box marginTop="74px">
            <img src={ShieldImgSrc} width={86} height={86} alt="체크 아이콘" />
          </Box>
          <Box marginTop="32px">
            <Box display="flex" gap="6px" alignItems="center" justifyContent="center">
              <S.Title>이벤트 중복 확인</S.Title>
              <InfoIcon onClick={handleClickInfoOpen} />
            </Box>
            <S.Desc>공유하고 싶은 이벤트 URL 주소를 입력해주세요</S.Desc>
          </Box>
          <S.FieldWrapper>
            <Controller
              name="eventApplyUrl"
              control={control}
              render={({ field: { value, onChange, ...field }, fieldState: { error } }) => (
                <EventUField descLeft={error?.message} error={!!error}>
                  <EventUInput
                    {...field}
                    style={{
                      color: value?.match(/^http(s)?:\/\/$/)
                        ? eventUColor.black40
                        : eventUColor.black100,
                    }}
                    value={value}
                    onChange={ev => {
                      const result = parserUtils.trimSpaces(removeDuplicatedHttp(ev.target.value));
                      onChange(result);
                    }}
                    error={!!error}
                  />
                </EventUField>
              )}
            />
          </S.FieldWrapper>
          <Box marginTop="20px">
            <Collapse in={!isInfoBannerHidden}>
              <ApplyUrlInfoBanner onClickClose={handleClickInfoClose} />
            </Collapse>
          </Box>
        </S.FormContentContainer>
        <S.FooterContainer>
          <EventUBtn type="submit" buttontype="primaryFilled" fullWidth>
            다음
          </EventUBtn>
        </S.FooterContainer>
      </form>
    </S.PageContainer>
  );
};

export default EventWriteApplyUrlPage;
