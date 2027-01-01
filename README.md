# Wiggle Cannon (꿈틀대포) — 스토어용 앱 프로젝트

지렁이 두 팀이 번갈아 대포를 쏘는 턴제 포격 게임입니다. 게임 본체는 `www/index.html` 한 파일이고, 이를 Capacitor로 감싸 Android·iOS 앱으로 만듭니다.

## 먼저 알아둘 것

- **Android 빌드는 GitHub Actions에서 자동으로 돕니다.** `main`에 푸시하면 `.github/workflows/android-build.yml`이 디버그 APK(`app-debug.apk`)와 서명 전 릴리스 AAB(`app-release-unsigned.aab`)를 만들어 Actions 실행 화면의 아티팩트로 올립니다. iOS 빌드는 Mac이 필요해 확인하지 못했습니다. 게임 자체는 크롬에서 세로·가로 화면, 터치 조작, 영어·한국어, 스테이지 12개와 컴퓨터끼리의 대전을 오류 없이 확인했습니다. 실제 휴대폰에서는 아직 확인하지 않았습니다.
- **앱 ID는 `com.parkdoyeon.kkumteul`입니다.** 게시한 뒤에는 바꾸지 마세요(게시 후 ID를 바꾸면 Play 스토어가 다른 앱으로 취급합니다).
  근거: Android 개발자 문서 · https://developer.android.com/build/configure-app-module
- **이름 "Wiggle Cannon"과 "꿈틀대포"는 가제입니다.** 이름마다 웹 검색 1회에서 같은 이름의 게임은 나오지 않았지만, 스토어 내 중복이나 상표 등록 여부는 확인하지 못했습니다(모릅니다).

## 웹 버전 (PWA) · 개인정보처리방침

- 게임: https://pdy8691-beep.github.io/kkumteul-daepo/
- 개인정보처리방침: https://pdy8691-beep.github.io/kkumteul-daepo/privacy.html
- `www/` 폴더를 그대로 GitHub Pages로 배포합니다(`.github/workflows/deploy-pages.yml`). `main`에 푸시할 때마다 다시 배포됩니다.
- `www/` 구성: `index.html`(게임), `manifest.webmanifest`, `sw.js`(오프라인 캐시), `icon-192.png`·`icon-512.png`, `privacy.html`, `admob-config.js`, `app-ads.txt`
- 서비스 워커는 일반 브라우저의 https에서만 등록되고, Capacitor 앱 안에서는 건너뜁니다.

## 폴더 구성

| 경로 | 내용 |
|---|---|
| `www/index.html` | 게임 본체. 글꼴까지 파일 안에 들어 있어 인터넷 없이 동작 |
| `www/` | PWA 파일: `manifest.webmanifest`, `sw.js`, 아이콘, `privacy.html`, `admob-config.js`, `app-ads.txt` |
| `android/` | Android Studio 프로젝트 (가로 고정, 아이콘·스플래시 적용) |
| `ios/` | Xcode 프로젝트 (iPhone 가로 고정, 아이콘·스플래시 적용) |
| `assets/` | 아이콘·스플래시 원본 (1024px, 2732px) |
| `store/` | 스토어 등록용 초안: 512 아이콘, 1024×500 배너, 1920×1080 영문 스크린샷 6장, 영문 소개글(`listing-en.md`) |
| `licenses/` | 글꼴 라이선스 전문 |
| `scripts/set-app-id.mjs` | 앱 ID 일괄 변경 |
| `capacitor.config.json` | 앱 이름·ID, 시스템 바 숨김 설정 |
| `.github/workflows/` | GitHub Pages 배포(`deploy-pages.yml`), Android APK/AAB 빌드(`android-build.yml`) |

## 버전 (프로젝트 파일 기준)

- 앱 버전: `versionCode` 3 / `versionName` "2.0.1" (`android/app/build.gradle`)
- Capacitor 8.7.2 (`package.json`), `@capacitor-community/admob` 8.5.1
- Android: targetSdk 36 / compileSdk 36 / minSdk 24 (`android/variables.gradle`), Android Gradle Plugin 8.13.0 (`android/build.gradle`), Gradle 8.14.3 (`android/gradle/wrapper/gradle-wrapper.properties`)
- iOS: 최소 iOS 15.0 (`ios/App/App.xcodeproj/project.pbxproj`)
- Node.js 22 이상 필요 (`node_modules/@capacitor/cli/package.json`의 engines 항목: `>=22.0.0`)

## Android 빌드 (Windows)

1. 압축을 **한글이 없는 경로**에 풉니다. 예: `C:\kkumteul-daepo`
2. 그 폴더에서 `npm install`
3. `npm run set-id -- com.내이름.kkumteul` (앱 ID 바꾸기, 영문 소문자·숫자만)
4. `npx cap sync android`
5. `npx cap open android` (또는 Android Studio에서 `android` 폴더 열기)
6. Android Studio: **Build > Generate Signed App Bundle / APK** 로 AAB 생성
7. Play Console에 업로드

