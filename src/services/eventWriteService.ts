import { Event } from 'types/event';
import Api from './api';
import dayjs from 'dayjs';
import { PostMessageService } from './messageService';
import { usePostMessage } from 'hooks';

class EventWriteService extends Api {
  constructor() {
    super(`${process.env.REACT_APP_REST_API_URL}/v1/events`);
  }

  requestIsEventExist = async (event: Event.Request.Existence) => {
    const { result } = await this.get<Event.Response.Existence>('/existence', {
      eventApplyUrl: event.eventApplyUrl,
    });

    return result;
  };

  requestRegisterEvent = async (values: Event.Write.DetailFormValues) => {
    // todo: 이미지 등록 api, get imageFileId
    const imageFileId = 1;

    const data: Event.Request.Register = {
      ...values,
      eventImageFileId: imageFileId,
      eventHint: values.eventHint ? values.eventHint : undefined,
      eventStartDt: dayjs(values.eventDtRange.eventStartDt).unix(),
      eventEndDt: dayjs(values.eventDtRange.eventEndDt).unix(),
      eventAnnouncementTypeId: values.eventAnnouncementTypeId
        ? values.eventAnnouncementTypeId
        : undefined,
      eventAnnouncementDt: values.eventAnnouncementDt
        ? dayjs(values.eventAnnouncementDt).unix()
        : undefined,
    };

    const response = await this.post<Event.Response.Register, Event.Request.Register>('', data);
    return response.result;
  };

  requestModifyEvent = async (eventId: number, values: Event.Write.DetailFormValues) => {
    // todo: 이미지 등록 api, get imageFileId
    const imageFileId = 1;

    const data: Event.Request.Register = {
      ...values,
      eventImageFileId: imageFileId,
      eventHint: values.eventHint ? values.eventHint : undefined,
      eventStartDt: dayjs(values.eventDtRange.eventStartDt).unix(),
      eventEndDt: dayjs(values.eventDtRange.eventEndDt).unix(),
      eventAnnouncementTypeId: values.eventAnnouncementTypeId
        ? values.eventAnnouncementTypeId
        : undefined,
      eventAnnouncementDt: values.eventAnnouncementDt
        ? dayjs(values.eventAnnouncementDt).unix()
        : undefined,
    };

    const response = await this.put<Event.Response.Modify, Event.Request.Modify>(
      `/${eventId}`,
      data,
    );
    return response.result;
  };

  /**
   * ...helpers
   */
  convertEventDetailToFormValues = (detail: Event.Response.Detail) => {
    const formValues: Event.Write.DetailFormValues = {
      // step1
      eventApplyUrl: detail.eventApplyUrl || '',
      eventApplyPlatformId: detail.eventApplyPlatformId || 0,
      eventHost: detail.eventHost || '',
      eventImageFile: detail.eventImageUrl || '',
      eventApplyTypeId: detail.eventApplyTypeId || 0,
      // step2
      eventNm: detail.eventNm || '',
      eventHint: detail.eventHint || '',
      eventContent: detail.eventContent || '',
      // step3
      keywordList: detail.keywordList || [],
      eventDtRange: {
        eventStartDt: detail.eventStartDt
          ? dayjs.unix(detail.eventStartDt).format('YYYY.MM.DD')
          : '',
        eventEndDt: detail.eventEndDt ? dayjs.unix(detail.eventEndDt).format('YYYY.MM.DD') : '',
      },
      eventAnnouncementDt: detail.eventAnnouncementDt
        ? dayjs.unix(detail.eventAnnouncementDt).format('YYYY.MM.DD')
        : '',
      eventAnnouncementTypeId: detail.eventAnnouncementTypeId || 0,
      isGuidelineChecked: false,
    };

    return formValues;
  };
}

export { EventWriteService };
