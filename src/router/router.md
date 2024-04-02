# router 작성법

## 1. route의 element는 pages의 모듈에 대응되야 한다.

## 2. 서비스별 route는 nested route로 작성한다.

```ts
// 예시
const route = {
  path: '/service',
  element: <ServiceLayout />,
  children: [
    { path: '/', element: <Service /> },
    { path: '/:id', element: <ServiceDetail /> },
  ],
}
```
