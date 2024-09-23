import { EventUBtn, EventUCheckbox, EventUField, EventUInput } from 'components';
import { Container, List, ListItem, styled } from '@mui/material';
import { eventUColor } from 'constants/colors';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { WinningAddress } from 'types/monthlyEvent';
import {
  useGetMyAddress,
  useGetMyEventAddress,
  useRegisterWinningAddress,
} from 'queries/useMonthlyEventQuery';
import { useModal } from 'hooks';
import { PostMessageService } from 'services';
import { useCustomNavigate } from '../../../hooks/useCustomNavigate';
import { useCustomLocation } from '../../../hooks/useCustomLocation';
import { useParams } from 'react-router-dom';
import { TERMS_CD } from '../../../constants/cs';
import { FixedBottomContainer } from 'components/containers/FixedBottomContainer';

const CheckboxLabel = styled('span')({
  display: 'block',
  maxWidth: '100%',
  width: '100%',
});

const Highlight = styled('span')({
  color: eventUColor.blue50,
});

const ButtonWrapper = styled(FixedBottomContainer)(({ theme }) => ({
  backgroundColor: theme.palette.white.main,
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

interface WinningAddressForm extends WinningAddress {
  isTermsCheck: boolean;
}

interface Params {
  applicantId: number;
}

interface Props {
  isEdit?: boolean;
}

const MonthlyEventAddress = ({ isEdit }: Props) => {
  const messageService = new PostMessageService();
  const navigate = useCustomNavigate();
  const { applicantId = 0 } = useParams() as unknown as Params;
  const { data: winingAddress } = useGetMyEventAddress(applicantId);
  const { data: myAddress, isLoading } = useGetMyAddress();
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
    data.applicantId = applicantId;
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
          messageService.postMessage({ type: 'close-page', payload: {} });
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

  const openTerms = (e: any) => {
    window.open(`/mypage/setting/terms/302002`); // FIXME 302003
    e.preventDefault();
  };

  const renderCheckboxLabel = () => (
    <CheckboxLabel>
      이벤트 경품 제공을 위한
      <Highlight onClick={openTerms}> 제3자 정보제공 동의</Highlight>
    </CheckboxLabel>
  );

  const handleMoveAddressEdit = () => {
    navigate(`/monthly-event/winning/address/${applicantId}/edit`);
  };

  useEffect(() => {
    if (!!winingAddress && !!winingAddress.result.postNum) {
      const { receiveNm, addressSub, addressMain, postNum, phoneNum } = winingAddress.result;
      setValue('receiveNm', receiveNm);
      setValue('phoneNum', phoneNum);
      setValue('addressSub', addressSub);
      setValue('addressMain', addressMain);
      setValue('postNum', postNum);
    } else if (!!myAddress && !!myAddress.result) {
      const { receiveNm, addressSub, addressMain, postNum, phoneNum } = myAddress.result;
      setValue('receiveNm', receiveNm);
      setValue('phoneNum', phoneNum);
      setValue('addressSub', addressSub);
      setValue('addressMain', addressMain);
      setValue('postNum', postNum);
    }
  }, [myAddress, winingAddress]);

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
                disabled={!isEdit}
              />
            </EventUField>
          </ListItem>
          <ListItem>
            <EventUField
              title="휴대폰 번호"
              descLeft={errors.phoneNum?.message}
              error={!!errors.phoneNum}>
              <EventUInput
                {...register('phoneNum', {
                  required: '휴대폰번호를 입력해주세요.',
                  pattern: {
                    value: /^[0-9]+$/,
                    message: '숫자만 입력 가능합니다.',
                  },
                })}
                placeholder="- 없이 휴대폰번호를 입력"
                error={!!errors.phoneNum}
                disabled={!isEdit}
              />
            </EventUField>
          </ListItem>
          <ListItem style={{ paddingBottom: 0 }}>
            <EventUField title="배송지" descLeft={errors.postNum?.message} error={!!errors.postNum}>
              {isEdit && (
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
              )}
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
                disabled={!isEdit}
                error={!!errors.addressSub}
                placeholder="상세 주소 입력"
              />
            </EventUField>
          </ListItem>
          {isEdit && (
            <ListItem>
              <EventUField descLeft={errors.isTermsCheck?.message} error={!!errors.isTermsCheck}>
                <EventUCheckbox
                  label={renderCheckboxLabel()}
                  {...register('isTermsCheck', { required: '제3자 정보제공 동의해주세요.' })}
                />
              </EventUField>
            </ListItem>
          )}
          <ButtonWrapper fixed>
            {isEdit ? (
              <EventUBtn fullWidth buttontype="primaryFilled" type="submit" disabled={!isValid}>
                완료
              </EventUBtn>
            ) : (
              <EventUBtn
                fullWidth
                buttontype="primaryFilled"
                type="button"
                onClick={handleMoveAddressEdit}>
                정보수정
              </EventUBtn>
            )}
          </ButtonWrapper>
        </List>
      </form>
    </Container>
  );
};

export default MonthlyEventAddress;
