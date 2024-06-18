import { Mypage, InterestBrandPrize } from 'pages';
import { RouteObject } from 'react-router-dom';

const mypageRoute: RouteObject = {
  path: 'mypage',
  children: [
    {
      index: true,
      element: <Mypage />,
    },
    {
      path: 'interest-brand-prize',
      element: <InterestBrandPrize />,
    },
  ],
};
export default mypageRoute;
