import * as yup from 'yup';
import { EventService } from 'services/eventService';
import dayjs from 'dayjs';
import { dateTimeUtils, parserUtils } from 'utils';

export const applyUrlSchema = yup
  .string()
  .required('올바른 이벤트 주소를 입력해주세요')
  .matches(/^(http|https):\/\//, '올바른 이벤트 주소를 입력해주세요')
  .test((value, ctx) => {
    const groups =
      /^(http:\/\/|https:\/\/)([a-z0-9가-힣]+([-.]{1}[a-z0-9가-힣]+)*\.[a-z가-힣]{2,5}(:[0-9]{1,5})?(\/.*)?)$/.exec(
        value,
      );
    if (!groups)
      return ctx.createError({
        message: '올바른 이벤트 주소를 입력해주세요',
      });
    if (!groups[2] || groups[2].length < 7)
      return ctx.createError({
        message: '올바른 이벤트 주소를 입력해주세요',
      });

    return true;
  })
  .max(300, '이벤트 주소는 300자 이하이여야 해요.');

export const applyUrlApiSchema = yup.string().test(async (value, ctx) => {
  if (!value) {
    return ctx.createError({ message: '올바른 이벤트 주소를 입력해주세요' });
  }

  const { requestIsEventExist } = new EventService();
  try {
    const result = await requestIsEventExist({ eventApplyUrl: value });
    if (result.existYn === 'Y') {
      return ctx.createError({ message: '주소와 동일한 중복 이벤트가 있어요' });
    }
  } catch (ex: any) {
    return ctx.createError({ message: ex.message });
  }

  return true;
});

export const applyUrlFormSchema = yup.object({
  eventApplyUrl: applyUrlSchema,
});

export const detailFormStep1Schema = yup.object({
  eventApplyUrl: applyUrlSchema,
  eventApplyPlatformId: yup
    .number()
    .required('플랫폼을 선택해주세요')
    .min(1, '플랫폼을 선택해주세요'),
  eventHost: yup
    .string()
    .transform(value => parserUtils.trimSpaces(value))
    .required('주최사를 확인해주세요')
    .min(2, '주최사를 확인해주세요')
    .max(15, '주최사는 15자 이하이여야 해요'),
  eventImageFile: yup.string(),
  eventImageFileId: yup.number(),
  eventThumbnailImageFileId: yup.number(),
  eventApplyTypeId: yup
    .number()
    .required('응모방법을 선택해주세요')
    .min(1, '응모방법을 선택해주세요'),
});

export const detailFormStep2Schema = yup.object({
  eventNm: yup
    .string()
    .transform(value => value?.trim())
    .required('제목을 확인해주세요')
    .min(2, '제목을 확인해주세요')
    .max(30, '제목은 30자 이하이여야 해요'),
  // todo
  eventHint: yup
    .string()
    .transform(value => value?.trim())
    .max(30, '정답, 힌트는 30자 이하이여야 해요'),
  eventContent: yup
    .string()
    .transform(value => value?.trim())
    .required('최소 10자 이상 입력 후 내용을 확인해주세요')
    .min(10, '최소 10자 이상 입력 후 내용을 확인해주세요')
    .max(300, '내용은 300자 이하이여야 해요'),
});

export const detailFormStep3Schema = yup.object({
  keywordList: yup
    .array<null, Keyword.Keyword>()
    .required('경품을 입력해주세요')
    .test('keyword-list-01', '경품을 입력해주세요', arr => arr.length > 0 && arr.length <= 5),
  eventDtRange: yup
    .object({
      eventStartDt: yup.string().required('이벤트 시작일을 선택해주세요'),
      eventEndDt: yup
        .string()
        .required('이벤트 종료일을 선택해주세요')
        .test(
          'eventenddt-must-later-then-today',
          '이벤트 종료일은 오늘 또는 이후여야 해요',
          value => dayjs(dateTimeUtils.toDayYYYYMMDD()).unix() <= dayjs(value).unix(),
        ),
    })
    .test(
      'event-dt-range-01',
      '이벤트 종료일은 시작일보다 이후여야 해요',
      ({ eventStartDt, eventEndDt }) => dayjs(eventStartDt).unix() <= dayjs(eventEndDt).unix(),
    ),
  eventAnnouncementTypeId: yup.number(),
  eventAnnouncementDt: yup
    .string()
    .test(
      'eventannouncementdt-must-later-then-today',
      '이벤트 발표일은 오늘 또는 이후여야 해요',
      value => !value || dayjs(dateTimeUtils.toDayYYYYMMDD()).unix() <= dayjs(value).unix(),
    ),
  isGuidelineChecked: yup
    .bool()
    .required('약관을 확인 후 동의해주세요')
    .oneOf([true], '약관을 확인 후 동의해주세요'),
});

export const detailFormSchema = detailFormStep3Schema
  .concat(detailFormStep2Schema)
  .concat(detailFormStep1Schema);
