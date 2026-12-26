/* 꿈틀대포 AdMob 광고 설정 — 바꿀 값은 이 파일 하나에 모여 있습니다.
 *
 * 지금 들어 있는 값은 Google AdMob "공식 테스트 광고 ID"입니다.
 * 테스트 ID로는 수익이 나지 않고, 실제 광고처럼 보이는 테스트 광고만 표시됩니다.
 *
 * ▶ 나중에 본인 광고로 바꿀 때 (AdMob 콘솔에서 앱·광고 단위를 만든 뒤)
 *   1) REWARDED_UNIT_ID     ← 보상형 광고 단위 ID (무기 바 "광고 +1" 버튼)
 *   2) INTERSTITIAL_UNIT_ID ← 전면 광고 단위 ID (결과 화면 "한 판 더"·"처음 화면으로")
 *   3) APP_ID               ← AdMob 앱 ID. android/app/src/main/AndroidManifest.xml 의
 *                             com.google.android.gms.ads.APPLICATION_ID 값과
 *                             ios/App/App/Info.plist 의 GADApplicationIdentifier 값도 함께 바꿉니다.
 *   4) IS_TESTING 을 false 로 바꿉니다. (테스트 ID를 쓰는 동안은 true 그대로)
 *   + app-ads.txt 게시자 ID는 www/app-ads.txt 안내를 따라 채웁니다.
 *
 * 광고는 Capacitor 앱(Android/iOS) 안에서만 실제로 나옵니다.
 * 웹/PWA에서는 같은 순서를 테스트 화면으로 보여 주기만 합니다.
 */
window.KKUMTEUL_ADMOB = {
  APP_ID: 'ca-app-pub-3940256099942544~3347511713',
  REWARDED_UNIT_ID: 'ca-app-pub-3940256099942544/5224354917',
  INTERSTITIAL_UNIT_ID: 'ca-app-pub-3940256099942544/1033173712',
  IS_TESTING: true
};
