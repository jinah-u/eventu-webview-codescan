# query 작성법

## 1. 작성규칙

- get api는 useQuery를 사용한다.
- get api중 무한 스크롤 관련 api는 useInfiniteQuery를 사용한다.
- insert, update, delete api는 useMutation을 사용한다.
- index.ts 파일에 쿼리를 export한다.
- 쿼리키의 경우 QueryKeyFactory 라이브러리를 사용하여 생성한다.
- 쿼리키는 queryKeys/ 디렉토리에 서비스별로 생성하고 queryKey/index.ts에 export한다.
