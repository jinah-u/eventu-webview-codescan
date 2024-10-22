import { EventUBtn, EventUField, EventUInput } from 'components';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import Event from 'types/event';
import * as S from './ApplyUrl.style';
import { applyUrlFormDefaultValues } from 'constants/eventWrite';
import { applyUrlApiSchema, applyUrlFormSchema } from './schema';
import { useState } from 'react';
import { Box, Collapse } from '@mui/material';
import ApplyUrlInfoBanner from './component/banner/ApplyUrlInfoBanner';
import { eventUColor } from 'constants/colors';
import { snackbarStore } from 'stores';
import { ReactComponent as InfoIcon } from 'assets/icons/ico_info.svg';
import ShieldImgSrc from 'assets/images/list/shield_checked.png';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { useCheckSession } from 'queries/useMemberQuery';
import { useSearchParams } from 'react-router-dom';
import { parserUtils } from 'utils';

/**
 * 이벤트 응모 URL 검사 페이지
 */
const EventWriteApplyUrlPage = () => {
  // 로그인 여부 확인
  useCheckSession(true);

  const navigate = useCustomNavigate();
  const [searchParams] = useSearchParams();
  const { openToSnackbar } = snackbarStore();

  const initValues =
    parserUtils.decode<Event.Write.DetailFormValues>(searchParams.get('initValues')) || {};

  const [isInfoBannerHidden, setIsInfoBannerHidden] = useState<boolean>(true);
  const { control, handleSubmit, setError, clearErrors } = useForm<Event.Write.ApplyUrlFormValues>({
    resolver: yupResolver(applyUrlFormSchema),
    mode: 'onSubmit',
    reValidateMode: 'onSubmit',
    defaultValues: { ...applyUrlFormDefaultValues },
    shouldFocusError: false,
  });

  // yup validate 성공 시
  const onFormValid = ({ eventApplyUrl }: Event.Write.ApplyUrlFormValues) => {
    applyUrlApiSchema
      .validate(eventApplyUrl)
      .then(() => {
        navigate(
          `/event/0/register/detail?initValues=${parserUtils.encode({ ...initValues, eventApplyUrl })}`,
          {
            replace: true,
          },
        );
      })
      .catch(error => {
        setError('eventApplyUrl', { message: error.message });
      });
  };

  // yup validate 실패 시
  const onFormInvalid = () => {
    openToSnackbar('필수 항목을 확인해주세요');
  };

  const sanitizeApplyUrl = (value: string, callback: (e: unknown) => unknown) => {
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

  const handleClickInfoOpen = () => setIsInfoBannerHidden(false);
  const handleClickInfoClose = () => setIsInfoBannerHidden(true);

  return (
    <S.PageContainer>
      <form onSubmit={handleSubmit(onFormValid, onFormInvalid)}>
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
          <Box marginTop="22px">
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
                    onChange={ev => sanitizeApplyUrl(ev.target.value, onChange)}
                    onFocus={() => clearErrors('eventApplyUrl')}
                    error={!!error}
                  />
                </EventUField>
              )}
            />
          </Box>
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
