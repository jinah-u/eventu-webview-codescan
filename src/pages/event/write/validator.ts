import * as yup from 'yup';
import { Event } from 'types/event';
import { EventWriteService } from 'services/eventWriteService';
import dayjs from 'dayjs';

export const applyUrlSchema = yup
  .string()
  .required('이벤트 응모 URL을 입력해야 합니다.')
  .matches(/^(http|https):\/\//, '이벤트 응모 URL은 http:// 또는 https://로 시작해야 합니다.')
  .test((value, ctx) => {
    const groups = /^(http|https):\/\/([a-zA-Z0-9\-.]+\.[a-zA-Z]{1,}(\/\S*)?)$/.exec(value);
    if (!groups)
      return ctx.createError({
        message: '이벤트 응모 URL은 http(s)://eventu.co.kr 와 같은 URL형식이어야 합니다.',
      });
    if (!groups[2] || groups[2].length < 7)
      return ctx.createError({
        message: '이벤트 응모 URL은 http(s)를 제외하고 7자 이상이어야 합니다.',
      });

    return true;
  });

export const applyUrlApiSchema = yup.string().test(async (value, ctx) => {
  const eventWriteService = new EventWriteService();
  const { code } = await eventWriteService.checkApplyUrlHandler(value || '');
  // URL 중복 시
  if (code === '200102') return ctx.createError({ message: '중복된 이벤트 URL이 있습니다.' });
  // 형식 불일치 시
  if (code === '400001') return ctx.createError({ message: 'URL 형식이 맞지 않습니다.' });
  return code === '000000';
});

export const applyUrlFormSchema = yup.object({
  eventApplyUrl: applyUrlApiSchema.concat(applyUrlSchema),
});

export const detailFormStep1Schema = yup.object({
  eventApplyUrl: applyUrlSchema,
  eventApplyTypeId: yup
    .number()
    .required('응모 유형을 선택해야 합니다.')
    .min(1, '응모 유형을 선택해야 합니다.'),
  eventHost: yup
    .string()
    .required('주최사명은 필수 값입니다.')
    .min(2, '주최사명은 2자 이상이어야 합니다.')
    .max(15, '주최사명은 15자 이하여야 합니다.'),
  eventImageFile: yup.string(),
  eventApplyPlatformId: yup.number().required('응모 플랫폼을 선택해야 합니다.'),
});

export const detailFormStep2Schema = yup.object({
  eventNm: yup
    .string()
    .required('이벤트명을 작성해야 합니다.')
    .min(2, '이벤트명은 2자 이상이어야 합니다.')
    .max(30, '이벤트명은 30자 이하여야 합니다.'),
  eventContent: yup
    .string()
    .required('이벤트 내용을 작성해야 합니다.')
    .min(10, '이벤트 내용은 10자 이상이어야 합니다.')
    .max(300, '이벤트 내용은 300자 이하여야 합니다.'),
  eventHint: yup.string().max(30, '힌트는 30자 이하여야 합니다.'),
});

export const detailFormStep3Schema = yup.object({
  keywordList: yup
    .array<null, Event.Keyword>()
    .required('이벤트 키워드를 작성해야 합니다.')
    .test(
      'keyword-list-01',
      '키워드는 1개에서 5개 사이어야 합니다.',
      arr => arr.length > 0 && arr.length <= 5,
    ),
  eventDtRange: yup
    .object({
      eventStartDt: yup.string().required('이벤트 시작일은 필수 필드입니다.'),
      eventEndDt: yup.string().required('이벤트 종료일은 필수 필드입니다.'),
    })
    .test(
      'event-dt-range-01',
      '이벤트 시작일이 종료일보다 빨라야 합니다.',
      ({ eventStartDt, eventEndDt }) => dayjs(eventStartDt).unix() <= dayjs(eventEndDt).unix(),
    ),
  eventAnnouncementTypeId: yup.number(),
  eventAnnouncementDt: yup.string(),
  isGuidelineChecked: yup
    .bool()
    .required('이벤트 가이드라인은 필수 필드입니다.')
    .oneOf([true], '가이드라인을 준수해야 합니다.'),
});

export const detailFormSchema = detailFormStep3Schema
  .concat(detailFormStep2Schema)
  .concat(detailFormStep1Schema);
