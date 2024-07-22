import { styled } from '@mui/material';
import { EventUField, EventUInput } from 'components';
import { Controller, useForm } from 'react-hook-form';
import { QnaWrite } from 'types/cs';

const S = {
  Container: styled('div')``,
};

const QnaDetailPage = () => {
  const { control } = useForm<QnaWrite>();

  return (
    <S.Container>
      <form>
        <Controller
          name="questionTitle"
          control={control}
          render={({ field, fieldState: { error } }) => (
            <EventUField>
              <EventUInput {...field} />
            </EventUField>
          )}
        />
      </form>
    </S.Container>
  );
};

export default QnaDetailPage;
