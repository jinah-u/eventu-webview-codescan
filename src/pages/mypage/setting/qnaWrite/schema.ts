import * as yup from 'yup';

export const qnaWriteFormSchema = yup.object({
  questionTitle: yup
    .string()
    .min(2, '제목을 확인해주세요')
    .max(20, '제목을 확인해주세요')
    .required(),
  categoryId: yup.number().min(1, '문의 유형을 확인해주세요').required(),
  questionContent: yup
    .string()
    .min(10, '최소 10자 이상 입력해주세요')
    .max(1000, '최대 1000자 이하로 입력해주세요')
    .required(),
  isAgree: yup.boolean().oneOf([true], '약관을 확인 후 동의해주세요').required(),
});
