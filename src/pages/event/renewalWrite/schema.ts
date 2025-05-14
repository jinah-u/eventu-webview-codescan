import * as yup from 'yup';
import { EventService } from 'services/eventService';
import dayjs from 'dayjs';
import { parserUtils } from 'utils';
import BanWordService from 'services/banWordService';

export type KeywordControlValue = yup.InferType<typeof keywordControlSchema>;

export const keywordSchema = yup.object().shape({
  keywordCategoryId: yup.number(),
  keywordCategoryNm: yup.string(),
  keywordId: yup.number(),
  keywordNm: yup.string(),
  thumbnailImageUrl: yup.string(),
  deleteYn: yup.mixed<'Y' | 'N'>().oneOf(['Y', 'N']),
});

export const keywordControlSchema = yup.object().shape({
  keywordList: yup.array().of(keywordSchema),
  candidateList: yup.array().of(keywordSchema),
  candidate: keywordSchema,
  inputValue: yup.string(),
});

export const applyUrlSchema = yup
  .string()
  .required('올바른 이벤트 주소를 입력해주세요')
  .matches(/^(http|https):\/\//, '올바른 이벤트 주소를 입력해주세요')
  .test((value, ctx) => {
    const groups =
      /^https?:\/\/([-a-zA-Z가-힣0-9@:%._\+~#=]{1,256}\.[a-zA-Z가-힣0-9()]{1,6}([-a-zA-Z0-9가-힣()@:%_+.~#?&//=]*))$/.exec(
        value,
      );
    if (!groups)
      return ctx.createError({
        message: '올바른 이벤트 주소를 입력해주세요',
      });
    if (!groups[1] || groups[1].length < 7)
      return ctx.createError({
        message: '올바른 이벤트 주소를 입력해주세요',
      });

    return true;
  })
  .max(2083, '올바른 이벤트 주소를 입력해주세요');

// 응모 URL 중복 검사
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
    return ctx.createError({ type: 'network-error', message: '네트워크 에러가 발생했습니다' });
  }

  return true;
});

// 금지어 검사
export const banWordApiSchema = yup.string().test(async (value, ctx) => {
  if (!value) {
    return true;
  }

  const { validateEvent } = new BanWordService();
  try {
    const result = await validateEvent(value);
    if (result.length > 0) {
      return ctx.createError({
        message: `입력할 수 없는 단어가 포함되었어요 (${result[0].word}) `,
      });
    }
  } catch (ex: any) {
    return ctx.createError({ type: 'network-error', message: '네트워크 에러가 발생했습니다' });
  }

  return true;
});

// 키워드 금지어 검사
export const keywordBanWordApiSchema = yup.string().test(async (value, ctx) => {
  if (!value) {
    return true;
  }

  const { validateEvent } = new BanWordService();
  const result = await validateEvent(value);
  if (result.length > 0) {
    return ctx.createError({
      type: 'includes-banword',
      message: `입력할 수 없는 단어가 포함되었어요 (${result[0].word}) `,
    });
  }

  return true;
});

// 응모 URL폼
export const applyUrlFormSchema = yup.object({
  eventApplyUrl: applyUrlSchema,
});

