# CUESOUL KOREA UNION PLAYERS — 무료 홈페이지 설치 가이드

> **시작 상태:** 사이트 코드 및 예시 선수 7명 준비. GitHub와 Cloudflare 계정은 사용자가 생성함.
> **현재 사이트는 미게시 상태입니다.** 아래 절차를 마쳐야 공개 URL이 만들어집니다.

## 1단계: GitHub에 저장소(repository) 만들기

1. https://github.com/new 에 접속합니다.
2. Repository name: `cuesoul-korea-players` (예시, 원하는 이름으로 바꿔도 됨).
3. Visibility: **Private** 권장. GitHub 저장소는 비공개로 두더라도 Cloudflare Pages의 공개 웹페이지는 방문자가 볼 수 있습니다.
4. Add a README / .gitignore / license는 생성 단계에서 **모두 해제**하고 `Create repository`를 누릅니다.
5. 새 저장소에서 `uploading an existing file` 또는 `Add file → Upload files`를 클릭합니다.
6. 이 압축파일을 먼저 **압축 해제**합니다. 압축을 풀어 나온 폴더 안의 다음 항목을 브라우저 업로드 화면에 드래그합니다.
   - `.pages.yml` (앞에 점이 붙은 파일, 필수)
   - `package.json`
   - `content` 폴더
   - `public` 폴더
   - `scripts` 폴더
   - `README_설치순서.md`
7. 하단 `Commit changes`를 클릭합니다. (비어 있는 저장소라면 `main` 브랜치로 등록됩니다.)
8. 저장소 파일 목록에 **`.pages.yml` 파일이 반드시 보이는지** 확인합니다.

주의: ZIP 파일을 압축 해제하지 않고 ZIP 자체를 GitHub에 업로드하면 홈페이지가 동작하지 않습니다. 파일과 폴더를 GitHub에 업로드해야 합니다.

## 2단계: Cloudflare Pages에 연결하기

1. https://dash.cloudflare.com/ 에 로그인합니다.
2. 왼쪽 메뉴 `Workers & Pages` → `Create application`을 클릭합니다.
3. **Pages**를 선택하고 `Import an existing Git repository` / `Connect to Git` 항목을 선택합니다. **Workers 프로젝트와 헷갈리지 않도록 주의**합니다.
4. GitHub 연결 권한 화면이 나오면 방금 만든 저장소에 대한 접근 권한을 허용합니다.
5. `cuesoul-korea-players` 저장소를 선택하고 `Begin setup`을 누릅니다.
6. 빌드 설정을 아래와 같이 입력합니다.

| Cloudflare 설정 | 입력 내용 |
| --- | --- |
| Project name | `cuesoul-korea` (사용 가능할 경우) |
| Production branch | `main` |
| Framework preset | `None` / `No framework` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | 비워두기(저장소 루트) |

7. `Save and Deploy` 또는 `Deploy`를 클릭합니다.
8. 배포 성공 시 예: `https://cuesoul-korea.pages.dev` 주소가 만들어집니다. 프로젝트 이름 중복 시 실제 주소는 달라질 수 있습니다.
9. 이때 사이트에는 **시안 안내 배너와 예시 선수 7명**이 표시됩니다. 실제 공개 전 선수 정보·사진을 확인해 주세요.

## 3단계: 선수 정보 관리 화면 연결

1. https://app.pagescms.org/ 에 접속하여 **GitHub로 로그인**합니다.
2. GitHub App 설치·저장소 액세스 승인이 필요하면 위에서 만든 저장소만 선택하여 허용합니다.
3. `cuesoul-korea-players` 저장소 → `main` 브랜치를 선택합니다.
4. 왼쪽 메뉴 `UNION PLAYER 선수 관리`를 클릭하면 선수 7명 명단이 나옵니다.
5. 선수 이름을 클릭하여 사진, 닉네임, 사용 배럴, 대회 성적, SNS를 자유롭게 수정한 뒤 Save합니다.
6. 신규 선수는 New/새 항목 추가를 선택하여 한글명, 영문명, 사진 등을 입력합니다. **신규 선수의 파일명은 영문명을 기준으로 자동 생성되어 개별 URL이 됩니다.**
7. `홈페이지에 공개`를 체크해야 선수 카드와 개인 URL이 생성됩니다.
8. Pages CMS는 저장 시 GitHub에 변경 내용을 기록하고, Cloudflare Pages가 자동으로 새 버전을 배포합니다. 즉시 반영이 아니라 **재배포 후** 반영됩니다.
9. `사이트 기본 설정` 메뉴에서는 사이트 소개 문구와 공식 쇼핑몰 연결 링크를 변경할 수 있습니다.

