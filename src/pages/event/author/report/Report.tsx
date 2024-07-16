import {
  useGetMemberProfile,
  useGetReportSelections,
  useReportMember,
} from 'queries/useMemberQuery';
import { useNavigate, useNavigation, useParams } from 'react-router-dom';
import { RadioGroup, styled } from '@mui/material';
import { eventUColor } from 'constants/colors';
import { EventUBtn, EventUInput, EventURadio } from 'components';
import { useForm } from 'react-hook-form';
import { Report } from 'types/member';
import { useEffect } from 'react';
import { Simulate } from 'react-dom/test-utils';
import change = Simulate.change;
import { PostMessageService } from '../../../../services';
import { useModal, useRoute } from '../../../../hooks';

const Container = styled('div')`
  background: ${eventUColor.black2};
  display: flex;
  flex-direction: column;
  position: absolute;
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

const Footer = styled('div')`
  background: ${eventUColor.white};
  position: fixed;
  bottom: 0;
  width: 100%;
  padding: 4px 20px;
`;

const messageService = new PostMessageService();

const AuthorReport = () => {
  const params = useParams();
  const navigation = useNavigate();
  const { openConfirm, openAlert } = useModal(messageService);
  const memberId = Number(params.memberId);
  const { data } = useGetMemberProfile(memberId);
  const { data: selections, isSuccess } = useGetReportSelections();
  const report = useReportMember();
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    setValue,
    watch,
    trigger,
  } = useForm<Report>({
    mode: 'onChange',
    defaultValues: {
      reportMemberId: memberId,
      inputContent: '',
    },
  });

  const selectedId = watch('selectionId');

  const onSubmit = async (data: Report) => {
    let confirm = false;
    if (messageService.isWebView) {
      confirm =
        (await openConfirm({
          title: [],
          description: [{ content: '해당 사용자를 신고하시겠어요?' }],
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
            description: [{ content: '신고 접수가 완료되었어요.' }],
            btns: [{ title: '확인', btnType: 'primaryFilled' }],
          }).then(res => {
            if (res === 'pressConfirm') {
              navigation(`/event/author/${memberId}`);
            }
          });
        } else {
          alert('신고 접수가 완료되었어요.');
        }
      });
    }
  };

  useEffect(() => {
    setValue('inputContent', '');
  }, [selectedId]);

  return (
    <Container>
      <Header>
        <Title>{data?.result.nickname} 님을 신고하시겠어요?</Title>
        <SubTitle>
          사용자 허위 신고 시 서비스 이용제한 등의 불이익을 받을 수 있으니 주의해 주세요
        </SubTitle>
      </Header>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input type="hidden" {...register('reportMemberId')} />
        <input
          type="hidden"
          {...register('selectionId', {
            required: {
              value: true,
              message: '신고 사유를 선택해주세요.',
            },
          })}
        />
        <SelectionsWrapper
          onChange={(_, value) => {
            setValue('selectionId', Number(value));
            trigger('selectionId');
          }}>
          {selections?.result.list.map(item => (
            <>
              <EventURadio
                key={item.selectionId}
                label={item.selectionDesc}
                value={item.selectionId}
              />
              {item.inputYn === 'Y' && Number(item.selectionId) === selectedId && (
                <EventUInput
                  {...register('inputContent', {
                    required: {
                      value: true,
                      message: '신고 사유를 입력하세요',
                    },
                  })}
                  key={`input-text-${item.selectionId}`}
                  placeholder="신고 사유를 입력하세요"
                  maxLength={50}
                />
              )}
            </>
          ))}
        </SelectionsWrapper>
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
