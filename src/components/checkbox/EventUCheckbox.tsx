import { Checkbox, FormControlLabel, FormControlLabelProps, styled } from '@mui/material';
import EventUTypography from 'components/typography/EventUTypography';
import { ReactComponent as DisabledIcon } from 'assets/icons/checkbox_disabled_icon.svg';
import { ReactComponent as UncheckedIcon } from 'assets/icons/checkbox_outline_unchecked_icon.svg';
import { forwardRef } from 'react';
import { ArrowIcon } from 'assets/icons/ArrowIcon';

interface EventUCheckboxProps extends Omit<FormControlLabelProps, 'control'> {
  label: React.ReactNode;
  arrow?: boolean;
  onClickArrow?: (ev: React.MouseEvent<any, MouseEvent>) => unknown;
}

const S = {
  FormControlLabel: styled(FormControlLabel)<{ arrow?: EventUCheckboxProps['arrow'] }>(
    ({ arrow }) => (arrow ? { marginRight: -10 } : {}),
  ),
  Checkbox: styled(Checkbox)({}),
  Label: {
    Container: styled('div')(() => ({
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: '100%',
    })),
  },
  Arrow: {
    Wrapper: styled('div')(({ theme }) => ({
      color: theme.palette.black40.main,
      padding: '10px',
    })),
    Icon: styled(ArrowIcon)({ display: 'block', width: 16, height: 16 }),
  },
};

const EventUCheckbox = forwardRef<HTMLInputElement, EventUCheckboxProps>(
  ({ label, disabled, arrow, onClickArrow, ...props }, ref) => (
    <S.FormControlLabel
      {...props}
      ref={ref}
      disabled={disabled}
      arrow={arrow}
      disableTypography
      control={<S.Checkbox icon={disabled ? <DisabledIcon /> : <UncheckedIcon />} />}
      label={
        <S.Label.Container>
          <EventUTypography typographyKey="body2" colorKey={disabled ? 'black40' : 'black90'}>
            {label}
          </EventUTypography>
          {!!arrow && (
            <S.Arrow.Wrapper onClick={onClickArrow}>
              <S.Arrow.Icon />
            </S.Arrow.Wrapper>
          )}
        </S.Label.Container>
      }
    />
  ),
);
export default EventUCheckbox;
