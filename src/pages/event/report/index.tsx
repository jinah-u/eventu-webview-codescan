import {
  EventUBtn,
  EventUInput,
  EventURadio,
  EventURadioGroup,
  EventUTypography,
} from 'components';
import * as Container from './component/Container';
import { eventStore } from 'stores';
import { useEffect, useRef, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Event } from 'types';
import { reportFormDefaultValues } from 'constants/eventReport';
import { Collapse } from '@mui/material';
import useEventQuery from 'queries/useEventQuery';
import { useParams } from 'react-router-dom';
import { PostMessageService } from 'services';
import useEventReportModal from './component/modal/useEventReportModal.hook';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { Lifter } from '../write/Detail.style';

const EventReportPage = () => {
  const service = new PostMessageService();
  const { openConfirmSubmit, openAlertComplete, openAlertError } = useEventReportModal(service);

  const { reportSelections: selections } = eventStore();

  const pathParams = useParams();
  const eventId = Number(pathParams.eventId) || 0;
  const navigate = useCustomNavigate();

  const { control, watch, setValue, handleSubmit } = useForm<Event.Report.FormValues>({
    defaultValues: reportFormDefaultValues,
  });
  const formValues = watch();
  const inputRef = useRef<HTMLInputElement>(null);

  const [canSubmit, setCanSubmit] = useState<boolean>(false);
  const [isKeyboardVisible, setIsKeyboardVisible] = useState<boolean>(false);

  /** * 소프트 키보드 활성화 시 인풋 요소 가려짐을 방지하기 위한 최소 여백 높이
   * (대부분의 모바일 키보드 높이는 뷰포트의 1/3~1/2 사이이며, Lifter 기본 높이 84px를 보정함) */
  const lifterHeight = window.innerHeight / 3;

  const { mutateAsync: registerReport } = useEventQuery.useRegisterEventReportQuery();

  const onFormValid = async (submitValues: Event.Report.FormValues) => {
    if (inputRef.current) inputRef.current.blur(); //submit 이후에 키패드가 열려있다면 키패드 비활성화
    const isConfirm = await openConfirmSubmit();
    if (isConfirm) {
      try {
        await registerReport({ eventId, values: submitValues });
        await openAlertComplete();
      } catch (ex: any) {
        await openAlertError(ex.message);
      }
      navigate(-2);
    }
  };

  // set canSubmit state
  useEffect(() => {
    const curSel = selections.find(
      sel => Number(sel.eventReportSelectionId) === Number(formValues.eventReportSelectionId),
    );
    const condition = (() => {
      if (!curSel) return false;
      if (curSel.commentableYn === 'Y') {
        if (!formValues.eventReportComment || formValues.eventReportComment.length < 1)
          return false;
      }
      return true;
    })();

    setCanSubmit(condition);
  }, [formValues, selections]);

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
    <Container.Page>
      <form onSubmit={handleSubmit(onFormValid)}>
        <Container.Content>
          <div style={{ marginBottom: 8 }}>
            <EventUTypography typographyKey="subHeadingB" colorKey="black90">
              해당 이벤트 게시물을 신고하시겠어요?
            </EventUTypography>
          </div>
          <div style={{ marginBottom: 20 }}>
            <EventUTypography typographyKey="body2" colorKey="red50">
              게시물 허위 신고 시 서비스 이용제한 등의 불이익을 받을 수 있으니 주의해 주세요.
            </EventUTypography>
          </div>
          <Container.Board>
            <Controller
              name="eventReportSelectionId"
              control={control}
              render={({ field: { value, onChange } }) => (
                <EventURadioGroup
                  value={value}
                  onChange={ev => {
                    setValue('eventReportComment', '');
                    onChange(ev);
                  }}>
                  <Container.SelectionGroup>
                    {selections.map(sel => (
                      <Container.Selection key={sel.eventReportSelectionId}>
                        <EventURadio label={sel.selectionDesc} value={sel.eventReportSelectionId} />
                        <Collapse
                          in={
                            sel.commentableYn === 'Y' &&
                            Number(value) === Number(sel.eventReportSelectionId)
                          }>
                          <Controller
                            name="eventReportComment"
                            control={control}
                            render={({ field }) => (
                              <EventUInput
                                {...field}
                                ref={inputRef}
                                placeholder="신고 사유를 입력하세요"
                                maxLength={30}
                                style={{ width: '100%', marginTop: 16 }}
                                onFocus={() => setIsKeyboardVisible(true)}
                                onBlur={() => {
                                  setIsKeyboardVisible(false);
                                }}
                              />
                            )}
                          />
                        </Collapse>
                      </Container.Selection>
                    ))}
                  </Container.SelectionGroup>
                </EventURadioGroup>
              )}
            />
          </Container.Board>
        </Container.Content>
        {service.platform.os === 'android' && (
          <Lifter extraHeight={isKeyboardVisible ? lifterHeight : 0} />
        )}
        <Container.Footer>
          <EventUBtn buttontype="primaryFilled" disabled={!canSubmit} type="submit" fullWidth>
            신고하기
          </EventUBtn>
        </Container.Footer>
      </form>
    </Container.Page>
  );
};

export default EventReportPage;
