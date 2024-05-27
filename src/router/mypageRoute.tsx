import Mypage from 'pages/mypage/Mypage';
import { RouteObject } from 'react-router-dom';

const mypageRoute: RouteObject = {
  path: 'mypage',
  children: [
    {
      index: true,
      element: <Mypage />,
    },
  ],
};
export default mypageRoute;
