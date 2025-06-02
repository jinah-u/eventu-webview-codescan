import { Box, Container, Paper, styled } from '@mui/material';
import {
  EventUBtn,
  EventUCheckbox,
  EventUField,
  EventUTypography,
  ExplainFooter,
} from 'components';
import { eventUColor } from 'constants/colors';
import memberInfoImg from 'assets/images/pages/mypage/member_info.png';
import pointImg from 'assets/images/pages/mypage/point.png';
import serviceInfoImg from 'assets/images/pages/mypage/service_info.png';
import winningInfoImg from 'assets/images/pages/mypage/winning_info.png';
import { useForm } from 'react-hook-form';
import { useWithdrawMember } from 'queries/useMemberQuery';
import { PostMessageService } from 'services';
import { useAppStorage, useModal, usePostMessage } from 'hooks';
import React from 'react';

const MainSubject = styled(Box)`
  color: ${eventUColor.black90};
  text-align: center;
  font-size: 24px;
  font-style: normal;
  font-weight: 700;
  line-height: 40px;
  padding-top: 10px;
  padding-bottom: 40px;
`;

const Item = styled(Paper)`
  text-align: center;
  border-radius: 16px;
  background: ${eventUColor.black4};
  padding: 12px 20px;
`;

const Card = styled(Box)`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  justify-content: space-between;
  gap: 10px;
  padding-bottom: 32px;
`;

const CardImage = styled('img')`
  width: 40px;
  height: 40px;
`;

const CardLabel = styled('span')`
  display: block;
  padding-top: 6px;
  color: ${eventUColor.black90};
  text-align: center;
  font-size: 14px;
  font-style: normal;
  font-weight: 700;
  line-height: 24px;
`;

const CheckboxLabel = styled('span')({
  display: 'block',
  maxWidth: '100%',
  width: '100%',
});

const WithdrawForm = styled('form')`
  //padding-top: 42px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 20px;
  padding-bottom: 4px;
`;
interface WithdrawFormProp {
  isTermsCheck: boolean;
}

const AccountWithdraw = () => {
  const messageService = new PostMessageService();
  const appStorage = useAppStorage();
  const { logAnalyticsEvent } = usePostMessage(messageService);

  const { openConfirm } = useModal(messageService);
  const { clearItem } = useAppStorage();
  const {
    register,
    handleSubmit,
    formState: { isValid },
  } = useForm<WithdrawFormProp>({
    mode: 'onChange',
  });

  //firebase analytics 회원탈퇴 페이지 도달시
  React.useEffect(() => {
    logAnalyticsEvent({ eventName: 'deleteAccount_view' });
  }, []);

  const withdrawMember = useWithdrawMember();

  const onSubmit = async (data: WithdrawFormProp) => {
    if (data.isTermsCheck) {
      let confirm;
      if (messageService.isWebView) {
        confirm =
          (await openConfirm({
            title: [],
            description: [
              {
                content: '정말 이벤트U를 탈퇴하시겠어요?',
                fontSize: '18px',
                color: eventUColor.black90,
                fontFamily: 'Noto Sans KR',
                fontWeight: '700',
              },
            ],
            btns: [
              { title: '취소', btnType: 'primaryOutline' },
              { title: '확인', btnType: 'primaryFilled' },
            ],
          })) === 'pressConfirm';
      } else {
        confirm = window.confirm('정말 이벤트U를 탈퇴하시겠어요?');
      }

      if (confirm) {
        //firebase analytics 회원탈퇴 여부 팝업에서 [확인] 버튼 클릭시
        logAnalyticsEvent({ eventName: 'deleteAccount_click_yes_popup' });
        await appStorage.removeItem('marketing-popup');
        await clearItem();

        withdrawMember.mutateAsync().then(() => {
          localStorage.removeItem('accessToken');
          localStorage.removeItem('refreshToken');
          messageService.postMessage({ type: 'log-out', payload: {} });
        });
      }
    }
  };

  return (
    <Container fixed style={{ padding: '20px' }}>
      <MainSubject>
        탈퇴하시면
        <br />
        모든 혜택이
        <span style={{ color: eventUColor.red50 }}>&nbsp;즉시 소멸</span>
        돼요
      </MainSubject>
      <Card>
        <Item elevation={0}>
          <CardImage src={memberInfoImg} />
          <CardLabel>회원정보</CardLabel>
        </Item>
        <Item elevation={0}>
          <CardImage src={pointImg} />
          <CardLabel>포인트</CardLabel>
        </Item>
        <Item elevation={0}>
          <CardImage src={serviceInfoImg} />
          <CardLabel>서비스 참여</CardLabel>
        </Item>
        <Item elevation={0}>
          <CardImage src={winningInfoImg} />
          <CardLabel>당첨 기록</CardLabel>
        </Item>
      </Card>
      <ExplainFooter
        title="탈퇴 전에 꼭 확인해주세요!"
        contents={[
          <>
            이벤트U 회원 탈퇴 시, 해당 아이디는
            <EventUTypography typographyKey="body3M" colorKey="red50" inline={true}>
              {' '}
              즉시 탈퇴 처리
            </EventUTypography>
            됩니다.
            <br />
            <br />
          </>,
          <>
            이벤트U 회원 탈퇴 시
            <EventUTypography typographyKey="body3M" colorKey="red50" inline={true}>
              {' '}
              회원 정보와 포인트,서비스 참여 및 당첨 기록이 모두 삭제
            </EventUTypography>
            되며 삭제된 데이터는 복구가 불가능합니다. 다만 법령에 의하여 보관해야 하는 경우 또는
            회원가입 남용, 서비스 부정사용 등을 위한 회사 내부정책에 의하여 보관해야하는 정보는
            회원탈퇴 후에도 일정기간 보관 됩니다. 자세한 사항은 이벤트U 개인정보 처리방침에서
            확인하실 수 있습니다.
            <br />
            <br />
            <EventUTypography typographyKey="body3M" colorKey="red50">
              제휴사를 통한 이벤트U 가입자의 경우에도 동일하게 적립된 포인트가 모두 소멸되며 참여한
              이벤트 당첨 제외 및 이력이 삭제됩니다.
            </EventUTypography>
          </>,
        ]}
      />
      <WithdrawForm onSubmit={handleSubmit(onSubmit)}>
        <EventUField>
          <EventUCheckbox
            label={
              <CheckboxLabel>
                유의사항을 모두 확인하였으며, 회원탈퇴 시 이벤트U에서 제공하는 모든 혜택 소멸에
                동의합니다.
              </CheckboxLabel>
            }
            {...register('isTermsCheck', { required: '제3자 정보제공 동의해주세요.' })}
          />
        </EventUField>
        <EventUBtn fullWidth buttontype="primaryFilled" type="submit" disabled={!isValid}>
          회원 탈퇴하기
        </EventUBtn>
      </WithdrawForm>
    </Container>
  );
};

export default AccountWithdraw;
