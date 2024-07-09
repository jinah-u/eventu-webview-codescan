import * as yup from 'yup';
import { EventService } from 'services/eventService';
import dayjs from 'dayjs';
import { dateTimeUtils, parserUtils } from 'utils';

export const applyUrlSchema = yup
  .string()
  .required('이벤트 응모 URL을 입력해주세요.')
  .matches(/^(http|https):\/\//, '이벤트 응모 URL은 http:// 또는 https://로 시작해야 해요.')
  .test((value, ctx) => {
    const groups =
      /^(http:\/\/|https:\/\/)([a-z0-9가-힣]+([-.]{1}[a-z0-9가-힣]+)*\.[a-z가-힣]{2,5}(:[0-9]{1,5})?(\/.*)?)$/.exec(
        value,
      );
    if (!groups)
      return ctx.createError({
        message: '이벤트 응모 URL은 http(s)://eventu.co.kr 와 같은 URL형식이여야 해요.',
      });
    if (!groups[2] || groups[2].length < 7)
      return ctx.createError({
        message: '이벤트 응모 URL은 http(s)를 제외하고 7자 이상이여야 해요.',
      });

    return true;
  })
  .max(300, '이벤트 응모 URL은 300자 이하이여야 해요.');

export const applyUrlApiSchema = yup.string().test(async (value, ctx) => {
  if (!value) return ctx.createError({ message: '이벤트 응모 URL을 입력해주세요.' });

  const result = await new EventService().requestIsEventExist({ eventApplyUrl: value });
  if (!result || result.existYn === 'Y')
    return ctx.createError({ message: '중복된 이벤트 응모 URL이 있어요.' });

  return true;
});

export const applyUrlFormSchema = yup.object({
  eventApplyUrl: applyUrlSchema,
});

export const detailFormStep1Schema = yup.object({
  eventApplyUrl: applyUrlSchema,
  eventApplyPlatformId: yup
    .number()
    .required('응모 플랫폼을 선택해 주세요.')
    .min(1, '응모 플랫폼을 선택해 주세요.'),
  eventHost: yup
    .string()
    .transform(value => parserUtils.trimSpaces(value))
    .required('주최사명을 작성해주세요.')
    .min(2, '주최사명은 2자 이상이여야 해요.')
    .max(15, '주최사명은 15자 이하여야 해요.'),
  eventImageFile: yup.string(),
  eventImageFileId: yup.number(),
  eventThumbnailImageFileId: yup.number(),
  eventApplyTypeId: yup
    .number()
    .required('응모 유형을 선택해 주세요.')
    .min(1, '응모 유형을 선택해 주세요.'),
});

export const detailFormStep2Schema = yup.object({
  eventNm: yup
    .string()
    .transform(value => value?.trim())
    .required('이벤트명을 작성해주세요.')
    .min(2, '이벤트명은 2자 이상이여야 해요.')
    .max(30, '이벤트명은 30자 이하이여야 해요.'),
  eventHint: yup
    .string()
    .transform(value => value?.trim())
    .test(
      'empty-or-range-2-30',
      '힌트는 공란이거나 2자에서 30자 사이여야 해요.',
      s => !s || (s.length >= 2 && s.length <= 30),
    ),
  eventContent: yup
    .string()
    .transform(value => value?.trim())
    .required('이벤트 내용을 작성해주세요.')
    .min(10, '이벤트 내용은 10자 이상이여야 해요.')
    .max(300, '이벤트 내용은 300자 이하이여야 해요.'),
});

export const detailFormStep3Schema = yup.object({
  keywordList: yup
    .array<null, Keyword.Keyword>()
    .required('이벤트 키워드를 작성해주세요.')
    .test(
      'keyword-list-01',
      '키워드는 1개에서 5개 사이여야 해요.',
      arr => arr.length > 0 && arr.length <= 5,
    ),
  eventDtRange: yup
    .object({
      eventStartDt: yup.string().required('이벤트 시작일을 선택해주세요.'),
      eventEndDt: yup
        .string()
        .required('이벤트 종료일을 선택해주세요.')
        .test(
          'eventenddt-must-later-then-today',
          '이벤트 종료일은 오늘 또는 이후여야 해요.',
          value => dayjs(dateTimeUtils.toDayYYYYMMDD()).unix() <= dayjs(value).unix(),
        ),
    })
    .test(
      'event-dt-range-01',
      '이벤트 시작일이 종료일보다 빨라야 해요.',
      ({ eventStartDt, eventEndDt }) => dayjs(eventStartDt).unix() <= dayjs(eventEndDt).unix(),
    ),
  eventAnnouncementTypeId: yup.number(),
  eventAnnouncementDt: yup
    .string()
    .test(
      'eventannouncementdt-must-later-then-today',
      '이벤트 발표일은 오늘 또는 이후여야 해요.',
      value => !value || dayjs(dateTimeUtils.toDayYYYYMMDD()).unix() <= dayjs(value).unix(),
    ),
  isGuidelineChecked: yup
    .bool()
    .required('약관을 확인 후 동의해주세요.')
    .oneOf([true], '약관을 확인 후 동의해주세요.'),
});

export const detailFormSchema = detailFormStep3Schema
  .concat(detailFormStep2Schema)
  .concat(detailFormStep1Schema);
