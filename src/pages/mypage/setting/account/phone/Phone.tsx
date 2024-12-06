import { Container, styled } from '@mui/material';
import { EventUBtn, EventUField, EventUInput } from 'components';
import { useForm } from 'react-hook-form';
import { useCheckSession, useRequestPassPhone } from 'queries/useMemberQuery';
import { useEffect, useState } from 'react';
import { eventUColor } from '../../../../../constants/colors';
import { PostMessageService } from '../../../../../services';
import { useModal, usePostMessage } from '../../../../../hooks';
import useLock from '../../../../../hooks/useLock.hook';

const InputPhone = styled(EventUInput)`
  &:disabled {
      color: ${eventUColor.black90};
      opacity: 1.0;
  },     
`;

const PhoneForm = styled('form')`
  display: flex;
  padding: 20px 20px 20px 20px;
  height: 100vh;
  flex-direction: column;
  justify-content: space-between;
`;

interface AccountPhoneForm {
  phoneNum: string;
}

const AccountPhone = () => {
  const messageService = new PostMessageService();
  const { logAnalyticsEvent } = usePostMessage(messageService);
  const [isCheck, setIsCheck] = useState(true);
  const { data, isLoading } = useCheckSession(isCheck);
  const passPhone = useRequestPassPhone();
  const { openAlert } = useModal(messageService);
  const {
    setValue,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AccountPhoneForm>({
    mode: 'onBlur',
  });

  const addHyphen = (str: string | null | undefined): string => {
    if (!str) {
      return '';
    }
    const regex = /^(\d{0,3})(\S{0,4})(\d{0,4})$/;
    return str.replace(regex, (_, $1, $2, $3) => [$1, $2, $3].join('-'));
  };
  const { lock, activeLock } = useLock();

  const onSubmit = async (data: AccountPhoneForm) => {
    if (lock) return;
    activeLock();
    setIsCheck(false);
    passPhone.mutateAsync().then(response => {
      messageService.postMessage({
        type: 'pass-phone',
        payload: {
          openUrl: response.result.openUrl,
          uuid: response.result.uuid,
        },
      });
    });
  };

  useEffect(() => {
    data?.result && setValue('phoneNum', addHyphen(data.result.phoneNum));
  }, [isLoading, data]);

  useEffect(() => {
    const listener = async (e: any) => {
      const passResponse = e as CustomEvent<{ isSuccess: boolean }>;
      //firebase analytics 설정-계정관리 휴대폰변경완료 팝업 발생시
      logAnalyticsEvent({ eventName: 'settings_view_numchangecomplete_popup' });

      let msg = '휴대폰번호 변경이 완료되었어요';
      if (!passResponse.detail.isSuccess) {
        msg = '본인인증이 실패 되었어요.';
      }
      if (messageService.isWebView) {
        await openAlert({
          title: [],
          description: [
            {
              content: msg,
              fontSize: '18px',
              color: eventUColor.black90,
              fontFamily: 'Noto Sans KR',
              fontWeight: '700',
            },
          ],
          btns: [{ title: '확인', btnType: 'primaryFilled' }],
        });
      } else {
        alert(msg);
      }

      setIsCheck(true);
    };

    window.eventTarget.addEventListener('pass-phone', listener);

    return () => {
      return window.eventTarget.removeEventListener('pass-phone', listener);
    };
  }, []);

  return (
    <Container fixed>
      <PhoneForm onSubmit={handleSubmit(onSubmit)}>
        <EventUField
          title="휴대폰번호"
          descTop="현재 계정 내 등록된 휴대폰 번호에요. 해당 번호로 이벤트 안내 및 경품이 발송되니 확인해주세요."
          descLeft={errors.phoneNum?.message}
          error={!!errors.phoneNum}>
          <InputPhone
            {...register('phoneNum', {
              required: '휴대폰 번호를 입력',
            })}
            disabled
            placeholder="휴대폰 번호 입력"
            error={!!errors.phoneNum}
          />
        </EventUField>
        <EventUBtn fullWidth buttontype="primaryFilled" type="submit">
          번호 변경하기
        </EventUBtn>
      </PhoneForm>
    </Container>
  );
};

export default AccountPhone;
