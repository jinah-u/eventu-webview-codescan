import { EventUBtn, EventUCheckbox, EventUField, EventUInput } from 'components';
import { Container, List, ListItem, styled } from '@mui/material';
import { eventUColor } from 'constants/colors';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { MonthlyEvent } from 'types';
import {
  useGetMyAddress,
  useGetMyEventAddress,
  useRegisterWinningAddress,
} from 'queries/useMonthlyEventQuery';
import { useModal } from 'hooks';
import { PostMessageService } from 'services';
import { useCustomNavigate } from '../../../hooks/useCustomNavigate';
import { useNavigate, useParams } from 'react-router-dom';
import { FixedBottomContainer } from 'components/containers/FixedContainer';
import usePrompt from '../../../hooks/usePrompt';
import useWindowOpenNavigate from '../../../hooks/useWindowOpenNavigate.hook';

const CheckboxLabel = styled('span')({
  display: 'block',
  maxWidth: '100%',
  width: '100%',
});

const Highlight = styled('span')({
  color: eventUColor.blue50,
  textDecoration: 'underline',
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
  fontSize: '14px',
  fontStyle: 'normal',
  fontWeight: 400,
});

export const MonthlyEventAddressLifter = styled('div')<{ extraHeight?: number }>`
  height: ${({ extraHeight }) => extraHeight ?? 0}px;
`;

interface WinningAddressForm extends MonthlyEvent.WinningAddress {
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
  const webNavigate = useNavigate();
  const { openNavigate } = useWindowOpenNavigate();
  const { applicantId = 0 } = useParams() as unknown as Params;
  const { data: winingAddress } = useGetMyEventAddress(applicantId);
  const { data: myAddress } = useGetMyAddress();
  const registerAddress = useRegisterWinningAddress();
  const { openConfirm, openAlert } = useModal(messageService);
  const {
    getValues,
    setValue,
    register,
    handleSubmit,
    clearErrors,
    trigger,
    formState: { errors },
  } = useForm<WinningAddressForm>({
    mode: 'onSubmit',
    reValidateMode: 'onSubmit',
  });

  const [_isEdit, setIsEdit] = useState(isEdit);
  const { enableBlock } = usePrompt({
    when: _isEdit,
    cancelButton: { title: '계속 입력하기', btnType: 'primaryOutline' },
    description: [
      { content: '당첨 정보가 저장되지 않았어요! \n화면을 이탈하면 입력 정보는 사라져요' },
    ],
  });

