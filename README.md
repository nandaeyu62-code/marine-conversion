# marine-conversion

마린컨버전 어선 매매·복원·자원순환 홈페이지입니다. Next.js App Router와 Node.js 내장 SQLite를 사용합니다.

## 실행

Node.js 24 LTS를 권장합니다. 저장소에서 npm ci로 의존성을 설치한 뒤 npm run dev를 실행하고 http://localhost:3000 을 엽니다.

운영 서버에서는 npm run build 후 npm start를 실행합니다. HTTPS 프록시를 사용한다면 SITE_ORIGIN을 실제 접속 주소로 지정하세요. 마지막 슬래시는 제외합니다.

## 관리자와 저장소

- .env.local 또는 서버 환경 변수에 ADMIN_PASSWORD를 길고 무작위인 비밀번호로 설정하고 재시작하세요. 미설정 시 관리자 접근이 차단됩니다.
- /admin 에서 매물, 사진, 상담 내역과 전화번호를 관리합니다. /admin?preview=1 은 저장하지 않는 미리보기입니다.
- DATA_DIR 기본값은 프로젝트의 data 폴더입니다. SQLite 파일과 photos 폴더를 함께 백업하세요. 운영 시 쓰기 가능한 영구 디스크를 연결한 단일 Node.js 서버가 필요합니다. 임시 파일 시스템에서는 재배포 시 자료가 사라질 수 있습니다.
- 기존 ChatGPT Sites의 운영 데이터와 로그인은 연동되지 않습니다. 홈페이지 자체는 공개 접근이 가능하므로 비공개 검토가 필요하면 호스팅에서 접근을 제한하세요.

## 검색 등록

Google Search Console에서 URL 접두어 https://marinecv.co.kr/ 를 추가하고 네이버 서치어드바이저에서 같은 사이트를 등록합니다.
HTML 태그 방식의 content 값만 Vercel Production 환경 변수 GOOGLE_SITE_VERIFICATION, NAVER_SITE_VERIFICATION에 각각 저장하고 다시 배포하세요.
각 서비스에서 소유 확인 후 https://marinecv.co.kr/sitemap.xml 을 제출합니다. 환경 변수가 없으면 해당 인증 태그는 출력되지 않습니다.