버전을 올릴 때는 `android/app/build.gradle`의 `versionCode`(지금 3)와 `versionName`(지금 "2.0.1")을 바꿉니다.

## iOS 빌드 (Mac 필요)

1. `npm install` → `npx cap sync ios` → `npx cap open ios`
2. Xcode에서 Signing 팀을 고르고 Archive → App Store Connect 업로드

Xcode는 Mac App Store에서 받습니다. 근거: Apple 안내 · https://developer.apple.com/support/compare-memberships

## 앱 ID 바꾸기

```
npm run set-id -- com.yourname.kkumteul
npx cap sync
```

`capacitor.config.json`, `android/app/build.gradle`(namespace·applicationId), `strings.xml`, `MainActivity.java` 위치, iOS 번들 ID를 한 번에 바꿉니다.

## 게임을 고쳤을 때

`www/index.html`을 바꾼 뒤 `npx cap sync` 를 실행하면 두 플랫폼에 반영됩니다. PWA 캐시는 `www/sw.js`의 `CACHE` 이름(`kkumteul-daepo-v4`)을 올립니다.

## 광고 (Google AdMob)

- 플러그인: `@capacitor-community/admob` **8.5.1** (Capacitor 8 호환 최신 안정판, `package.json`·`package-lock.json` 반영).
- 2026-12-26 AdMob 콘솔(`pdy8691@gmail.com`)에서 **Wiggle Cannon(Android)** 앱과 광고 단위 2개를 만들어 실제 ID를 반영했습니다. **`IS_TESTING: true` 유지 중** — 게임을 출시 빌드로 낼 때만 `false`로 바꿉니다.

| 값 | 현재 값(2026-12-26 실제 ID) | 있는 곳 |
|---|---|---|
| 게시자 ID | `pub-9965645151469914` | `www/app-ads.txt` |
| AdMob 앱 ID (Android, `Wiggle Cannon`) | `ca-app-pub-9965645151469914~6985601668` | `www/admob-config.js` → `APP_ID`, `android/app/src/main/AndroidManifest.xml`(`com.google.android.gms.ads.APPLICATION_ID`) |
| 보상형 광고 단위 (`wiggle-cannon-rewarded-mega`, 리워드 `mega` ×1) | `ca-app-pub-9965645151469914/7277566503` | `www/admob-config.js` → `REWARDED_UNIT_ID` |
| 전면 광고 단위 (`wiggle-cannon-interstitial`) | `ca-app-pub-9965645151469914/9094403026` | `www/admob-config.js` → `INTERSTITIAL_UNIT_ID` |
| 테스트 여부 | `true` | `www/admob-config.js` → `IS_TESTING` (출시 빌드에서만 `false`) |
| iOS 앱 ID | 미발급 — Google 공식 테스트 ID 유지 | `ios/App/App/Info.plist`(`GADApplicationIdentifier`). Android 앱 ID를 넣지 말 것. Apple 등록 후 AdMob에서 iOS 앱을 따로 만듭니다. |

- **동작**: 실제 광고는 Capacitor 앱 안에서만 나옵니다. 웹/PWA에서는 같은 순서를 "테스트 광고 · 웹 미리보기" 화면으로만 보여 줍니다.
  - 보상형: 무기 바 끝의 **"광고 +1"**(영어로는 **"Ad +1"**) 버튼 → 광고를 끝까지 보면 현재 차례인 팀의 **왕대포 +1발** (`S.teams[cur].ammo.mega`). 중간에 닫으면 보상 없음. 버튼 이름은 첫 화면의 언어 전환(한국어/English)을 바로 따라갑니다.
  - 전면: 결과 화면에서 **"다음 스테이지"("Next stage") / "한 판 더"("Play again") / "처음 화면으로"("Quit to title")** → 광고 1회 뒤 전환. 광고를 못 불러오거나 실패해도 게임은 바로 전환됩니다(준비 6초 제한, 닫힘 이벤트가 없으면 3초 뒤 전환, 최후 45초 안전장치).
- 앱 코드는 `www/index.html`의 `Ads` 블록 하나이고, 웹뷰에서는 `window.Capacitor.nativePromise('AdMob', …)` 로 네이티브 플러그인을 부릅니다(별도 번들러 없음).
- `www/app-ads.txt`는 https://pdy8691-beep.github.io/kkumteul-daepo/app-ads.txt 로 공개됩니다. AdMob 지급(결제) 정보를 채워 앱 설정 편집이 열리면, 앱 설정의 개발자 웹사이트에 https://pdy8691-beep.github.io/kkumteul-daepo/ 를 지정합니다(AdMob는 개발자 웹사이트 도메인 루트의 app-ads.txt를 확인합니다).
- iOS 빌드는 확인하지 못했습니다. `Info.plist`의 `GADApplicationIdentifier`는 아직 Google 테스트 ID입니다.