  const onSubmit = async (data: MonthlyEvent.WinningAddress) => {
    data.applicantId = applicantId;
    let confirm = false;
    if (messageService.isWebView) {
      confirm =
        (await openConfirm({
          title: [{ content: '당첨 정보 입력을 완료하셨나요?' }],
          description: [
            {
              content: '*정보 수정은 입력 기간 내에만 할 수 있어요.',
              color: eventUColor.red50,
              fontSize: '14px',
            },
          ],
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
          setIsEdit(false);
          // disabledBlock();
          if (messageService.isWebView) {
            await openAlert({
              title: [{ content: '당첨 정보 저장이 완료되었습니다.' }],
              description: [],
              btns: [{ title: '확인', btnType: 'primaryFilled' }],
            });
          } else {
            alert('당첨 정보 입력 완료');
          }

          if (!!winingAddress && !!winingAddress.result.postNum) {
            messageService.postMessage({ type: 'close-page', payload: {} });
          } else {
            setTimeout(() => {
              webNavigate(`/monthly-event/winning/address/${applicantId}`, { replace: true });
            }, 500);
          }
        })
        .catch(async reason => {
          console.warn(reason);
          const errorMsg = reason?.response?.data.messages.at(0);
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
    } else {
      enableBlock();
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
        trigger('addressMain');
        trigger('postNum');
        errors.addressSub && clearErrors('addressSub');
      },
      { once: true },
    );
  };

  const openTerms = (e: any) => {
    openNavigate(`/mypage/setting/terms/302013`);
    e.preventDefault();
  };

  const renderCheckboxLabel = () => (
    <CheckboxLabel>
      이벤트 경품 제공을 위한&nbsp;
      <Highlight onClick={openTerms}>제 3자 정보제공 동의</Highlight>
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

  const [isFocusingAddressContent, setIsFocusingAddressContent] = useState<boolean>(false);

  const keyboardCompensation =
    messageService.platform.os === 'android' && isFocusingAddressContent
      ? Math.max(260, Math.floor(window.innerHeight * 0.4))
      : 0;

  return (
    <Container fixed>
      <form
        onSubmit={handleSubmit(onSubmit, errors1 => {
          console.warn(errors1);
        })}>
        <List>
          <ListItem>
            <EventUField
              title="수령인"
              descLeft={errors.receiveNm?.message}
              error={!!errors.receiveNm}>
              <EventUInput
                {...register('receiveNm', {
                  onChange: event => {
                    errors.receiveNm && clearErrors('receiveNm');
                  },
                  validate: value => {
                    if (value.length < 2) {
                      return '수령인을 확인해주세요';
                    }
                    if (!/^[가-힣a-zA-Z0-9`~!@#$%^&*()_\-+=\[\]{}|\\;:'",.<>/?]+$/.test(value)) {
                      return '수령인을 확인해주세요';
                    }
                  },
                })}
                maxLength={20}
                placeholder="이름을 입력해주세요"
                error={!!errors.receiveNm}
                disabled={!isEdit}
              />
            </EventUField>
          </ListItem>
          <ListItem>
            <EventUField
              title="휴대폰번호"
              descLeft={errors.phoneNum?.message}
              error={!!errors.phoneNum}>
              <EventUInput
                type="tel"
                {...register('phoneNum', {
                  onChange: event => {
                    const value = event.target.value;
                    event.target.value = value.replace(/[^0-9]/g, '');
                    errors.phoneNum && clearErrors('phoneNum');
                  },
                  validate: value => {
                    if (value.length < 11) {
                      return '휴대폰 번호를 확인해주세요';
                    }
                    if (!/^[0-9]+$/.test(value)) {
                      return '휴대폰 번호를 확인해주세요';
                    }
                  },
                })}
                placeholder="휴대폰번호를 입력해주세요"
                error={!!errors.phoneNum}
                maxLength={11}
                disabled={!isEdit}
              />
            </EventUField>
          </ListItem>
          <ListItem style={{ paddingBottom: 0 }}>
            <EventUField title="배송지">
              {isEdit && (
                <PostNumFieldWrapper>
                  <EventUInput
                    {...register('postNum', {
                      required: true,
                    })}
                    placeholder="우편번호"
                    error={!!errors.postNum}
                    style={{ width: '100%', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
                    disabled
                  />
                  <OpenPostButton buttontype="secondaryFilled" onClick={openDaumPost}>
                    주소 검색
                  </OpenPostButton>
                </PostNumFieldWrapper>
              )}
            </EventUField>
          </ListItem>
          <ListItem style={{ paddingBottom: 0, paddingTop: 0 }}>
            <EventUField>
              <EventUInput
                {...register('addressMain', {
                  onChange: event => {
                    errors.addressMain && clearErrors('addressMain');
                  },
                  required: true,
                })}
                placeholder="‘주소 검색’ 버튼을 눌러주세요"
                onClick={openDaumPost}
                error={!!errors.addressMain}
                disabled
              />
            </EventUField>
          </ListItem>
          <ListItem style={{ paddingBottom: 0, paddingTop: 0 }}>
            <EventUField descLeft={errors.addressSub?.message} error={!!errors.addressSub}>
              <EventUInput
                {...register('addressSub', {
                  onChange: event => {
                    errors.addressSub && clearErrors('addressSub');
                  },
                  validate: value => {
                    if (!getValues('addressMain') || !getValues('postNum')) {
                      return '배송지를 확인해주세요';
                    }
                  },
                })}
                disabled={!isEdit}
                placeholder="상세 주소를 입력해주세요"
                maxLength={20}
                onFocus={() => {
                  setIsFocusingAddressContent(true);
                }}
                onBlur={() => {
                  setIsFocusingAddressContent(false);
                }}
              />
            </EventUField>
          </ListItem>
          {isEdit && (
            <ListItem style={{ paddingBottom: '80px' }}>
              <EventUField descLeft={errors.isTermsCheck?.message} error={!!errors.isTermsCheck}>
                <EventUCheckbox
                  label={renderCheckboxLabel()}
                  {...register('isTermsCheck', {
                    onChange: event => {
                      errors.isTermsCheck && clearErrors('isTermsCheck');
                    },
                    validate: value => {
                      if (!value) {
                        return '약관을 확인해주세요';
                      }
                    },
                  })}
                />
              </EventUField>
            </ListItem>
          )}
          <ButtonWrapper fixed>
            {isEdit ? (
              <EventUBtn fullWidth buttontype="primaryFilled" type="submit">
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
        <MonthlyEventAddressLifter extraHeight={keyboardCompensation} />
      </form>
    </Container>
  );
};

export default MonthlyEventAddress;
