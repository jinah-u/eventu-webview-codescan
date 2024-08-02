import { Event } from 'types/event';
import Api, { Page } from './api';
import dayjs from 'dayjs';
import { dateTimeUtils } from 'utils';

class EventService extends Api {
  constructor() {
    super(`${process.env.REACT_APP_REST_API_URL}/v1/events`);

    this.instance.interceptors.request.use(config => {
      const accessToken = localStorage.getItem('accessToken');
      config.headers.set('Authorization', `Bearer ${accessToken}`);

      if (process.env.REACT_APP_REST_ENV === 'DEV') {
        config.headers.set('Authorization', 'KJOR756465');
      }

      return config;
    });

    this.instance.interceptors.response.use(
      response => {
        return response;
      },
      error => {
        return Promise.reject(error);
      },
    );
  }

  // 코드성 데이터 조회
  requestGetEventCodes = async () => {
    const { result } = await this.get<Event.Response.Codes>('/codes');
    return result;
  };

  // 이벤트 존재여부 조회
  requestIsEventExist = async (event: Event.Request.Existence) => {
    const { result } = await this.get<Event.Response.Existence>('/existence', {
      eventApplyUrl: event.eventApplyUrl,
    });

    return result;
  };

  // 이벤트 상세 조회
  requestGetEventDetail = async (eventId: number) => {
    const { result } = await this.get<Event.Response.Detail>(`/${eventId}`);
    return result;
  };

  // 이벤트 등록
  requestRegisterEvent = async (values: Event.Write.DetailFormValues) => {
    // convert type of fields
    const eventHint = values.eventHint ? values.eventHint : undefined;
    const eventImageFileId = values.eventImageFileId ? values.eventImageFileId : undefined;
    const eventThumbnailImageFileId = values.eventThumbnailImageFileId
      ? values.eventThumbnailImageFileId
      : undefined;
    const eventStartDt = dayjs(values.eventDtRange.eventStartDt).unix();
    const eventEndDt = dayjs(values.eventDtRange.eventEndDt).unix();
    const eventAnnouncementTypeId = values.eventAnnouncementTypeId
      ? values.eventAnnouncementTypeId
      : undefined;
    const eventAnnouncementDt = values.eventAnnouncementDt
      ? dayjs(values.eventAnnouncementDt).unix()
      : undefined;

    const data: Event.Request.Register = {
      ...values,
      eventHint,
      eventImageFileId,
      eventThumbnailImageFileId,
      eventStartDt,
      eventEndDt,
      eventAnnouncementTypeId,
      eventAnnouncementDt,
    };

    const response = await this.post<Event.Response.Register, Event.Request.Register>('', data);
    return response.result;
  };

  // 이벤트 수정
  requestModifyEvent = async (eventId: number, values: Event.Write.DetailFormValues) => {
    // convert type of fields
    const eventHint = values.eventHint ? values.eventHint : undefined;
    const eventImageFileId = values.eventImageFileId ? values.eventImageFileId : undefined;
    const eventThumbnailImageFileId = values.eventThumbnailImageFileId
      ? values.eventThumbnailImageFileId
      : undefined;
    const eventStartDt = dayjs(values.eventDtRange.eventStartDt).unix();
    const eventEndDt = dayjs(values.eventDtRange.eventEndDt).unix();
    const eventAnnouncementTypeId = values.eventAnnouncementTypeId
      ? values.eventAnnouncementTypeId
      : undefined;
    const eventAnnouncementDt = values.eventAnnouncementDt
      ? dayjs(values.eventAnnouncementDt).unix()
      : undefined;

    const data: Event.Request.Register = {
      ...values,
      eventHint,
      eventImageFileId,
      eventThumbnailImageFileId,
      eventStartDt,
      eventEndDt,
      eventAnnouncementTypeId,
      eventAnnouncementDt,
    };

    const response = await this.put<null, Event.Request.Modify>(`/${eventId}`, data);
    return response.result;
  };

  // 이벤트 링크 이동(응모하기) 이력 조회
  requestGetEventLinkHistory = async (eventId: number) => {
    const { result } = await this.get<Page<Event.Response.LinkHistory>>(`/${eventId}/link-history`);
    return result?.list;
  };

  // 이벤트 링크 이동 이력 삽입
  requestRegisterLinkHistory = async (eventId: number) => {
    const { result } = await this.post<null, null>(`/${eventId}/link-history`);
    return result;
  };

