import { EventUBtn, EventUCheckbox, EventUField, EventUInput } from 'components';
import { Container, List, ListItem, styled } from '@mui/material';
import { eventUColor } from 'constants/colors';
// import DaumPost, { DaumResponse } from '../../daumPost/DaumPost';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { WinningAddress } from '../../../types/monthlyEvent';
import { useGetMyAddress, useRegisterWinningAddress } from '../../../queries/useMonthlyEventQuery';
import { useModal } from '../../../hooks';
import { PostMessageService } from '../../../services';
import { useCustomNavigate } from '../../../hooks/useCustomNavigate';

const CheckboxLabel = styled('span')({
  display: 'block',
  maxWidth: '100%',
  width: '100%',
});

const Highlight = styled('span')({
  color: eventUColor.blue50,
});

const ButtonWrapper = styled(Container)(({ theme }) => ({
  position: 'fixed',
  bottom: '0',
  padding: '4px 20px !important',
  width: '100%',
  backgroundColor: 'white',
}));

const PostNumFieldWrapper = styled('div')({
  display: 'flex',
  alignItems: 'flex-start',
  gap: '6px',
  alignSelf: 'stretch',
});

const OpenPostButton = styled(EventUBtn)({
  whiteSpace: 'nowrap',
  height: '56px',
  fontFamily: 'Noto Sans KR',
  fontSize: '16px',
  fontStyle: 'normal',
  fontWeight: 400,
  lineHeight: '24px',
});

const renderCheckboxLabel = () => (
  <CheckboxLabel>
    이벤트 경품 제공을 위한
    <Highlight> 제3자 정보제공 동의</Highlight>
  </CheckboxLabel>
);

interface WinningAddressForm extends WinningAddress {
  isTermsCheck: boolean;
}

const MonthlyEventAddress = () => {
  const messageService = new PostMessageService();
  const { data, isLoading } = useGetMyAddress();
  const registerAddress = useRegisterWinningAddress();
  const { openConfirm, openAlert } = useModal(messageService);
  const {
    setValue,
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<WinningAddressForm>({
    mode: 'onChange',
  });

  const onSubmit = async (data: WinningAddress) => {
    let confirm = false;
    if (messageService.isWebView) {
      confirm =
        (await openConfirm({
          title: [{ content: '당첨정보 입력을 완료하시겠어요?' }],
          description: [{ content: '당첨정보 입력기간까지만 정보 수정이 가능합니다.' }],
          btns: [
            { title: '취소', btnType: 'primaryOutline' },
            { title: '확인', btnType: 'primaryFilled' },
          ],
        })) === 'pressConfirm';
    } else {
      confirm = window.confirm('당첨정보 입력을 완료하시겠어요?');
    }

    if (confirm) {
      registerAddress
        .mutateAsync(data)
        .then(async response => {
          if (messageService.isWebView) {
            await openAlert({
              title: [{ content: '당첨 정보 입력 완료' }],
              description: [{ content: '당첨 정보 저장이 완료되었습니다.' }],
              btns: [{ title: '확인', btnType: 'primaryFilled' }],
            });
          } else {
            alert('당첨 정보 입력 완료');
          }
        })
        .catch(async reason => {
          const errorMsg = reason?.response.data.messages.at(0);
          if (messageService.isWebView) {
            await openAlert({
              title: [],
              description: [{ content: errorMsg, color: eventUColor.red50 }],
              btns: [{ title: '확인', btnType: 'primaryFilled' }],
            });
          } else {
            alert(errorMsg);
          }
        });
    }
  };

  const openDaumPost = () => {
    messageService.postMessage({ type: 'post-code', payload: {} });
    window.eventTarget.addEventListener(
      'post-code',
      e => {
        const address = e as CustomEvent<{ mainAddress: string; postNum: number }>;
        setValue('addressMain', address.detail.mainAddress);
        setValue('postNum', String(address.detail.postNum));
      },
      { once: true },
    );
  };

  useEffect(() => {
    if (!isLoading && !!data && !!data.result) {
      const { receiveNm, addressSub, addressMain, postNum, phoneNum } = data.result;
      setValue('receiveNm', receiveNm);
      setValue('phoneNum', phoneNum);
      setValue('addressSub', addressSub);
      setValue('addressMain', addressMain);
      setValue('postNum', postNum);
    }
  }, [isLoading, data]);

  return (
    <Container fixed>
      <form onSubmit={handleSubmit(onSubmit)}>
        <List>
          <ListItem>
            <EventUField
              title="수령인"
              descLeft={errors.receiveNm?.message}
              error={!!errors.receiveNm}>
              <EventUInput
                {...register('receiveNm', { required: '수령인을 입력해주세요.' })}
                placeholder="이름을 입력"
                error={!!errors.receiveNm}
              />
            </EventUField>
          </ListItem>
          <ListItem>
            <EventUField
              title="휴대폰 번호"
              descLeft={errors.phoneNum?.message}
              error={!!errors.phoneNum}>
              <EventUInput
                {...register('phoneNum', { required: '휴대폰번호를 입력해주세요.' })}
                placeholder="- 없이 휴대폰번호를 입력"
                error={!!errors.phoneNum}
              />
            </EventUField>
          </ListItem>
          <ListItem style={{ paddingBottom: 0 }}>
            <EventUField title="배송지" descLeft={errors.postNum?.message} error={!!errors.postNum}>
              <PostNumFieldWrapper>
                <EventUInput
                  {...register('postNum', { required: '우편번호를 입력해주세요.' })}
                  placeholder="우편번호 입력"
                  style={{ width: '100%' }}
                  error={!!errors.postNum}
                  disabled
                />
                <OpenPostButton buttontype="secondaryFilled" onClick={openDaumPost}>
                  주소검색
                </OpenPostButton>
              </PostNumFieldWrapper>
            </EventUField>
          </ListItem>
          <ListItem style={{ paddingBottom: 0, paddingTop: 0 }}>
            <EventUField descLeft={errors.addressMain?.message} error={!!errors.addressMain}>
              <EventUInput
                {...register('addressMain', { required: '주소를 입력해주세요.' })}
                placeholder="주소 입력"
                onClick={openDaumPost}
                error={!!errors.addressMain}
                disabled
              />
            </EventUField>
          </ListItem>
          <ListItem style={{ paddingBottom: 0, paddingTop: 0 }}>
            <EventUField descLeft={errors.addressSub?.message} error={!!errors.addressSub}>
              <EventUInput
                {...register('addressSub', { required: '세부 배송지를 입력해주세요.' })}
                error={!!errors.addressSub}
                placeholder="상세 주소 입력"
              />
            </EventUField>
          </ListItem>
          <ListItem>
            <EventUField descLeft={errors.isTermsCheck?.message} error={!!errors.isTermsCheck}>
              <EventUCheckbox
                label={renderCheckboxLabel()}
                {...register('isTermsCheck', { required: '제3자 정보제공 동의해주세요.' })}
              />
            </EventUField>
          </ListItem>
          <ButtonWrapper fixed>
            <EventUBtn fullWidth buttontype="primaryFilled" type="submit" disabled={!isValid}>
              완료
            </EventUBtn>
          </ButtonWrapper>
        </List>
      </form>
    </Container>
  );
};

export default MonthlyEventAddress;
