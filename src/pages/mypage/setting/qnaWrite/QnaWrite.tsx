import {
  EventUBtn,
  EventUCheckbox,
  EventUField,
  EventUInput,
  EventUSelect,
  EventUTextarea,
} from 'components';
import EventUHtmlSelect from 'components/forms/EventUHtmlSelect';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { PostMessageService } from 'services';
import { CS } from 'types';
import * as S from './QnaWrite.style';
import { qnaWriteDefaultValues as defaultValues, TERMS_CD, TERMS_CD_DATA } from 'constants/cs';
import { yupResolver } from '@hookform/resolvers/yup';
import { qnaWriteFormSchema } from './schema';
import useCsQuery from 'queries/useCsQuery';
import { useModal } from 'hooks';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { useObjectChangeObserver } from 'hooks/useObjectChangeObserver';
import { useState } from 'react';
import useWindowOpenNavigate from '../../../../hooks/useWindowOpenNavigate.hook';

const QnaWritePage = () => {
  const msgService = new PostMessageService();
  const { isWebView } = msgService;

  const navigate = useCustomNavigate();
  const { openNavigate } = useWindowOpenNavigate();
  const { openSelect, openConfirm, openAlert } = useModal(msgService);

  const registerQna = useCsQuery.useRegisterQnaQuery();
  const { data: qnaCategories } = useCsQuery.useGetQnaCategoriesQuery();

  const { control, handleSubmit, clearErrors } = useForm<CS.QnaWrite>({
    defaultValues,
    resolver: yupResolver(qnaWriteFormSchema),
    mode: 'onSubmit',
    reValidateMode: 'onSubmit',
    shouldFocusError: false,
  });
  const formValues = useWatch<CS.QnaWrite>({ control });
  useObjectChangeObserver(formValues, ({ changedFieldName }) => {
    clearErrors(changedFieldName);
  });

  const onFormValid = async (qna: CS.QnaWrite) => {
    const isConfirm = isWebView
      ? (await openConfirm({
          title: [{ content: '1:1 문의를 접수하시겠어요?' }],
          description: [],
          btns: [
            { title: '취소', btnType: 'primaryOutline' },
            { title: '확인', btnType: 'primaryFilled' },
          ],
        })) === 'pressConfirm'
      : window.confirm('1:1 문의를 접수하시겠어요?');

    if (isConfirm) {
      registerQna
        .mutateAsync(qna)
        .then(async () => {
          isWebView
            ? await openAlert({
                title: [{ content: '문의 접수되었어요\n답변은 1:1 문의에서 확인해주세요' }],
                description: [],
                btns: [{ title: '확인', btnType: 'primaryFilled' }],
              })
            : window.alert('문의 접수되었어요. 답변은 1:1 문의에서 확인해주세요');

          navigate(-1);
        })
        .catch(async ex => {
          await openAlert({
            title: [{ content: '오류가 발생했습니다' }],
            description: [{ content: ex }],
            btns: [{ title: '확인', btnType: 'primaryFilled' }],
          });
        });
    }
  };

  const onFormInvalid = async (invalidFields: unknown) => {
    const firstFieldName = Object.keys(invalidFields as object)[0] as keyof CS.QnaWrite;
    const firstField = document.getElementsByName(firstFieldName)[0];
    firstField && firstField.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  // !!! fixme: os 키보드 공통 처리 후 삭제
  const [isFocusingQuestionContent, setIsFocusingQuestionContent] = useState<boolean>(false);

  return (
    <S.Container>
      {!!qnaCategories && (
        <form onSubmit={handleSubmit(onFormValid, onFormInvalid)}>
          <S.ContentContainer>
            <Controller
              name="questionTitle"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <S.FieldWrapper hasError={!!error}>
                  <EventUField title="제목" light error={!!error} descLeft={error?.message}>
                    <EventUInput
                      {...field}
                      placeholder="제목을 입력해 주세요"
                      error={!!error}
                      maxLength={20}
                    />
                  </EventUField>
                </S.FieldWrapper>
              )}
            />
            <Controller
              name="categoryId"
              control={control}
              render={({ field: { value, ...field }, fieldState: { error } }) => (
                <S.FieldWrapper hasError={!!error}>
                  <EventUField title="문의 유형" light error={!!error} descLeft={error?.message}>
                    <S.NoFocusBorderWrapper>
                      {isWebView ? (
                        <EventUSelect
                          {...field}
                          value={value}
                          selected={!!value}
                          placeholder={
                            qnaCategories.result.list.find(
                              category => category.categoryId === value,
                            )?.categoryTitle || '문의 유형을 선택해 주세요'
                          }
                          error={!!error}
                          onClick={async () => {
                            const selectOptions = qnaCategories.result.list.map(category => ({
                              label: category.categoryTitle,
                              value: category.categoryId,
                            }));
                            const selectedOption = selectOptions.find(
                              option => option.value === value,
                            );

                            const result = await openSelect({
                              selectOptions: selectOptions.map(option => option.label),
                              selectedOption: selectedOption?.label,
                            });
                            const resultOption = selectOptions.find(
                              option => option.label === result,
                            );
                            field.onChange(resultOption?.value || value);
                          }}
                        />
                      ) : (
                        <EventUHtmlSelect
                          {...field}
                          value={value}
                          error={!!error}
                          options={qnaCategories.result.list.map(category => ({
                            label: category.categoryTitle,
                            value: category.categoryId,
                          }))}
                        />
                      )}
                    </S.NoFocusBorderWrapper>
                  </EventUField>
                </S.FieldWrapper>
              )}
            />
            <Controller
              name="questionContent"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <S.FieldWrapper hasError={!!error}>
                  <EventUField
                    title="문의 내용"
                    light
                    error={!!error}
                    descLeft={error?.message}
                    descRight={`${field.value.length}/1000`}>
                    <EventUTextarea
                      {...field}
                      placeholder="내용을 입력해 주세요"
                      error={!!error}
                      minRows={3}
                      maxLength={1000}
                      onFocus={() => {
                        setIsFocusingQuestionContent(true);
                      }}
                      onBlur={() => {
                        setIsFocusingQuestionContent(false);
                        field.onBlur();
                      }}
                    />
                  </EventUField>
                </S.FieldWrapper>
              )}
            />
            <Controller
              name="isAgree"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <S.FieldWrapper hasError={!!error}>
                  <EventUField error={!!error} descLeft={error?.message}>
                    <EventUCheckbox
                      {...field}
                      label={
                        TERMS_CD_DATA[TERMS_CD.TERM_OF_PRIVACY_QNA_FOR_3RD_PART_TRANSFER].termsTitle
                      }
                      arrow
                      onClickArrow={ev => {
                        ev.preventDefault();
                        openNavigate(
                          `/mypage/setting/terms/${TERMS_CD.TERM_OF_PRIVACY_QNA_FOR_3RD_PART_TRANSFER}`,
                        );
                      }}
                    />
                  </EventUField>
                </S.FieldWrapper>
              )}
            />
          </S.ContentContainer>
          <S.Lifter
            extraHeight={
              msgService.platform.os === 'android' && isFocusingQuestionContent ? 200 : 0
            }
          />
          <S.FooterContainer>
            <EventUBtn type="submit" buttontype="primaryFilled" fullWidth>
              문의하기
            </EventUBtn>
          </S.FooterContainer>
        </form>
      )}
    </S.Container>
  );
};

export default QnaWritePage;
