// import { Container, styled } from '@mui/material';
// import { useModal, usePostMessage } from 'hooks';
// import mainImage from 'assets/images/promotion/ipad/main.png';
// import detailImage from 'assets/images/promotion/ipad/detail.png';
// import { ArrowIcon } from 'assets/icons/ArrowIcon';
// import usePromotionQuery from 'queries/usePromotionQuery';
// import { useCheckSessionM, useCheckSessionWithoutIntercept } from 'queries/useMemberQuery';
// import { useEffect, useState } from 'react';
// import { PostMessageService } from 'services';
// import { ReactComponent as SnsIcon } from 'assets/icons/ico_sns_kakao_filled.svg';
// import { ReactComponent as LinkIcon } from 'assets/icons/ico_share_link.svg';
// import { snackbarStore } from 'stores';
// import { copyToClipboard } from 'utils/clipboard';

// const EventContainer = styled('div')({
//   position: 'relative',
//   display: 'flex',
//   justifyContent: 'center',
// });

// const EventImage = styled('img')({
//   display: 'block',
//   maxWidth: '100%',
//   width: '100%',
// });

// const ShareButtonWrapper = styled('div')({
//   position: 'absolute',
//   top: '88%',
//   display: 'flex',
//   justifyContent: 'center',
//   alignItems: 'center',
// });

// const SnsIconWrapper = styled(SnsIcon)({
//   '&:active': {
//     opacity: 0.7,
//   },
// });

// const LinkIconWrapper = styled(LinkIcon)({
//   '&:active': {
//     opacity: 0.7,
//   },
// });

// const ApplyButton = styled('button')<{ isApplied: boolean }>(({ isApplied, theme }) => ({
//   position: 'absolute',
//   top: '85%',
//   left: '7%',
//   right: '7%',
//   padding: '16px 50px',
//   display: 'flex',
//   justifyContent: 'center',
//   alignItems: 'center',
//   borderRadius: '100px',
//   minHeight: '50px',
//   border: 'none',
//   color: '#FFF',
//   fontSize: ' 26px',
//   fontWeight: 900,
//   margin: 0,
//   ...(isApplied === true
//     ? {
//         background: '#808080',
//       }
//     : {
//         background:
//           'linear-gradient(180deg, rgba(126, 26, 196, 0.90) 0%, rgba(73, 16, 143, 0.90) 86%), #FFF',
//         '&:active': {
//           background: 'var(--local-colors-brand-90, #3D0871)',
//         },
//       }),
// }));

// const ApplyButtonText = styled('span')({
//   fontSize: ' 26px',
//   fontWeight: 900,
//   margin: 0,
// });

// const TextContainer = styled('div')`
//   background-color: #000000;
//   padding: 20px;
// `;

// const FooterText = styled('div')({
//   color: '#9C9C9C',
//   fontFamily: 'Inter, sans-serif',
//   fontSize: '12px',
//   fontStyle: 'normal',
// });

// const IpadPromotion = () => {
//   const service = new PostMessageService();
//   const postMessage = usePostMessage(service);
//   const { openConfirm, openAlert } = useModal(service);
//   const { openToSnackbar } = snackbarStore();

//   const isApplyStatus = usePromotionQuery.useCheckAppliedQuery(1);
//   const [isApplied, setIsApplied] = useState<boolean>(isApplyStatus.data?.applyYn === 'Y'); //응모 여부
//   const applyMutation = usePromotionQuery.useApplyQuery(1);

//   const [isProcessing, setIsProcessing] = useState(false);

//   const initialCheckSession = useCheckSessionWithoutIntercept(true); //페이지 진입 시 세션 체크
//   const checkSession = useCheckSessionM();

//   const handleOpenShareSheet = async () => {
//     const content = '지금 바로 이벤트U에서 아이패드 응모하세요!';
//     const url = `${process.env.REACT_APP_DEEPLINK_SERVICE_URL}/promotion/1`;
//     if (service.isWebView) {
//       postMessage.shareSheet({ message: [content, url].join('\n') });
//     }
//   };

