# webview 프로젝트 개발 가이드

## 1. 페이지 구성

- src/pages 폴더에 페이지 컴포넌트를 생성합니다.
- src/pages/index.tsx 파일에 페이지 컴포넌트를 export 합니다.
- src/router의 추가하려는 라우터에 등록합니다.

## 2. 컴포넌트 구성

- 공용 컴포넌트는 src/components 폴더에 생성합니다.
- 페이지 컴포넌트에서 사용하는 컴포넌트는 해당 페이지 폴더에 생성합니다. (pages/home/components/)

## 3. 스타일

- mui 내의 styled() 함수를 사용하여 커스터마이징합니다.

```tsx
export const BasicBtn = styled(Button)<EventUBtnProps>(({ buttontype }) => ({
  fontSize: eventUBtnStyles[buttontype].fontSize,
  fontWeight: eventUBtnStyles[buttontype].fontWeight,
  fontFamily: 'Noto Sans KR',
  height: eventUBtnStyles[buttontype].height,
  borderRadius: eventUBtnStyles[buttontype].borderRadius,
  padding: eventUBtnStyles[buttontype].padding,
  ...(eventUBtnStyles[buttontype].width && { width: eventUBtnStyles[buttontype].width }),
  ...(eventUBtnStyles[buttontype].gap && { gap: eventUBtnStyles[buttontype].gap }),
}));
```

## 4. API

- Api 요청은 src/services/api.ts의 Api 클래스의 인스턴스를 사용합니다.

```tsx
const api = new Api();
api.get<ResponseType>('/api/test').then(res => {
  console.log(res);
});
```

- api 요청은 async/await을 사용하여 비동기 처리됩니다.
- 반드시 서버에 요청할 타입과 반환되는 타입을 정의해주세요.
- src/types/ 디렉토리에 해당 서비스와 관련된 타입과 인터페이스를 모듈로 묶어 정의합니다. [참고 - message.d.ts](src/types/message.d.ts)

## 5. 상태관리

- 클라이언트 내에서 사용되는 상태의 경우에는 src/stores/ 디렉토리에 정의합니다.
- zustand를 사용하여 상태를 관리합니다.

```tsx
// action과 state를 정의합니다.
interface SnackbarAction {
  openToSnackbar: (message: string) => void;
  onClose: () => void;
}
interface SnackbarState {
  open: boolean;
  message: string;
  action?: ReactNode;
}

// custom hook 형태로 사용할 수 있도록 zustand의 create 함수를 사용합니다.
const useSnackbarStore = create<SnackbarState & SnackbarAction>()(
  // 개발에 편하게 사용할 수 있도록 devtools를 사용합니다.
  devtools(
    persist(
      set => ({
        open: false,
        message: '',
        action: null,
        openToSnackbar: (message: string) => set({ open: true, message }),
        onClose: () => set({ open: false }),
      }),
      { name: 'snackbar' },
    ),
  ),
);

export default useSnackbarStore;
```

- react-query를 사용하여 서버에서 데이터를 가져올 때 사용합니다.
