import {
  EventUBtn,
  EventUInput,
  EventURadio,
  EventURadioGroup,
  EventUTypography,
} from 'components';
import * as Container from './component/Container';
import { eventStore } from 'stores';
import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Event } from 'types/event';
import { reportFormDefaultValues } from 'constants/eventReport';
import { Collapse } from '@mui/material';
import useEventQuery from 'queries/useEventQuery';
import { useParams } from 'react-router-dom';
import { PostMessageService } from 'services';
import useEventReportModal from './component/modal/useEventReportModal.hook';
import { AxiosError } from 'axios';
import { useRoute } from 'hooks';

const EventReportPage = () => {
  const service = new PostMessageService();
  const { openConfirmSubmit, openAlertComplete, openAlertError } = useEventReportModal(service);

  const { reportSelections: selections, fetchCodes } = eventStore();

  const pathParams = useParams();
  const eventId = Number(pathParams.eventId) || 0;
  const navigate = useRoute();

  const { control, watch, setValue, handleSubmit } = useForm<Event.Report.FormValues>({
    defaultValues: reportFormDefaultValues,
  });
  const formValues = watch();
  const [canSubmit, setCanSubmit] = useState<boolean>(false);

  const { mutateAsync } = useEventQuery.useRegisterEventReportQuery();

  const onFormValid = async (submitValues: Event.Report.FormValues) => {
    const isConfirm = await openConfirmSubmit();
    if (isConfirm) {
      try {
        await mutateAsync({ eventId, values: submitValues });
        await openAlertComplete();
      } catch (ex) {
        if (!(ex instanceof AxiosError)) throw ex;
        if (!ex.response?.data) throw ex;
        openAlertError(ex.response.data.messages.at(-1));
      }
      navigate({ pathname: 'event' });
    }
  };

  // fetch selectionList from server
  useEffect(() => {
    selections.length === 0 && fetchCodes();
  }, [fetchCodes, selections.length]);

  // set canSubmit state
  useEffect(() => {
    const curSel = selections.find(
      sel => Number(sel.eventReportSelectionId) === Number(formValues.eventReportSelectionId),
    );
    const condition = (() => {
      if (!curSel) return false;
      if (curSel.commentableYn === 'Y') {
        if (!formValues.eventReportComment || formValues.eventReportComment.length < 2)
          return false;
      }
      return true;
    })();

    setCanSubmit(condition);
  }, [formValues, selections]);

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
                                placeholder="신고 사유를 입력하세요"
                                maxLength={50}
                                style={{ width: '100%', marginTop: 16 }}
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
