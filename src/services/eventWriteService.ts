import * as yup from 'yup';
import { Event } from 'types/event';
import {
  detailFormSchema,
  detailFormStep1Schema,
  detailFormStep2Schema,
} from 'pages/event/write/validator';
import Api from './api';
import dayjs from 'dayjs';

class EventWriteService {
  isWebview;
  api;

  constructor() {
    this.isWebview = !!window.ReactNativeWebView;
    this.api = new Api(`${process.env.REACT_APP_REST_API_URL}/v1/events`);
  }

  checkApplyUrlHandler = async (eventApplyUrl: string) => {
    const path = `/check-apply-url`;
    const query = [{ key: 'eventApplyUrl', value: eventApplyUrl }]
      .map(p => p.key + '=' + p.value)
      .join('&');

    return await this.api.get<null>(path + '?' + query);
  };

  getEventDetailHandler = async (eventId: number) => {
    const path = `/${eventId}`;

    return await this.api.get<Event.Response.Detail>(path);
  };

  registerEventHandler = async (v: Event.Write.DetailFormValues) => {
    const path = '';

    // todo: 이미지 등록 api, get imageFileId
    const imageFileId = 1;
    // convert type
    const data: Event.Request.Register = {
      eventApplyUrl: v.eventApplyUrl,
      eventNm: v.eventNm,
      eventHint: v.eventHint,
      eventContent: v.eventContent,
      eventHost: v.eventHost,
      eventApplyTypeId: v.eventApplyTypeId,
      eventApplyPlatformId: v.eventApplyPlatformId,
      eventStartDt: dayjs(v.eventDtRange.eventStartDt).unix(),
      eventEndDt: dayjs(v.eventDtRange.eventEndDt).unix(),
      eventAnnouncementTypeId: v.eventAnnouncementTypeId ? v.eventAnnouncementTypeId : undefined,
      eventAnnouncementDt: v.eventAnnouncementDt ? dayjs(v.eventAnnouncementDt).unix() : undefined,
      eventImageFileId: imageFileId,
      keywordList: v.keywordList,
    };

    return await this.api.post<Event.Response.Register, Event.Request.Register>(path, data);
  };

  getSchemaByCurrentStep = (step: number) => {
    if (step === 1) return detailFormStep1Schema as yup.ObjectSchema<Event.Write.DetailFormValues>;
    if (step === 2) return detailFormStep2Schema as yup.ObjectSchema<Event.Write.DetailFormValues>;

    return detailFormSchema;
  };

  /**
   * 임시 저장
   */
  saveWriteFormValues = (formValues: Event.Write.DetailFormValues) => {
    if (this.isWebview) {
    } else {
    }
  };

  flushWriteFormValues = () => {
    if (this.isWebview) {
    } else {
    }
  };
}

export { EventWriteService };
