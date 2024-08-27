import { ExplainFooter, EventUInput, EventUBtn } from 'components';
import * as C from '../benefit.style';
import * as S from './friendInvite.style';
import mainImg from 'assets/images/pages/friendInvite/image_page_main.png';
import footerText from 'assets/texts/explainFooterText.json';
import InputField from './components/InputField';
import { useGetMyInviteCode, useRegisterInviteCode } from 'queries/useMemberQuery';
import { useForm } from 'react-hook-form';
import { InviteCodeRequest } from 'types/member';
import { PostMessageService } from 'services';
import { useModal, usePostMessage } from 'hooks';
import { snackbarStore } from 'stores';
import { useEffect } from 'react';

const FriendInvit = () => {
  const messageService = new PostMessageService();
  const { data } = useGetMyInviteCode();
  const registerInviteCode = useRegisterInviteCode();
  const { openAlert } = useModal(messageService);
  const { shareSheet } = usePostMessage(messageService);
  const { openToSnackbar } = snackbarStore();

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<InviteCodeRequest>({
    mode: 'onChange',
  });

  const onRegisterInviteCode = (data: InviteCodeRequest) => {
    registerInviteCode
      .mutateAsync(data.inviteCd)
      .then(async response => {
        console.warn('response :: ', response);
        if (response.code === '000000') {
          if (messageService.isWebView) {
            await openAlert({
              title: [{ content: '추천인 입력 완료' }],
              description: [{ content: '1,000P 지급되었어요!' }],
              btns: [{ title: '확인', btnType: 'primaryFilled' }],
            });
          } else {
            alert('추천인 입력 완료');
          }
        } else {
          openToSnackbar(response.messages);
        }
      })
      .catch(async reason => {
        const errorMsg = reason?.response.data.messages.at(0);
        openToSnackbar(errorMsg);
      });
  };

  const openShareSheet = async () => {
    const content = '[이벤트U] 세상의 모든 이벤트';
    const url = `${process.env.REACT_APP_DEEPLINK_SERVICE_URL}/invite-member`;

    if (messageService.isWebView) {
      await shareSheet({ message: [content, url].join('\n') });
    }
  };

  const copyToClipboard = async (text: string) => {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(text);
    } else {
      var textarea = document.createElement('textarea');
      textarea.textContent = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
  };

  const handleCopyInviteCode = async () => {
    try {
      // data && data.result?.inviteCd && (await navigator.clipboard.writeText(data.result?.inviteCd));
      if (data && data.result?.inviteCd) {
        await copyToClipboard(data.result.inviteCd);
      }
      openToSnackbar('추천 코드가 복사되었습니다.');
    } catch (err) {
      console.error(err);
      openToSnackbar('추천 코드가 복사가 실패되었습니다. 다시 시도해주세요.');
    }
  };

  return (
    <C.Container>
      <S.ImgContainer>
        <S.MainImg src={mainImg} alt={'추천인 입력시 1000p 모두 지급'} />
      </S.ImgContainer>
      <S.FormContainer>
        <form onSubmit={handleSubmit(onRegisterInviteCode)}>
          <InputField
            title="초대해준 추천인 입력"
            desc="영문, 숫자 임의의 조합 10자리를 입력해주세요">
            <S.InputContainer>
              <EventUInput
                {...register('inviteCd', { required: '추천인 코드를 입력하세요', minLength: 10 })}
                maxLength={10}
                placeholder="추천인 코드를 입력하세요"
              />
              <S.Btn disabled={!isValid}>확인</S.Btn>
            </S.InputContainer>
          </InputField>
        </form>
        <S.CustomGap height={20} />
        {data && (
          <InputField title="내 추천 코드">
            <S.InputContainer>
              <EventUInput readOnly value={data.result?.inviteCd} />
              <S.Btn onClick={handleCopyInviteCode}>복사</S.Btn>
            </S.InputContainer>
          </InputField>
        )}
        <S.CustomGap height={20} />
        <EventUBtn buttontype="primaryFilled" onClick={openShareSheet}>
          초대 코드 공유하기
        </EventUBtn>
      </S.FormContainer>
      <ExplainFooter
        title={footerText['friendInvite'].title}
        contents={footerText['friendInvite'].contents}
      />
    </C.Container>
  );
};
export default FriendInvit;
