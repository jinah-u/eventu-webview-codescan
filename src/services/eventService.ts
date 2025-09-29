import dayjs from 'dayjs';
import { Event, Pagination } from 'types';
import { dateTimeUtils } from 'utils';
import Api from './api';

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
    const { result, code, messages } = await this.get<Event.Response.Codes>('/codes');
    if (code !== '000000') {
      throw new Error(messages.join(', '));
    }

    return result;
  };

  // 이벤트 존재여부 조회
  requestIsEventExist = async (event: Event.Request.Existence) => {
    const { result, code, messages } = await this.get<Event.Response.Existence>('/existence', {
      eventApplyUrl: event.eventApplyUrl,
    });
    if (code !== '000000') {
      throw new Error(messages.join(', '));
    }

    return result;
  };

  // 이벤트 상세 조회
  requestGetEventDetail = async (eventId: number) => {
    const { result, code, messages } = await this.get<Event.Response.Detail>(`/${eventId}`);
    if (code !== '000000') {
      throw new Error(messages.join(', '), { cause: { result, code } });
    }

    return result;
  };

  // 이벤트 등록
  requestRegisterEvent = async (values: Event.WriteRenewal.EventWriteFormValues) => {
    const {
      eventNm,
      eventContent,
      eventApplyUrl,
      eventApplyTypeId,
      eventApplyPlatformId,
      keywordList,
      eventHost,
    } = values;
    const eventImageFileId = values.eventImageFileId ? values.eventImageFileId : undefined;
    const eventThumbnailImageFileId = values.eventThumbnailImageFileId
      ? values.eventThumbnailImageFileId
      : undefined;
    const eventHint = values.eventHint ? values.eventHint : undefined;
    const eventStartDt = dayjs(values.eventDtRange.eventStartDt, 'YYYY.MM.DD').unix();
    const eventEndDt = dayjs(values.eventDtRange.eventEndDt, 'YYYY.MM.DD').unix();
    const eventAnnouncementDt = values.eventAnnouncementDt
      ? dayjs(values.eventAnnouncementDt, 'YYYY.MM.DD').unix()
      : undefined;

    const data: Event.Request.Register = {
      ...values,
      eventHint,
      eventImageFileId,
      eventThumbnailImageFileId,
      eventStartDt,
      eventEndDt,
      eventAnnouncementDt,
      eventApplyUrl,
      eventNm,
      eventContent,
      eventHost,
      eventApplyTypeId,
      eventApplyPlatformId,
      keywordList,
    };

    const { result, code, messages } = await this.post<
      Event.Response.Register,
      Event.Request.Register
    >(``, data);
    if (code !== '000000') {
      throw new Error(messages.join(', '));
    }

    return result;
  };

  // 이벤트 수정 페이지 진입 가능 여부 조회
  requestCanGoModifyPage = async (eventId: number) => {
    const { code, messages } = await this.get<null>(`/${eventId}/can-go-modify`);
    if (code !== '000000') {
      throw new Error(messages.join(', '));
    }

    return true;
  };

  // 이벤트 수정
  requestModifyEvent = async (eventId: number, values: Event.WriteRenewal.EventWriteFormValues) => {
    const {
      eventNm,
      eventContent,
      eventApplyUrl,
      eventApplyTypeId,
      eventApplyPlatformId,
      keywordList,
      eventHost,
    } = values;
    const eventImageFileId = values.eventImageFileId ? values.eventImageFileId : undefined;
    const eventThumbnailImageFileId = values.eventThumbnailImageFileId
      ? values.eventThumbnailImageFileId
      : undefined;
    const eventHint = values.eventHint ? values.eventHint : undefined;
    const eventStartDt = dayjs(values.eventDtRange.eventStartDt, 'YYYY.MM.DD').unix();
    const eventEndDt = dayjs(values.eventDtRange.eventEndDt, 'YYYY.MM.DD').unix();
    const eventAnnouncementDt = values.eventAnnouncementDt
      ? dayjs(values.eventAnnouncementDt, 'YYYY.MM.DD').unix()
      : undefined;

    const data: Event.Request.Modify = {
      eventHint,
      eventImageFileId,
      eventThumbnailImageFileId,
      eventStartDt,
      eventEndDt,
      eventAnnouncementDt,
      eventApplyUrl,
      eventNm,
      eventContent,
      eventHost,
      eventApplyTypeId,
      eventApplyPlatformId,
      keywordList,
    };

    const { result, code, messages } = await this.put<null, Event.Request.Modify>(
      `/${eventId}`,
      data,
    );
    if (code !== '000000') {
      /**
       * 200104: 수정 가능한 시간 초과
       * 시간이 초과되어 수정하지 못하더라도, 수정에 성공한 것처럼 해달라는 요구사항이 있음.
       * https://www.notion.so/datau/04-20-fa66dbac15c64f9e95dcf51e4de5c845?pvs=4#bcde4bd1b6934c8e9e362ab882707ea3
       */
      if (code === '200104') {
        return result;
      }

      throw new Error(messages.join(', '));
    }

    return result;
  };

  // 이벤트 링크 이동(응모하기) 이력 조회
  requestGetEventLinkHistory = async (eventId: number) => {
    const { result, code, messages } = await this.get<Pagination.Page<Event.Response.LinkHistory>>(
      `/${eventId}/link-history`,
    );
    if (code !== '000000') {
      throw new Error(messages.join(', '));
    }

    return result.list;
  };

  // 이벤트 링크 이동 이력 삽입
  requestRegisterLinkHistory = async (eventId: number) => {
    const { result, code, messages } = await this.post<null, null>(`/${eventId}/link-history`);
    if (code !== '000000') {
      throw new Error(messages.join(', '));
    }

    return result;
  };

  // 이벤트 응모 조회
  requestGetIsApply = async (eventId: number) => {
    const { result, code, messages } = await this.get<Event.Response.Apply>(`/${eventId}/apply`);
    if (code !== '000000') {
      throw new Error(messages.join(', '));
    }

    return result;
  };

  // 이벤트 응모 설정
  requestSetIsApply = async (eventId: number, isApply: boolean) => {
    const data: Event.Request.SetApply = { applyYn: isApply ? 'Y' : 'N' };
    const { result, code, messages } = await this.post<
      Event.Response.SetApply,
      Event.Request.SetApply
    >(`/${eventId}/apply`, data);

    if (code !== '000000') {
      throw new Error(messages.join(', '));
    }

    return result;
  };

  // 이벤트 관심 조회
  requestGetEventInterest = async (eventId: number) => {
    const { result, code, messages } = await this.get<Event.Response.Interest>(
      `${eventId}/interest`,
    );
    if (code !== '000000') {
      throw new Error(messages.join(', '));
    }

    return result;
  };

  // 이벤트 관심 조회 (다 건)
  requestGetEventInterestList = async (eventIds: number[]) => {
    const { result, code, messages } = await this.get<Event.Response.Interest[]>(
      `interest?eventIds=${eventIds}`,
    );
    if (code !== '000000') {
      throw new Error(messages.join(', '));
    }

    return result;
  };

  // 이벤트 관심 수 조회 (다 건)
  requestGetEventInterestCountList = async (eventIds: number[]) => {
    const { result, code, messages } = await this.get<Event.Response.InterestCount[]>(
      `interest/count?eventIds=${eventIds}`,
    );
    if (code !== '000000') {
      throw new Error(messages.join(', '));
    }

    return result;
  };

  // 이벤트 관심 설정
  requestSetEventInterest = async (eventId: number, isInterest: boolean) => {
    const data: Event.Request.SetInterest = { interestYn: isInterest ? 'Y' : 'N' };
    const { result, code, messages } = await this.post<null, Event.Request.SetInterest>(
      `${eventId}/interest`,
      data,
    );
    if (code !== '000000') {
      throw new Error(messages.join(', '));
    }

    return result;
  };

  // 이벤트 신고 조회
  requestGetIsReport = async (eventId: number) => {
    const { result, code, messages } = await this.get<Event.Response.Report>(`${eventId}/report`);
    if (code !== '000000') {
      throw new Error(messages.join(', '));
    }

    return result;
  };

  // 이벤트 신고 등록
  requestRegisterReport = async (eventId: number, values: Event.Report.FormValues) => {
    const data: Event.Request.Report = values;
    const { result, code, messages } = await this.post<null, Event.Request.Report>(
      `${eventId}/reports`,
      data,
    );
    if (code !== '000000') {
      /**
       * 200112: 검수된 이벤트는 신고 불가
       * https://www.notion.so/datau/04-00-a47e11d9c24243c69954d46d713ce589?pvs=4#138fdd70e86c80479799d6aa4e5b49aa
       */
      if (code === '200112') {
        return result;
      }

      throw new Error(messages.join(', '));
    }

    return result;
  };

  // 사용자 작성 목록 조회
  requestGetMemberWriteEventList = async (memberId: number, page: number) => {
    const { result, code, messages } = await this.get<Pagination.Page<Event.Response.List>>(
      `member/${memberId}?page=${page}&perPage=10`,
    );
    if (code !== '000000') {
      throw new Error(messages.join(', '));
    }

    return result;
  };

  // 마이 이벤트 - 관심 목록 조회
  requestGetMyInterestEventList = async (page: number, perPage: number) => {
    const { result, code, messages } = await this.get<Pagination.Page<Event.Response.List>>(
      `member/my/interest?page=${page}&perPage=${perPage}`,
    );
    if (code !== '000000') {
      throw new Error(messages.join(', '));
    }

    return result;
  };

  // 마이 이벤트 - 응모 목록 조회
  requestGetMyApplyEventList = async (page: number, perPage: number) => {
    const { result, code, messages } = await this.get<Pagination.Page<Event.Response.List>>(
      `member/my/apply?page=${page}&perPage=${perPage}`,
    );
    if (code !== '000000') {
      throw new Error(messages.join(', '));
    }

    return result;
  };

  // 마이 이벤트 - 작성 목록 조회
  requestGetMyWriteEventList = async (page: number, perPage: number) => {
    const { result, code, messages } = await this.get<Pagination.Page<Event.Response.List>>(
      `member/my?page=${page}&perPage=${perPage}`,
    );
    if (code !== '000000') {
      throw new Error(messages.join(', '));
    }

    return result;
  };

  requestEventListByHost = async (eventHost: string, page: number) => {
    const { result, code, messages } = await this.get<Pagination.Page<Event.Response.List>>(
      `host/${eventHost}?page=${page}&perPage=${page === 1000 ? 9 : 10}`,
    );
    if (code !== '000000') {
      throw new Error(messages.join(', '));
    }

    return result;
  };

  checkUrlDuplication = async ({ url, eventId }: { url: string; eventId?: number }) => {
    const { result, code, messages } = await this.post<boolean, { url: string; eventId?: number }>(
      `check-url-duplication`,
      { url, eventId },
    );
    if (code !== '000000') {
      throw new Error(messages.join(', '));
    }

    return result;
  };

  checkBonusPoint = async () => {
    const { result, code, messages } = await this.get<Event.Response.BonusPoint>(`bonus-point`);
    if (code !== '000000') {
      throw new Error(messages.join(', '));
    }

    return result;
  };

  /**
   * ...helpers
   */
  convertToFormValues = (detail: Event.Response.Detail) => {
    const formValues: Event.WriteRenewal.EventWriteFormValues = {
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
      keywordList: [...detail.keywordList],
      // step3
      // keyword: {
      //   keywordList: [...detail.keywordList],
      //   candidateList: [],
      //   candidate: undefined,
      //   inputValue: '',
      // },
      eventDtRange: {
        eventStartDt: detail.eventStartDt
          ? dateTimeUtils.dashedYYYYMMDD(dayjs.unix(detail.eventStartDt))
          : '',
        eventEndDt: detail.eventEndDt
          ? dateTimeUtils.dashedYYYYMMDD(dayjs.unix(detail.eventEndDt))
          : '',
      },
      eventAnnouncementDt: detail.eventAnnouncementDt
        ? dateTimeUtils.dashedYYYYMMDD(dayjs.unix(detail.eventAnnouncementDt))
        : '',
      // eventAnnouncementTypeId: detail.eventAnnouncementTypeId || 0,
      isGuidelineChecked: true,
    };

    return formValues;
  };
}

export { EventService };