## 4단계: 사진 검수 후 정식 공개

- 현재 제공된 선수별 사진은 **이전 포스터 제작용 이미지를 단순 크롭한 임시 자료**입니다. 원본 사진으로 교체하고 선수·후원사 동의 및 표기 정보를 확인한 뒤 사용하세요.
- 예시 선수 7명의 현재 스폰서십 유효 여부도 확인하세요.
- Pages CMS → `사이트 기본 설정`에서 `site_url`에 실제 Cloudflare 주소를 입력합니다. (예: `https://cuesoul-korea.pages.dev`)
- 사진·선수 명단이 확정되고 정식 공개를 원할 때만 `demo_mode`를 **false(끔)** 으로 저장합니다. 그러면 시안 안내 배너가 사라지고 검색엔진 색인 차단이 해제됩니다.
- 시안 모드에서도 공개 주소를 아는 사람은 홈페이지를 볼 수 있습니다. 개인정보나 미승인 자료를 공개하지 마세요.

## 5단계: 기존 쇼핑몰과 연결

VICE UNION DARTS FRIENDS 쇼핑몰 운영자에게 상단 메뉴 `CUESOUL KOREA TEAM` → 위 `pages.dev` URL 연결을 요청하면 됩니다. 쇼핑몰의 관리 권한은 필요하지 않습니다.

## 파일 역할 / 주의사항

- `.pages.yml`: Pages CMS의 선수 관리 폼 구성. **반드시 저장소 최상위에 위치**해야 합니다.
- `content/players/*.json`: 선수별 편집 데이터. 파일명 = 개별 선수 주소의 마지막 경로입니다.
- `content/site.json`: 전체 사이트 설정 (시안 여부 포함).
- `public/images/`: 선수 사진 저장 장소. 신규 이미지는 CMS에서 직접 업로드 가능.
- `public/style.css`: 웹사이트 디자인.
- `scripts/build.mjs`: 선수별 독립 URL 페이지를 자동 생성하는 프로그램.
- `package.json`: Cloudflare 빌드 명령.
- `dist/`: 빌드 명령을 실행하면 생성되는 게시용 결과물이며 GitHub에 올리지 않습니다.

**개별 주소 예시**: `https://[실제 Pages 주소]/players/chae-hee-jang/`

**선수 정보 비공개 처리:** CMS에서 공개 여부를 끄면 다음 빌드부터 해당 선수 페이지가 제거됩니다. 다만 예전에 업로드된 사진 파일은 별도로 삭제하지 않는 한 공개 주소를 통해 접근 가능할 수 있으므로, 민감하거나 미승인 사진은 CMS 미디어에서 함께 삭제해야 합니다.

**보안:** GitHub/Cloudflare 비밀번호, OTP 코드, 접근 토큰을 누구에게도 보내지 마세요. 관리자 CMS는 GitHub 로그인으로 접근합니다.


## 선수 사진 반영 상태 (2026-12-18 갱신)
- 채희장 선수: 실제 전달받은 원본 4장 사용. 대표는 팔짱 자세이며 개인 상세 프로필의 작은 사진을 클릭하면 4가지 포즈를 볼 수 있습니다. 인물 형태·유니폼을 생성형 AI로 변경하지 않았습니다.
- 나머지 선수 6명: 모든 임시 이미지를 제거했습니다. 선수 목록과 상세 프로필에 **PHOTO COMING SOON**이 표시됩니다.
- 선수 수정: Pages CMS에서 '대표 프로필 사진'을 교체하고 필요하면 추가 사진 1~3을 선택 입력합니다. 입력하지 않은 항목은 숨깁니다.
- 주의: 기존 GitHub 저장소에 동일 이름으로 파일을 올린다면 예전 `public/images`의 다른 선수 사진 파일도 삭제하세요. 콘텐츠 파일에는 더 이상 해당 경로를 참조하지 않습니다.
- 사진의 저작권/초상권 및 선수 명단, 성적은 공개 전에 확인하세요.
