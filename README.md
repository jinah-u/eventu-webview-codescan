# webview.eventu.co.kr

<!--toc:start-->

- [webview.eventu.co.kr](#webvieweventucokr)
  - [1. 개요](#1-개요)
  - [2. 프로젝트 구조](#2-프로젝트-구조)
  - [3. 프로젝트 실행](#3-프로젝트-실행)
  - [4. 프로젝트 배포](#4-프로젝트-배포)
  - [5. 라이브러리](#5-라이브러리)
  - [6. 커밋 메시지 규칙](#6-커밋-메시지-규칙)
  - [7. product structure](#7-product-structure)
  <!--toc:end-->

## 1. 개요

- 이 프로젝트는 이벤트유 앱 내의 웹뷰에서 기동되는 웹 프로젝트입니다.
- SPA(Single Page Application)로 개발되었습니다.
- React.js를 사용하여 개발되었습니다.
- node version : pre: ~~18.19.1~~ cur: 20.18.0
- package manager : yarn

## 2. 프로젝트 구조

## 3. 프로젝트 실행

```bash
yarn install & yarn start
```

## 4. 프로젝트 배포

- 개발기 배포 -> development branch 병합 후
- 상용기 배포 -> master branch 병합 후
- 개발기 정기배포, 월 ~ 금 09:00, 13:00, 17:00
- 커밋 메시지 작성 시,

```bash
yarn cm
```

## 5. 라이브러리

- [package.json](./package.json) 참고
- [Day.js(dateFormat)](https://day.js.org/en/)
- [axios(fetching, error handle)](https://axios-http.com/kr/docs/intro)
- [react-query(서버 상태관리, 캐싱)](https://react-query.tanstack.com/)
- [queryKeyFactory(쿼리키 생성)](https://www.npmjs.com/package/@lukemorales/query-key-factory)
- [zustand(클라이언트 상태관리)](https://github.com/pmndrs/zustand)
- [react-router(라우트)](https://reactrouter.com/en/main)
- [react-testing-library(test)](https://testing-library.com/docs/react-testing-library/intro)
- [react-hook-form(유효성검사)](https://react-hook-form.com/)

## 6. 커밋 메시지 규칙

- [convetional commit](https://www.conventionalcommits.org/en/v1.0.0/) 참고

## 7. product structure

- Page Layer
  라우터에 등록되는 페이지 구성에 쓰이는 컴포넌트들.
- Component Layer
  라우터에 등록되지 않는 페이지 구성에 쓰이는 컴포넌트들.
- Business Layer
  - hooks
  - services
    특정 API의 Success handler에 대한 함수나 error handler 함수 등이 담겨있음.
    비즈니스 로직이 hook형태인 것은 hooks, 함수 형태인 것은 services에 담겨있음.
- Store Layer
  - queries(tanstack-query)
  - stores(zustand)
- Utility Layer
  - apis
    - 통신에 사용되는 함수들이 담겨있음.
  - utils
    - 유틸리티 함수들이 담겨있음.

[우아콘 2023 - 프론트엔드 상태관리 실전편 (youtube)](https://www.youtube.com/watch?v=nkXIpGjVxWU&ab_channel=%EC%9A%B0%EC%95%84%ED%95%9C%ED%85%8C%ED%81%AC)
[우아콘2023 - 프론트엔드 상태관리 실전편 (블로그)](https://velog.io/@hyeon9782/%EC%9A%B0%EC%95%84%EC%BD%98-2023-%ED%94%84%EB%A1%A0%ED%8A%B8%EC%97%94%EB%93%9C-%EC%83%81%ED%83%9C%EA%B4%80%EB%A6%AC-%EC%8B%A4%EC%A0%84-%ED%8E%B8-with-React-Query-Zustand)

<<<<<<< HEAD
- dev
=======

- deploy dev
>>>>>>> feat/design-work
