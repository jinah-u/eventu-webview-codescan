/**
 * import { TextareaAutosize } from '@mui/material';
 * https://github.com/mui/base-ui/issues/167
 */
import { styled } from '@mui/material';
import { EventUTextareaProps } from './fromType';
import TextareaAutosize from 'react-textarea-autosize';

const EventUTextarea = styled((props: EventUTextareaProps) => (
  <TextareaAutosize {...props}></TextareaAutosize>
))<EventUTextareaProps>`
  color: ${({ theme }) => theme.palette.black100.main};
  border: 1px solid ${({ theme }) => theme.palette.black20.main};
  ${props => (props.error ? `1px solid ${props.theme.palette.red.main}` : '')}
  border-radius: 12px;
  padding: 16px;
  line-height: 24px;
  resize: none;

  ::placeholder {
    color: ${({ theme }) => theme.palette.black40.main};
  }
  :focus {
    outline: 1px solid ${({ theme }) => theme.palette.brand50.main};
  }
  :disabled {
    color: ${({ theme }) => theme.palette.black10.main};
    background-color: ${({ theme }) => theme.palette.black2.main};
  }
`;

export default EventUTextarea;
