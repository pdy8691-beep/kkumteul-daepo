/* 꿈틀대포 AdMob 광고 설정 — 바꿀 값은 이 파일 하나에 모여 있습니다.
 *
 * 2026-12-26 AdMob 콘솔(pdy8691@gmail.com)에서 Wiggle Cannon(Android) 앱과
 * 광고 단위 2개를 만들어 발급받은 실제 ID입니다. (게시자 ID: pub-9965645151469914)
 *
 * ⚠️ IS_TESTING 은 지금 true 그대로입니다 — 출시 전까지 절대 false 로 바꾸지 마세요.
 *   - 실제 광고 단위 ID로 본인이 광고를 누르면 무효 트래픽으로 AdMob 계정이 정지될 수 있습니다.
 *   - 테스트 중에는 이 파일을 건드리지 말고, 기기를 AdMob > 설정 > 기기 테스트에 등록해서 보세요.
 *   - Play 스토어 출시용 빌드를 만들 때만 IS_TESTING 을 false 로 바꿉니다.
 *
 * ▶ iOS: 아래 APP_ID·광고 단위 ID는 Android 앱 전용입니다.
 *   iOS는 Apple Developer 등록 후 AdMob에서 iOS 앱을 따로 만들어 새 앱 ID·광고 단위 ID를 발급받아
 *   ios/App/App/Info.plist 의 GADApplicationIdentifier 와 이 파일을 iOS 값으로 채웁니다.
 *   (Info.plist 에는 Android 앱 ID를 넣지 않고 아직 Google 공식 테스트 ID를 그대로 둡니다.)
 *
 * 광고는 Capacitor 앱(Android/iOS) 안에서만 실제로 나옵니다.
 * 웹/PWA에서는 같은 순서를 테스트 화면으로 보여 주기만 합니다.
 */
window.KKUMTEUL_ADMOB = {
  APP_ID: 'ca-app-pub-9965645151469914~6985601668',
  REWARDED_UNIT_ID: 'ca-app-pub-9965645151469914/7277566503',
  INTERSTITIAL_UNIT_ID: 'ca-app-pub-9965645151469914/9094403026',
  IS_TESTING: true
};
