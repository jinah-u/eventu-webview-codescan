import { ButtonBase, ButtonBaseProps, styled } from '@mui/material';
import { EventUComponentStyleProps } from 'components/forms/fromType';
import { forwardRef } from 'react';

interface ButtonStyleProps extends EventUComponentStyleProps {
  selected?: boolean;
}
const StyledButton = styled(ButtonBase)<ButtonStyleProps>(({ theme, selected }) => ({
  ...theme.typography.body2,
  color: selected ? theme.palette.black100.main : theme.palette.black40.main,
  width: '100%',
  padding: '16px 8px',
  border: `1px solid ${selected ? theme.palette.brand50.main : theme.palette.black20.main}`,
  borderRadius: 12,
}));

export const AnnouncementTypeButton = forwardRef<
  HTMLButtonElement,
  ButtonStyleProps & ButtonBaseProps
>((props, ref) => <StyledButton {...props} ref={ref} />);
