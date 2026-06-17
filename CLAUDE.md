\# 프로젝트 개요

증권 리서치 리포트 웹 서비스



\# 기술 스택

\## Backend

\- Java 21

\- Spring Boot 4.0.7

\- Spring Security + JWT

\- Spring Web

\- Lombok

\- Spring Data JPA

\- MySQL Driver

\- MyBatis

\- JPA

\- PostgreSQL



\## Frontend

\- React 18 + Vite

\- Tailwind CSS

\- Axios (API 호출)

\- Zustand (전역 상태)

\- React Router v6





\# 프로젝트 구조

\- /frontend : React 앱

\- /backend  : Spring Boot Java앱



\# 코딩 규칙

\## 공통

\- 변수명, 함수명은 영어 camelCase 사용

\- 변수명은 약어 사용하지 않고 풀네이밍으로 작성

\- 주석은 한국어로 작성

\- 커밋 메시지는 한국어로 작성



\## Frontend

\- 컴포넌트는 함수형으로 작성

\- CSS는 Tailwind 클래스만 사용 (인라인 style 금지)

\- API 호출은 반드시 /src/api/ 폴더에서 관리



\## Backend

\- REST API URL은 소문자 kebab-case 사용 (/api/user-info)

\- 응답 형식은 ApiResponse 공통 wrapper 사용

\- Service 레이어에서만 비즈니스 로직 처리

\- MyBatis mapper XML은 /resources/mapper/ 에 작성



\# 포트 정보

\- Frontend: localhost:5173

\- Backend: localhost:8080

\- DB: localhost:5432



\# 주의사항

\- 절대 API 키나 비밀번호를 코드에 하드코딩하지 말 것

\- 환경변수는 .env 파일로 관리

\- .env 파일은 절대 Git에 커밋하지 말 것

