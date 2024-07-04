import { Mypage, InterestBrandPrize } from 'pages';
import { RouteObject } from 'react-router-dom';
import Profile from 'pages/mypage/mypage/profile';

const mypageRoute: RouteObject = {
  path: 'mypage',
  children: [
    {
      index: true,
      element: <Mypage />,
    },
    {
      path: 'profile',
      element: <Profile />,
    },
    {
      path: 'interest-brand-prize',
      element: <InterestBrandPrize />,
    },
  ],
};
export default mypageRoute;