## 스토어에 올릴 때 필요한 것 (출처 포함)

| 항목 | 내용 | 출처 |
|---|---|---|
| Google Play 개발자 계정 | 등록비 US$25, 한 번만 냄 | https://support.google.com/googleplay/android-developer/answer/6112435 |
| 신규 개인 계정의 테스트 요건 | 2023-11-13 이후에 만든 개인 계정은 비공개 테스트를 거쳐야 프로덕션 신청 가능. "at least 12 opted-in testers continuously for 14 days" | https://support.google.com/googleplay/android-developer/answer/14151465 |
| 대상 API 수준 | 2026-08-31부터 새 앱은 API 36(Android 16) 이상이어야 함. 이 프로젝트는 36 | https://support.google.com/googleplay/android-developer/answer/11926878 |
| 스토어 그래픽 | 규격은 Play Console 안내 확인. `store/` 폴더는 초안 | https://support.google.com/googleplay/android-developer/answer/9866151 |
| Apple Developer Program | 연회비 99 USD | https://developer.apple.com/support/enrollment/ |

개인정보처리방침 URL, 콘텐츠 등급 설문, 데이터 보안 양식 등 Play Console·App Store Connect가 요구하는 나머지 항목은 이 문서에서 확인하지 않았습니다. 콘솔 화면의 안내를 따르세요.

## 앱이 하는 일 (등록 양식 작성 참고)

- 게임 코드(`www/index.html`)는 게임 기록을 외부 서버로 보내지 않습니다. 결제·로그인 코드는 없습니다.
- Android 앱은 Google AdMob 광고(실제 Android 광고 단위)를 게재합니다. 디버그·테스트 빌드는 `www/admob-config.js`(테스트 모드 `IS_TESTING: true`), 릴리스(AAB) 빌드는 `android/app/src/release/assets/public/admob-config.js`(`IS_TESTING: false`)로 덮어씁니다. 2.0.1부터 EEA·영국·스위스는 Google 동의 창(UMP)을 먼저 띄웁니다. 광고 식별자(AAID)·기기 정보 등은 Google 정책에 따라 처리됩니다(`www/privacy.html` 2·4항). 웹 버전에는 실제 광고가 없습니다.
- 기기 안(localStorage)에 설정(게임 방식·난이도·팀 인원·지도·언어·효과음·배경음악, `kkumteul-opts`)과 진행 기록(스테이지 별·고른 모자, `kkumteul-prog`)만 저장합니다. 앱을 지우면 함께 사라집니다.
- `AndroidManifest.xml`의 INTERNET 권한은 Capacitor 기본 템플릿에 들어 있던 것이고, 지금은 광고를 불러올 때 씁니다.
- 효과음과 배경음악은 코드로 합성하며 음원 파일이 없습니다. 그림도 전부 코드로 그립니다.

## 글꼴 라이선스

- Bagel Fat One — SIL Open Font License 1.1 (`licenses/BagelFatOne-OFL.txt`)
- Jua — SIL Open Font License 1.1 (`licenses/Jua-OFL.txt`)

두 글꼴은 게임에 쓰인 글자만 잘라 `www/index.html` 안에 넣었습니다. 게임에 새 글자를 추가하면 그 글자는 기기 기본 글꼴로 보입니다.

## 언어와 앱 이름

- 게임은 영어로 시작하고, 첫 화면 버튼으로 한국어로 바꿀 수 있습니다. 고른 언어는 저장됩니다.
- 기기에 보이는 앱 이름: Android는 Wiggle Cannon, 한국어 기기에서는 꿈틀대포 (`values-ko/strings.xml`). iOS는 모두 Wiggle Cannon.

## 게임 요약

- 캠페인 12스테이지(대장전 3개, 별 최대 36개), 빠른 대전(난이도 3단계), 둘이 하기
- 지도 4종: 텃밭, 사막, 설원, 달(중력 0.7배)
- 무기 9종: 대포·수류탄(무제한), 삼연발 2, 분열탄 2, 드릴탄 2, 유도탄 1, 공습 1, 순간이동 1, 왕대포 1 — 왕대포는 "광고 +1"/"Ad +1" 버튼(보상형 광고)으로 한 발씩 더 받을 수 있음
- 보급 상자(체력 +35 또는 특수탄 1발), 폭발통, 별로 여는 모자 8종
- 한 턴 40초, 한 발. 화면을 끌어 각도 조절, 파워 막대(−/+)로 사거리 조절
- 물에 빠지면 탈락. 24턴이 지나면 매 턴 물이 차오릅니다
- 스테이지 구성은 `www/index.html`의 `STAGES`에서 바꿉니다