//   const handleCopyInviteCode = async () => {
//     try {
//       await copyToClipboard(`${process.env.REACT_APP_DEEPLINK_SERVICE_URL}/promotion/1`);
//       openToSnackbar('링크가 복사되었어요');
//     } catch (err) {
//       console.error(err);
//       openToSnackbar('링크 복사가 실패되었습니다. 다시 시도해주세요.');
//     }
//   };

//   const handleClickApplyPromotion = async () => {
//     // 중복 클릭 방지
//     if (isProcessing) return;
//     setIsProcessing(true);

//     setTimeout(() => {
//       setIsProcessing(false);
//     }, 500);

//     //로그인 여부 확인
//     if (!initialCheckSession.data) {
//       if (service.isWebView) {
//         await openAlert({
//           title: [],
//           description: [
//             {
//               content: '로그인 후 응모해주세요.',
//               fontSize: '18px',
//               fontFamily: 'Noto Sans KR',
//               fontWeight: '700',
//             },
//           ],
//           btns: [{ title: '확인', btnType: 'primaryFilled' }],
//         });
//       } else {
//         window.alert('로그인 후 응모해주세요');
//       }

//       //로그인 시도
//       await checkSession.mutateAsync();

//       return;
//     } else if (initialCheckSession.data.data.result.marketingYn === 'N') {
//       //마케팅 동의 여부가 N인 경우
//       let confirm = false;
//       if (service.isWebView) {
//         confirm =
//           (await openConfirm({
//             title: [],
//             description: [
//               {
//                 content:
//                   "이벤트 응모를 위해 \n <a href='/mypage/setting/terms/302004'>마케팅 푸시 알림</a>을 설정해주세요.",
//                 fontSize: '18px',
//                 fontFamily: 'Noto Sans KR',
//                 fontWeight: '700',
//               },
//             ],
//             btns: [
//               { title: '취소', btnType: 'primaryOutline' },
//               { title: '설정 후 응모하기', btnType: 'primaryFilled' },
//             ],
//           })) === 'pressConfirm';
//       } else {
//         confirm = window.confirm('이벤트 응모를 위해\n마케팅 푸시 알림을 설정해주세요.');
//       }

//       if (confirm) {
//         //마케팅 푸시 알림 상태 업데이트 요청
//         postMessage.updateMarketingPush('Y');
//       } else {
//         return;
//       }
//     }

//     //앱 푸시 알림 상태 체크 요청
//     const servicePushResult = await postMessage.checkServicePush();

//     if (servicePushResult.payload.status === 'N') {
//       if (service.isWebView) {
//         await openAlert({
//           title: [],
//           description: [
//             {
//               content: '당첨자 안내를 위해\n푸시 설정이 필요해요.',
//               fontSize: '18px',
//               fontFamily: 'Noto Sans KR',
//               fontWeight: '700',
//             },
//           ],
//           btns: [{ title: '앱 푸시 알림켜기', btnType: 'primaryFilled' }],
//         });
//       } else {
//         window.alert('당첨자 안내를 위해\n푸시 설정이 필요해요.');
//       }

//       postMessage.updateServicePush('Y');
//     }

//     //기기 알림 상태 체크 요청
//     const permissionResult = await postMessage.checkPermission({ group: 'notification' });
//     if (permissionResult.payload.status === 'granted') {
//       applyMutation.mutate();
//     } else {
//       await openAlert({
//         title: [],
//         description: [
//           {
//             content: '잠깐! 기기 알림이 꺼져있어요\n앱 설정 - 알림 권한을 허용해주세요',
//             fontSize: '18px',
//             fontFamily: 'Noto Sans KR',
//             fontWeight: '700',
//           },
//         ],
//         btns: [{ title: '확인', btnType: 'primaryFilled' }],
//       });

//       service.postMessage({
//         type: 'open-native-setting',
//         payload: {},
//       });
//     }
//   };

//   useEffect(() => {
//     if (isApplyStatus.data) {
//       setIsApplied(isApplyStatus.data.applyYn === 'Y');
//     }
//   }, [isApplyStatus.data]);

