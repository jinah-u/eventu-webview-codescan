# 깃 전략

## 1. 브랜치 전략

- master: 상용 배포된 릴리즈 버전
- develop: 개발기 통합 브랜치(개발 + QA)
- feature: 기능별 개발 브랜치(add function and fix bug)
- release: 릴리즈 준비 브랜치(상용 + QA)
- hotfix: 긴급 버그 수정 브랜치(master 브랜치 버그 수정)

## 2. 개발 프로세스

![git flow](https://nvie.com/img/git-model@2x.png)

```mermaid
flowchart TD
  M[master]
  D[develop]
  F[feature]
  R[release]
  H[hotfix]
  C1{다음 버전 개발?}
  C2{개발 완료?}
  C3{QA 통과?}

  M --> C1
  C1 --> |yes| D
  C1 --> |no hotfix| H
  H --> |pull request| M
  D --> C2
  C2 --> |no, 개발진행| F
  F --> |pull request| D
  C2 --> |yes, 릴리즈 준비| R
  R --> C3
  C3 --> |no, QA진행| D
  C3 --> |yes, 릴리즈| M

```

### 2.1. hotfix

- master 브랜치에 버그 수정이 필요한 경우 hotfix 브랜치를 생성하여 수정 후 master 브랜치에 병합한다.
- hotfix 브랜치는 hotfix/\*로 생성한다.
- master에 병합되면 develop 브랜치는 master 브랜치를 pull하여 최신화 한다.

### 2.2. feature

- 기능별로 feature 브랜치를 생성하여 개발한다.
- feature 브랜치는 feature/\*로 생성한다.
- 개발이 완료되면 develop 브랜치에 병합한다.
- develop 브랜치에 병합되면 feature 브랜치는 develop 브랜치를 pull하여 최신화 한다.

### 2.3. release

- release 브랜치를 생성하여 QA를 진행한다.
- QA에서 버그가 발견되면, develop 브랜치에서 수정 후 release 브랜치에 병합한다.
- QA가 통과되면 master 브랜치에 병합한다.
- master 브랜치에 병합되면 release 브랜치는 master 브랜치를 pull하여 최신화 한다.

## 3. 참고문헌

- [a successful git branching model](https://nvie.com/posts/a-successful-git-branching-model/)
- [실무에서 사용되는 git flow 사용법](https://medium.com/corca/%EC%8B%A4%EB%AC%B4%EC%97%90%EC%84%9C-%EC%82%AC%EC%9A%A9%EB%90%98%EB%8A%94-git-flow-%EC%82%AC%EC%9A%A9%EB%B2%95-aka-app%EA%B0%9C%EB%B0%9C%EC%97%90-%EC%93%B0%EC%9D%B4%EB%8A%94-git-flow-%EB%B8%8C%EB%9E%9C%EC%B9%AD-%EC%A0%84%EB%9E%B5-9e860d7ce771)
