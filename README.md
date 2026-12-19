# DFLUID 프론트엔드 과제

## 1. 프로젝트 소개

프로필, 뉴스레터, 장소 탐색으로 구성한 반응형 웹 페이지입니다.

## 2. 기술 스택

| 구분                | 사용 기술                           |
| ------------------- | ----------------------------------- |
| UI 및 라우팅        | React 19, TypeScript, React Router  |
| 스타일링            | MUI, Emotion                        |
| 데이터 요청 및 캐싱 | Axios, TanStack Query, localStorage |
| 서버 및 외부 API    | Vercel Functions, Unsplash API      |
| 빌드 및 코드 검사   | Vite, ESLint                        |

## 3. 실행 방법

### 설치

테스트 환경은 Node.js 22.15.0, npm 10.9.2입니다.

```bash
git clone https://github.com/Ddacheol/dfluid_assginment.git
cd dfluid_assginment
npm install
```

### 환경변수 설정

프로젝트 루트의 `.env`에 Unsplash Access Key를 입력합니다.

```dotenv
UNSPLASH_ACCESS_KEY=your_unsplash_access_key
```

키가 없어도 기본 이미지로 실행할 수 있습니다.

### 명령어

| 명령어            | 용도              | 접속 주소                               |
| ----------------- | ----------------- | --------------------------------------- |
| `npm run dev`     | 개발 서버 실행    | [localhost:5173](http://localhost:5173) |
| `npm run build`   | 타입 검사 및 빌드 | —                                       |
| `npm run preview` | 빌드 후 미리보기  | [localhost:4173](http://localhost:4173) |
| `npm run lint`    | 코드 검사         | —                                       |

## 4. 폴더 구조

```text
.
├── api/                    # Unsplash 연동용 Vercel 서버리스 함수
├── public/                 # 정적 파일
├── src/
│   ├── api/                # 클라이언트 API 요청
│   ├── assets/             # 이미지와 아이콘
│   ├── components/         # 공통 컴포넌트
│   ├── hooks/              # 공통 훅
│   ├── pages/home/
│   │   ├── components/     # 페이지 전용 컴포넌트
│   │   ├── constants/      # 페이지 전용 상수
│   │   ├── hooks/          # 페이지 전용 훅
│   │   └── index.tsx       # 홈 페이지
│   ├── router/             # 라우트 설정
│   ├── styles/             # 테마, CSS 초기화, 공통 애니메이션
│   ├── types/              # 공통 타입과 MUI·Emotion 타입 확장
│   └── utils/              # 공통 유틸리티
├── tsconfig.json           # TypeScript 프로젝트 참조
├── tsconfig.app.json       # 프론트엔드 TypeScript 설정
├── tsconfig.node.json      # Vite와 Vercel 서버리스 함수용 TypeScript 설정
├── vercel.json             # 로컬 개발 서버 설정
├── vercel.preview.json     # 빌드 결과 미리보기 설정
└── vite.config.ts          # Vite 설정
```

## 5. 주요 구현 사항

### [프로필](src/pages/home/components/ProfileSection.tsx)

- 페이지에 처음 진입할 때 카드 순서를 한 번 섞습니다.

### [뉴스레터](src/pages/home/components/NewsletterSection.tsx)

- Unsplash API를 통해 무작위로 가져온 사진을 배경으로 사용합니다. 재방문 시 같은 사진을 보여 주기 위해 URL과 대체 텍스트(`alt`)를 `localStorage`에 저장합니다.
- 입력 중 이메일 형식을 검사해 오류를 안내하고, 형식이 올바를 때만 제출 버튼을 활성화합니다.
- 버튼을 클릭하거나 Enter 키를 누르면 제출 성공 알림을 표시합니다. 실제 구독 요청은 보내지 않습니다.

### [장소 탐색](src/pages/home/components/PlaceSection.tsx)

- 대륙과 연도 범위를 조합해 장소를 찾습니다. 결과가 없으면 필터 변경을 안내합니다.
- 연도를 클릭하면 가까운 끝점이 이동하고, 드래그하면 이동 중에도 결과가 갱신됩니다. 양 끝점 중 하나를 다시 클릭하면 해당 연도만 선택됩니다.
- 카드가 화면 너비를 넘으면 필터는 제자리에 두고 목록만 가로로 스크롤할 수 있습니다.

## 6. 기술적 고려 사항

### 공통 애니메이션과 섹션별 재생 조건

`fadeIn`과 `fadeUp`을 [animation.ts](src/styles/animation.ts)에 공통 함수로 분리했습니다. 각 섹션은 `delay`, `duration`, `isVisible`을 옵션으로 전달해 애니메이션을 제어합니다.

재생 전 깜빡임을 막기 위해 `animation-fill-mode: both`로 첫 프레임을 유지하고, `isVisible`이 `true`가 되면 애니메이션을 재생합니다.

[useInView](src/hooks/use-in-view.ts)는 `IntersectionObserver`로 뉴스레터와 장소 섹션이 화면에 처음 들어오는 시점을 감지합니다.

| 섹션      | 재생 방식                                                                                                       |
| --------- | --------------------------------------------------------------------------------------------------------------- |
| 프로필    | 카드 순서에 따라 `delay`를 0.4초씩 늘려 제목 다음에 카드가 하나씩 나타납니다.                                   |
| 뉴스레터  | 섹션이 보이고 사진 정보 조회와 이미지 로딩이 모두 끝나면 사진과 오버레이가 1.6초에 걸쳐 나타납니다.             |
| 장소 탐색 | 제목, 필터, 카드 목록 순으로 재생합니다. 목록 전체에 한 번만 효과를 적용해 필터 변경 시 결과가 바로 나타납니다. |

### Unsplash API 연동과 오류 처리

Unsplash API Key가 브라우저에 노출되지 않도록 [Vercel 서버리스 함수](api/unsplash.ts)에서 Unsplash API를 호출합니다. 브라우저는 `/api/unsplash`를 통해 이미지 URL과 대체 텍스트만 받습니다.

[useRandomPhoto](src/pages/home/hooks/use-random-photo.ts)는 TanStack Query로 조회 결과를 캐싱합니다. 새로고침이나 재방문으로 메모리 캐시가 비어도 `localStorage`에 사진 정보가 남아 있으면 API 요청을 생략합니다.

API 호출 오류는 TanStack Query의 `isError`로, 이미지 로딩 실패는 `<img>`의 `onError`로 감지해 두 경우 모두 기본 이미지를 표시합니다.

### 연도 슬라이더의 드래그 처리

포인터가 가로로 10px 이상 이동하면 드래그로 판단합니다. 드래그 직후 발생하는 클릭은 무시해 선택 범위가 다시 바뀌지 않도록 합니다.