  // 이벤트 응모 조회
  requestGetIsApply = async (eventId: number) => {
    const { result } = await this.get<Event.Response.ApplyYn>(`/${eventId}/apply`);
    return result;
  };

  // 이벤트 응모 설정
  requestSetIsApply = async (eventId: number, isApply: boolean) => {
    const data: Event.Response.ApplyYn = { applyYn: isApply ? 'Y' : 'N' };
    const { result } = await this.post<Event.Response.ApplyYn, Event.Request.SetApply>(
      `/${eventId}/apply`,
      data,
    );
    return result;
  };

  // 이벤트 응모완료 이력 조회
  requestGetEventApplyHistory = async (eventId: number) => {
    const { result } = await this.get<Page<Event.Response.ApplyHistory>>(
      `/${eventId}/apply-history`,
    );
    return result?.list;
  };

  // 이벤트 응모완료 이력 삽입
  requestRegisterApplyHistory = async (eventId: number) => {
    const { result } = await this.post<Event.Response.RegisterApplyHistory, null>(
      `/${eventId}/apply-history`,
    );
    return result;
  };

  // 이벤트 관심 조회
  requestGetEventInterest = async (eventId: number) => {
    const { result } = await this.get<Event.Response.Interest>(`${eventId}/interest`);
    return result;
  };

  // 이벤트 관심 설정
  requestSetEventInterest = async (eventId: number, isInterest: boolean) => {
    const data: Event.Request.SetInterest = { interestYn: isInterest ? 'Y' : 'N' };
    const { result } = await this.post<null, Event.Request.SetInterest>(
      `${eventId}/interest`,
      data,
    );

    return result;
  };

  // 이벤트 신고 조회
  requestGetIsReport = async (eventId: number) => {
    const { result } = await this.get<Event.Response.ReportYn>(`${eventId}/report`);
    return result;
  };

  // 이벤트 신고 등록
  requestRegisterReport = async (eventId: number, values: Event.Report.FormValues) => {
    const data: Event.Request.Report = values;
    const { result } = await this.post<null, Event.Request.Report>(`${eventId}/reports`, data);
    return result;
  };

  // 사용자 작성 목록 조회
  requestGetMemberWriteEventList = async (memberId: number, page: number) => {
    const { result } = await this.get<Page<Event.Response.List>>(
      `member/${memberId}?page=${page}&perPage=10`,
    );
    return result;
  };

  // 마이 이벤트 - 관심 목록 조회
  requestGetMyInterestEventList = async (page: number) => {
    const { result } = await this.get<Page<Event.Response.List>>(
      `member/my/interest?page=${page}&perPage=10`,
    );
    return result;
  };

  // 마이 이벤트 - 응모 목록 조회
  requestGetMyApplyEventList = async (page: number) => {
    const { result } = await this.get<Page<Event.Response.List>>(
      `member/my/apply?page=${page}&perPage=10`,
    );
    return result;
  };

  // 마이 이벤트 - 작성 목록 조회
  requestGetMyWriteEventList = async (page: number) => {
    const { result } = await this.get<Page<Event.Response.List>>(
      `member/my?page=${page}&perPage=10`,
    );
    return result;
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
      eventImageFileId: detail.eventImageFileId || 0,
      eventThumbnailImageFileId: detail.eventThumbnailImageFileId || 0,
      eventApplyTypeId: detail.eventApplyTypeId || 0,
      // step2
      eventNm: detail.eventNm || '',
      eventHint: detail.eventHint || '',
      eventContent: detail.eventContent || '',
      // step3
      keywordList: detail.keywordList || [],
      eventDtRange: {
        eventStartDt: detail.eventStartDt
          ? dateTimeUtils.YYYYMMDD(dayjs.unix(detail.eventStartDt))
          : '',
        eventEndDt: detail.eventEndDt ? dateTimeUtils.YYYYMMDD(dayjs.unix(detail.eventEndDt)) : '',
      },
      eventAnnouncementDt: detail.eventAnnouncementDt
        ? dateTimeUtils.YYYYMMDD(dayjs.unix(detail.eventAnnouncementDt))
        : '',
      eventAnnouncementTypeId: detail.eventAnnouncementTypeId || 0,
      isGuidelineChecked: true,
    };

    return formValues;
  };
}

export { EventService };
