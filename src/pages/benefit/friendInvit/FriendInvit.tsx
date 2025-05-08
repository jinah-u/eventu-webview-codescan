// import { ExplainFooter, EventUInput, EventUBtn } from 'components';
// import * as C from '../benefit.style';
// import * as S from './friendInvite.style';
// import mainImg from 'assets/images/pages/friendInvite/image_page_main.png';
// import footerText from 'assets/texts/explainFooterText.json';
// import InputField from './components/InputField';
// import { useGetMyInviteCode, useRegisterInviteCode } from 'queries/useMemberQuery';
// import { useForm } from 'react-hook-form';
// import { Member } from 'types';
// import { PostMessageService } from 'services';
// import { useModal, usePostMessage } from 'hooks';
// import { snackbarStore } from 'stores';
// import { useEffect, useState } from 'react';
// import { LinearProgress } from '@mui/material';
// import { ReactComponent as InviteMarker } from 'assets/icons/ico_invite_marker.svg';
// import { useParams } from 'react-router-dom';
// import { copyToClipboard } from 'utils/clipboard';
// import { useThrottle } from 'hooks/useThrottle';

import { useModal } from 'hooks';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { useEffect } from 'react';
import { PostMessageService } from 'services';

// const FriendInvit = () => {
//   const messageService = new PostMessageService();
//   const { logAnalyticsEvent } = usePostMessage(messageService);
//   const { data, isSuccess } = useGetMyInviteCode();
//   const registerInviteCode = useRegisterInviteCode();
//   const { openAlert } = useModal(messageService);
//   const { shareSheet } = usePostMessage(messageService);
//   const { openToSnackbar } = snackbarStore();
//   const [progress, setProgress] = useState(10);
//   const params = useParams();
//   const throttle = useThrottle();
//   const recommenderInviteCd = params.inviteCd || '';

//   const {
//     register,
//     handleSubmit,
//     formState: { isValid },
//   } = useForm<Member.InviteCodeRequest>({
//     mode: 'onChange',
//     defaultValues: {
//       inviteCd: recommenderInviteCd,
//     },
//   });

//   const onRegisterInviteCode = (data: Member.InviteCodeRequest) => {
//     registerInviteCode
//       .mutateAsync(data.inviteCd)
//       .then(async response => {
//         console.warn('response :: ', response);
//         if (response.code === '000000') {
//           //firebase analytics 추천인 입력 완료 팝업 발생시
//           logAnalyticsEvent({ eventName: 'invite_view_referrercomplete_popup' });

//           if (messageService.isWebView) {
//             await openAlert({
//               title: [{ content: '추천인 입력 완료' }],
//               description: [{ content: '1,000P 지급되었어요!' }],
//               btns: [{ title: '확인', btnType: 'primaryFilled' }],
//             });
//           } else {
//             alert('추천인 입력 완료');
//           }

//           messageService.postMessage({ type: 'close-page', payload: {} });
//         } else {
//           openToSnackbar(response.messages);
//         }
//       })
//       .catch(async reason => {
//         const errorMsg = reason?.response.data.messages.at(0);
//         openToSnackbar(errorMsg);
//       });
//   };

//   const openShareSheet = async () => {
//     const url = `${process.env.REACT_APP_DEEPLINK_SERVICE_URL}/benefit/invite/${data.result?.inviteCd}`;
//     const message = [
//       `[당첨] 1,000원 포인트 지급완료!`,
//       '',
//       `추천코드 : ${data.result?.inviteCd}`,
//       '',
//       `추천코드 입력하고 당첨된 포인트를 수령하세요!`,
//       '',
//       `▼ 지금 포인트로 인기 경품 교환하기▼`,
//       url,
//     ].join('\n');

//     //firebase analytics 친구초대에서 [초대코드 공유하기] 버튼 클릭
//     logAnalyticsEvent({ eventName: 'invite_click_sharemycode' });

//     if (messageService.isWebView) {
//       await shareSheet({ message });
//     }
//   };

