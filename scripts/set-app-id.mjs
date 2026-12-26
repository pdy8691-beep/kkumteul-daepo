#!/usr/bin/env node
// 앱 ID(패키지 이름) 바꾸기 — 스토어에 처음 올리기 전에만 쓰세요.
// 사용법: npm run set-id -- com.yourname.kkumteul
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const next = process.argv[2];
if (!next || !/^[a-z][a-z0-9]*(\.[a-z][a-z0-9]*)+$/.test(next)) {
  console.error('사용법: npm run set-id -- com.yourname.kkumteul\n(영문 소문자와 숫자만, 점으로 두 마디 이상, 각 마디는 영문자로 시작)');
  process.exit(1);
}
const cfgPath = path.join(root, 'capacitor.config.json');
const prev = JSON.parse(fs.readFileSync(cfgPath, 'utf8')).appId;
if (prev === next) { console.log('이미 ' + next + ' 입니다.'); process.exit(0); }

const files = [
  'capacitor.config.json',
  'android/app/build.gradle',
  'android/app/src/main/res/values/strings.xml',
  'android/app/src/main/assets/capacitor.config.json',
  'ios/App/App/capacitor.config.json',
  'ios/App/App.xcodeproj/project.pbxproj',
];
for (const f of files) {
  const p = path.join(root, f);
  if (!fs.existsSync(p)) continue;
  const s = fs.readFileSync(p, 'utf8');
  const t = s.split(prev).join(next);
  if (s !== t) { fs.writeFileSync(p, t); console.log('수정: ' + f); }
}

const javaRoot = path.join(root, 'android', 'app', 'src', 'main', 'java');
const from = path.join(javaRoot, ...prev.split('.'), 'MainActivity.java');
if (fs.existsSync(from)) {
  const to = path.join(javaRoot, ...next.split('.'), 'MainActivity.java');
  const src = fs.readFileSync(from, 'utf8').split('package ' + prev + ';').join('package ' + next + ';');
  fs.rmSync(from);
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.writeFileSync(to, src);
  let d = path.dirname(from);
  while (d !== javaRoot && fs.existsSync(d) && fs.readdirSync(d).length === 0) { fs.rmdirSync(d); d = path.dirname(d); }
  console.log('이동: MainActivity.java → ' + path.relative(root, to));
}
console.log('\n앱 ID: ' + prev + ' → ' + next + '\n이어서 `npx cap sync` 를 실행하세요.');
