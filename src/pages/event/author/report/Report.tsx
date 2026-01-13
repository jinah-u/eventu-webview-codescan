import {
  useGetMemberProfile,
  useGetReportSelections,
  useReportMember,
} from 'queries/useMemberQuery';
import { useParams } from 'react-router-dom';
import { RadioGroup, styled } from '@mui/material';
import { eventUColor } from 'constants/colors';
import { EventUBtn, EventUInput, EventURadio } from 'components';
import { Controller, useForm } from 'react-hook-form';
import { Member } from 'types';
import { useEffect, useRef, useState } from 'react';
import { PostMessageService } from 'services';
import { useModal } from 'hooks';
import { FixedBottomContainer } from 'components/containers/FixedContainer';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { Lifter } from '../../write/Detail.style';
// import {snackbarStore} from "../../../../stores";

const Container = styled('div')`
  background: ${eventUColor.black2};
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`;

const Header = styled('div')`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 20px 20px 0 20px;
`;

const Title = styled('span')`
  color: ${eventUColor.black90};
  font-family: 'Noto Sans KR';
  font-size: 18px;
  font-style: normal;
  font-weight: 700;
  line-height: 32px;
`;

const SubTitle = styled('span')`
  color: ${eventUColor.red50};
  /* noto sans/common/body2-r14 */
  font-family: 'Noto Sans KR';
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 24px; /* 171.429% */
`;

const SelectionsWrapper = styled(RadioGroup)`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 20px;
  margin: 20px;
  border-radius: 20px;
  background: ${eventUColor.white};
`;

const Footer = styled(FixedBottomContainer)`
  background: ${eventUColor.white};
`;

const AuthorReport = () => {
  const [isKeyboardVisible, setIsKeyboardVisible] = useState<boolean>(false);
  const messageService = new PostMessageService();
  const params = useParams();
  const navigate = useCustomNavigate();
  const { openConfirm, openAlert } = useModal(messageService);
  const memberId = Number(params.memberId);

  /** * 소프트 키보드 활성화 시 인풋 요소 가려짐을 방지하기 위한 최소 여백 높이
   * (대부분의 모바일 키보드 높이는 뷰포트의 1/3~1/2 사이이며, Lifter 기본 높이 84px를 보정함) */
  const lifterHeight = window.innerHeight / 3;

  const { data } = useGetMemberProfile(memberId);
  const { data: selections } = useGetReportSelections();
  const report = useReportMember();
  // const { openToSnackbar } = snackbarStore();
  const {
    handleSubmit,
    control,
    formState: { isValid },
  } = useForm<Member.Report>({
    mode: 'onChange',
    defaultValues: {
      reportMemberId: memberId,
      inputContent: '',
    },
  });

  const inputRef = useRef<HTMLInputElement>(null);

  const onSubmit = async (data: Member.Report) => {
    if (inputRef.current) inputRef.current.blur(); //submit 이후에 키패드가 열려있다면 키패드 비활성화

    let confirm = false;
    if (messageService.isWebView) {
      confirm =
        (await openConfirm({
          title: [],
          description: [
            {
              content: '해당 사용자를 신고하시겠어요?',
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
      confirm = window.confirm('해당 사용자를 신고하시겠어요?');
    }

    if (confirm) {
      report.mutateAsync(data).then(response => {
        if (response.code !== '000000') {
          const errorMsg = response.messages.at(0) || '';
          if (messageService.isWebView) {
            openAlert({
              title: [],
              description: [{ content: errorMsg }],
              btns: [{ title: '확인', btnType: 'primaryFilled' }],
            });
          } else {
            alert(errorMsg);
          }

          return;
        }
        if (messageService.isWebView) {
          openAlert({
            title: [],
            description: [
              {
                content: '신고 접수가 완료되었어요.',
                fontSize: '18px',
                color: eventUColor.black90,
                fontFamily: 'Noto Sans KR',
                fontWeight: '700',
              },
            ],
            btns: [{ title: '확인', btnType: 'primaryFilled' }],
          }).then(res => {
            if (res === 'pressConfirm') {
              navigate(-1);
            }
          });
        } else {
          alert('신고 접수가 완료되었어요.');
        }
      });
    }
  };

  useEffect(() => {
    if (isKeyboardVisible) {
      setTimeout(() => {
        inputRef.current.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 300);
    }
  }, [isKeyboardVisible]);

  return (
    <Container>
      <Header>
        <Title>{data?.result?.nickname} 님을 신고하시겠어요?</Title>
        <SubTitle>
          사용자 허위 신고 시 서비스 이용제한 등의 불이익을 받을 수 있으니 주의해 주세요
        </SubTitle>
      </Header>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Controller
          name="reportMemberId"
          control={control}
          render={({ field }) => <input type="hidden" {...field} />}
        />
        <Controller
          name="selectionId"
          control={control}
          rules={{
            required: {
              value: true,
              message: '신고 사유를 선택해주세요.',
            },
          }}
          render={({ field }) => (
            <>
              <input type="hidden" {...field} />
              <SelectionsWrapper
                onChange={(_, value) => {
                  field.onChange(Number(value));
                }}>
                {selections?.result.list.map(item => (
                  <>
                    <EventURadio
                      key={item.selectionId}
                      label={item.selectionDesc}
                      value={item.selectionId}
                    />
                    {item.inputYn === 'Y' && Number(item.selectionId) === field.value && (
                      <Controller
                        name="inputContent"
                        control={control}
                        shouldUnregister={true} // input 필드 선택 해제 시 값 초기화
                        rules={{
                          required: {
                            value: true,
                            message: '신고 사유를 입력하세요',
                          },
                        }}
                        render={({ field }) => (
                          <EventUInput
                            {...field}
                            ref={inputRef}
                            key={`input-text-${item.selectionId}`}
                            placeholder="신고 사유를 입력하세요"
                            maxLength={30}
                            style={{ width: '100%' }}
                            onFocus={() => setIsKeyboardVisible(true)}
                            onBlur={() => {
                              setIsKeyboardVisible(false);
                            }}
                          />
                        )}
                      />
                    )}
                  </>
                ))}
              </SelectionsWrapper>
            </>
          )}
        />
        {messageService.platform.os === 'android' && (
          <Lifter extraHeight={isKeyboardVisible ? lifterHeight : 0} />
        )}
        <Footer>
          <EventUBtn buttontype="primaryFilled" type="submit" fullWidth disabled={!isValid}>
            신고하기
          </EventUBtn>
        </Footer>
      </form>
    </Container>
  );
};

export default AuthorReport;