//   const handleCopyInviteCode = async () => {
//     try {
//       // data && data.result?.inviteCd && (await navigator.clipboard.writeText(data.result?.inviteCd));
//       if (data && data.result?.inviteCd) {
//         //firebase analytics 친구초대에서 내 추천코드[복사하기] 버튼 클릭
//         logAnalyticsEvent({
//           eventName: 'invite_click_copymycode',
//           params: { copied_invite_code: data.result.inviteCd },
//         });

//         await copyToClipboard(data.result.inviteCd);
//       }

//       openToSnackbar('추천 코드가 복사되었어요');
//     } catch (err) {
//       console.error(err);
//       openToSnackbar('추천 코드가 복사가 실패되었습니다. 다시 시도해주세요.');
//     }
//   };

//   useEffect(() => {
//     if (!isSuccess && !data?.result) return;
//     switch (data.result.inviteCnt) {
//       case 1:
//         setProgress(40);
//         break;
//       case 2:
//         setProgress(70);
//         break;
//       case 3:
//         setProgress(100);
//         break;
//       default:
//         setProgress(10);
//     }
//   }, [isSuccess]);

//   //firebase analytics 친구초대 페이지 도달시
//   useEffect(() => {
//     data?.result &&
//       logAnalyticsEvent({
//         eventName: 'invite_view',
//         params: { accepted_invites_count: data?.result?.inviteCnt },
//       });
//   }, [data?.result]);

//   return (
//     <C.Container>
//       <S.ImgContainer>
//         <S.MainImg src={mainImg} alt={'추천인 입력시 1000p 모두 지급'} />
//       </S.ImgContainer>
//       <S.FormContainer>
//         <form onSubmit={handleSubmit(throttle(onRegisterInviteCode))}>
//           {data && (
//             <>
//               <S.ProgressBarTitle>내 초대를 수락한 사람</S.ProgressBarTitle>
//               <S.ProgressMarkerWrapper progress={progress}>
//                 <InviteMarker />
//               </S.ProgressMarkerWrapper>
//               <LinearProgress variant="determinate" value={progress} />
//               <S.ProgressBarLabelWrapper>
//                 <S.ProgressBarLabel>START!</S.ProgressBarLabel>
//                 <S.ProgressBarLabel>1명</S.ProgressBarLabel>
//                 <S.ProgressBarLabel>2명</S.ProgressBarLabel>
//                 <S.ProgressBarLabel>3명</S.ProgressBarLabel>
//               </S.ProgressBarLabelWrapper>
//               <S.CustomGap height={32} />
//               <InputField title="내 추천 코드">
//                 <S.InputContainer>
//                   <EventUInput readOnly value={data.result?.inviteCd} />
//                   <S.Btn type="button" onClick={throttle(handleCopyInviteCode)}>
//                     복사하기
//                   </S.Btn>
//                 </S.InputContainer>
//               </InputField>
//             </>
//           )}
//           <S.CustomGap height={20} />
//           <InputField
//             title="초대해준 추천인 입력"
//             desc="영문, 숫자 임의의 조합 10자리를 입력해주세요">
//             <S.InputContainer>
//               <EventUInput
//                 {...register('inviteCd', { required: '추천인 코드를 입력하세요', minLength: 10 })}
//                 maxLength={10}
//                 placeholder="추천인 코드를 입력하세요"
//               />
//               <S.Btn disabled={!isValid}>확인</S.Btn>
//             </S.InputContainer>
//           </InputField>
//         </form>
//         <S.CustomGap height={20} />
//         <EventUBtn buttontype="primaryFilled" onClick={throttle(openShareSheet)}>
//           초대 코드 공유하기
//         </EventUBtn>
//       </S.FormContainer>
//       <ExplainFooter
//         title={footerText['friendInvite'].title}
//         contents={footerText['friendInvite'].contents}
//       />
//     </C.Container>
//   );
// };

const FriendInvit = () => {
  const messageService = new PostMessageService();
  const { openAlert } = useModal(messageService);
  const navigate = useCustomNavigate();

  useEffect(() => {
    openAlert({
      title: [{ content: '신규 이벤트를 준비 중이에요' }],
      description: [],
      btns: [{ title: '확인', btnType: 'primaryFilled' }],
    }).then(() => {
      navigate(-1);
    });
  }, []);

  return <></>;
};

export default FriendInvit;
