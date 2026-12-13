# 출국준비 — 5분 무료 웹 배포 & 비행기 모드 설치 가이드 (0원)

이 폴더 안의 파일들을 그대로 올리면 **완전 무료(0원)**로 나만의 HTTPS 웹 주소가 생기고, 휴대폰 홈 화면에 앱처럼 설치해 **비행기 모드(오프라인)에서도 껐다 켜도 100% 작동**합니다.

## 포함된 파일
- `index.html`: 출국준비 메인 웹앱 (199개국·자동 코스·서류 금고·4개 국어·실시간 환율)
- `manifest.json` & `icon-192.png` / `icon-512.png`: 주황색 여행자 앱 아이콘 및 홈 화면 앱 설정
- `sw.js`: 비행기 모드에서도 앱이 열리게 하는 오프라인 캐시(Service Worker)
- `api/mofa-safety.js`: 외교부 해외안전여행 무료 실시간 API 연동 서버 코드
- `vercel.json`: Vercel 배포 설정

---

## STEP 1. GitHub에 무료로 폴더 올리기 (2분)
1. [github.com](https://github.com)에 무료 가입 후 로그인합니다.
2. 우측 상단 `+` → **New repository** 클릭 → 이름에 `chulguk-junbi` 입력 → **Create repository** 클릭.
3. 화면의 **uploading an existing file** 링크를 클릭하고, 압축을 푼 이 폴더 안의 모든 파일(`index.html`, `manifest.json`, `sw.js`, `icon-192.png`, `icon-512.png`, `vercel.json`, `api` 폴더)을 그대로 드래그해서 올린 뒤 **Commit changes** 클릭!

## STEP 2. Vercel에 1분 만에 무료 배포하기 (0원)
1. [vercel.com](https://vercel.com)에 **Continue with GitHub**로 무료 로그인합니다.
2. **Add New → Project** 클릭 → 방금 만든 `chulguk-junbi` 옆의 **Import** 클릭.
3. 설정 바꿀 것 없이 바로 **Deploy** 버튼 클릭!
4. 30초 뒤 `https://chulguk-junbi.vercel.app` 같은 내 진짜 무료 주소가 완성됩니다.

## STEP 3. 휴대폰에 앱처럼 설치 & 비행기 모드 테스트
1. **아이폰(Safari)**: 내 Vercel 주소 접속 → 하단 공유 버튼(⬆️) → **'홈 화면에 추가'** → 주황색 **출국준비** 아이콘 생성!
2. **갤럭시(Chrome)**: 내 Vercel 주소 접속 → 우측 상단 점 3개(⋮) → **'앱 설치'** 또는 **'홈 화면에 추가'**.
3. 와이파이 상태에서 한 번 열어본 뒤, **비행기 모드**를 켜고 앱을 완전히 껐다가 다시 켜서 오프라인 작동을 확인하세요!

## STEP 4. (선택) 외교부 실시간 안전공지 무료 API 연결하기
1. [공공데이터포털(data.go.kr)](https://www.data.go.kr) 무료 회원가입 → `외교부_국가·지역별 안전공지` 검색 후 무료 활용신청 → 일반 인증키(Decoding) 복사.
2. Vercel 프로젝트 → **Settings → Environment Variables** → Key에 `MOFA_API_KEY`, Value에 복사한 키 붙여넣기 → **Redeploy** 클릭하면 매일 최신 외교부 공지가 자동 연동됩니다.