// 상세폼 스탭1
export const detailFormStep1Schema = yup.object({
  eventApplyUrl: applyUrlSchema,
  eventApplyPlatformId: yup
    .number()
    .required('플랫폼을 선택해주세요')
    .min(1, '플랫폼을 선택해주세요'),
  eventHost: yup
    .string()
    .transform(value => parserUtils.trimSpecialChars(value))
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

// 상세폼 스탭2
export const detailFormStep2Schema = yup.object({
  eventNm: yup
    .string()
    .transform(value => value?.trim())
    .required('제목을 확인해주세요')
    .min(2, '제목을 확인해주세요')
    .max(30, '제목은 30자 이하이여야 해요'),
  eventHint: yup
    .string()
    .transform(value => value?.trim())
    .max(30, '정답, 힌트는 30자 이하이여야 해요'),
  eventContent: yup
    .string()
    .transform(value => value?.trim())
    .required('최소 10자 이상 입력해주세요')
    .min(10, '최소 10자 이상 입력해주세요')
    .max(300, '내용은 300자 이하이여야 해요'),
});

// 상세폼 스탭3
export const detailFormStep3Schema = yup.object({
  keyword: keywordControlSchema
    .test('category-is-not-selected', '경품 카테고리를 선택해주세요', ({ candidateList }) => {
      if (candidateList?.length === 0) return true;
    })
    .test(
      'keyword-list-is-empty',
      '경품을 입력해주세요',
      ({ keywordList }) => keywordList.length > 0 && keywordList.length <= 5,
    ),
  eventDtRange: yup
    .object()
    .shape({
      eventStartDt: yup.string(),
      eventEndDt: yup.string(),
    })
    .test(
      'event-dt-not-selected',
      '이벤트 기간을 선택해주세요',
      ({ eventStartDt, eventEndDt }) => !!eventStartDt || !!eventEndDt,
    )
    .test(
      'choose-event-start-dt',
      '이벤트 기간을 선택해주세요',
      ({ eventStartDt }) => !!eventStartDt,
    )
    .test('choose-event-end-dt', '이벤트 기간을 선택해주세요', ({ eventEndDt }) => !!eventEndDt),
  eventAnnouncementTypeId: yup.number(),
  eventAnnouncementDt: yup
    .string()
    .test(
      'eventannouncementdt-must-later-then-today',
      '발표일은 오늘 또는 이후여야 해요',
      value => !value || dayjs(value, 'YYYY.MM.DD').isAfter(dayjs().subtract(1, 'day')),
    ),
  isGuidelineChecked: yup
    .bool()
    .required('약관을 확인 후 동의해주세요')
    .oneOf([true], '약관을 확인 후 동의해주세요'),
});

// 상세폼 전체
export const detailFormSchema = detailFormStep3Schema
  .concat(detailFormStep2Schema)
  .concat(detailFormStep1Schema);

// 리뉴얼
export const eventWritePlatformSchema = yup.object({
  eventApplyPlatformId: yup
    .number()
    .required('플랫폼을 선택해주세요')
    .min(1, '플랫폼을 선택해주세요'),
});
export const eventWriteHostSchema = yup.object({
  eventHost: yup
    .string()
    .transform(value => parserUtils.trimSpecialChars(value))
    .required('주최사를 확인해주세요')
    .min(2, '주최사를 확인해주세요')
    .max(15, '주최사는 15자 이하이여야 해요'),
});
export const eventWriteTermsSchema = yup.object({
  isGuidelineChecked: yup
    .bool()
    .required('약관을 확인 후 동의해주세요')
    .oneOf([true], '약관을 확인 후 동의해주세요'),
});
export const eventWriteStep1Schema = yup.object({
  eventNm: yup
    .string()
    .transform(value => value?.trim())
    .required('제목을 확인해주세요')
    .min(2, '이벤트명을 확인해 주세요 (2~30자 제한)'),
  eventApplyUrl: yup
    .string()
    .transform(value => (value ? value.trim() : value))
    .required('올바른 URL 주소를 입력해주세요')
    .transform(value => {
      if (value && !value.startsWith('http://') && !value.startsWith('https://')) {
        return `https://${value}`;
      }
      return value;
    })
    .concat(applyUrlSchema),
  eventImageFile: yup.string(),
  eventImageFileId: yup.number(),
  eventThumbnailImageFileId: yup.number(),
});
export const eventWriteStep2Schema = yup.object({
  eventApplyTypeId: yup
    .number()
    .required('응모방법을 선택해주세요')
    .min(1, '응모방법을 선택해주세요'),
  eventDtRange: yup
    .object()
    .shape({
      eventStartDt: yup.string(),
      eventEndDt: yup.string(),
    })
    .test(
      'event-dt-not-selected',
      '이벤트 기간을 선택해주세요',
      ({ eventStartDt, eventEndDt }) => !!eventStartDt || !!eventEndDt,
    )
    .test(
      'choose-event-start-dt',
      '이벤트 기간을 선택해주세요',
      ({ eventStartDt }) => !!eventStartDt,
    )
    .test('choose-event-end-dt', '이벤트 기간을 선택해주세요', ({ eventEndDt }) => !!eventEndDt),
  eventAnnouncementDt: yup
    .string()
    .test(
      'eventannouncementdt-must-later-then-today',
      '발표일은 오늘 또는 이후여야 해요',
      value => !value || dayjs(value, 'YYYY.MM.DD').isAfter(dayjs().subtract(1, 'day')),
    ),
});
export const eventWriteStep3Schema = yup.object({
  keywordList: yup.array().of(keywordSchema),
});
export const eventWriteStep4Schema = yup.object({
  eventHint: yup
    .string()
    .transform(value => value?.trim())
    .max(30, '정답, 힌트는 30자 이하이여야 해요'),
  eventContent: yup
    .string()
    .transform(value => value?.trim())
    .required('최소 10자 이상 입력해주세요')
    .min(10, '최소 10자 이상 입력해주세요')
    .max(300, '내용은 300자 이하이여야 해요'),
});