//   return (
//     !isApplyStatus.isLoading && (
//       <Container>
//         <EventContainer>
//           <EventImage src={mainImage} alt="프로모션 상세 이미지1" />
//           {!isApplied ? (
//             <ApplyButton onClick={handleClickApplyPromotion} isApplied={false}>
//               이벤트 응모하기 <ArrowIcon width={25} height={25} />
//             </ApplyButton>
//           ) : (
//             <ApplyButton isApplied={true} disabled>
//               <ApplyButtonText>응모 완료</ApplyButtonText>
//             </ApplyButton>
//           )}
//         </EventContainer>
//         <EventContainer>
//           <EventImage src={detailImage} alt="프로모션 상세 이미지2" />
//           <ShareButtonWrapper>
//             <SnsIconWrapper onClick={handleOpenShareSheet} />
//             <LinkIconWrapper onClick={handleCopyInviteCode} />
//           </ShareButtonWrapper>
//         </EventContainer>
//         <TextContainer>
//           <FooterText>
//             <b>꼭 알아두세요!</b>
//             <br />
//             <br />
//             <b>
//               이벤트 기간
//               <br />
//               2025. 1. 6 ~ 2025. 2. 5
//             </b>
//             <br />
//             본 이벤트는 이벤트U 회원에 한해 제공됩니다.
//             <br />
//             <br />
//             본 이벤트 혜택은 이벤트 기간 내 이벤트U 앱 설치 후 이벤트 응모하기까지 완료한 분들 중
//             랜덤으로 선정됩니다.
//             <br />
//             <br />
//             본 이벤트는 당사의 사정에 의해 별도 공지 없이 변동 혹은 중단될 수 있습니다.
//             <br />
//             <br />
//             <br />
//             <b>
//               당첨자 발표
//               <br />
//               2025. 2. 14
//             </b>
//             <br />
//             <br />
//             당첨자는 당첨자 발표일까지 앱 푸시(경품 이벤트 당첨 발표)를 유지한 사람에 한해서
//             선정되며 앱 푸시 알림을 통해 발표합니다.
//             <br />
//             사용자 환경 등에 따라 알림이 누락되는 경우 당사는 별도 책임을 지지 않습니다.
//             <br />
//             <br />
//             앱 푸시를 통한 당첨자 알림은 3회 고지되며 최종 고지 후 3일간 당첨자 회신이 없는 경우
//             당첨이 취소 될 수 있습니다.
//             <br />
//             <br />
//             <br />
//             <b>선물안내</b>
//             <br />
//             · 아이패드 10세대
//             <br />
//             모델명 : iPad 10.9 Wi‑Fi 64GB
//             <br />
//             <br />
//             5만원 초과 상품 당첨 시 제세공과금 22%가 부여되며 원치 않으실 시 당첨은 포기하실 수
//             있습니다. (아이패드 10세대)
//             <br />
//             <br />
//             제세공과금 처리를 위하여 위 상품 당첨자에게는 신분증 사본을 요청, 수집하며 거부 시
//             당첨이 취소됩니다.
//             <br />
//             <br />
//             경품의 색상 및 디자인은 랜덤으로 발송되며, 선택이 불가합니다.
//             <br />
//             (사정에 따라 유사 경품으로 대체될 수 있습니다.)
//             <br />
//             <br />
//             <b>유의사항</b>
//             <br />
//             <br />
//             당첨자 정보 및 상품 지급 일정은 상품별로 상이하며, 자세한 내용은 공지된 사항을 확인해
//             주시기 바랍니다.
//             <br />
//             <br />
//             당첨자와 경품 수령자는 동일해야하며, 경품은 다른 경품으로 변경 및 환불, 양도가
//             불가합니다.
//             <br />
//             <br />
//             당첨자가 개인정보수집 및 서류 제출 거부 혹은 당첨을 거부하거나 부정참여한 경우 당첨은
//             취소되며, 재당첨은 진행되지 않습니다.
//           </FooterText>
//         </TextContainer>
//       </Container>
//     )
//   );
// };

// export default IpadPromotion;
