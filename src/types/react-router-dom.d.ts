import 'react-router-dom';
import { NavigateFunction } from 'react-router-dom';

declare module 'react-router-dom' {
  export function useNavigate(): NavigateFunction;
}
