# 구독 누수 탐지기 (Subscription Leak Detector)

새는 구독·고정비를 압력계 게이지로 진단하고, 해지 전 체크리스트와 공식 해지 경로, 결제일 D-3 캘린더 알림, 1년 절약 시뮬레이터까지 한 화면에서 쓰는 무료 웹 도구입니다.
회원가입·로그인·서버가 없고, 입력한 내용은 브라우저에만 저장됩니다.

A free, offline single-page tool that finds leaking subscriptions and fixed costs: a gauge-based leak score,
warnings for unused or overlapping plans, a cancel checklist with official routes, a D-3 calendar reminder
(.ics), and a yearly savings simulator. No sign-up, no server, no tracking.

## 기능

1. **누수 진단** — 월·연·하루 고정비와 누수 지수(0~100), 경고등 4종(거의 안 쓰는 구독 / 같은 분야 중복 / 연간 결제 전환 절약 / 결제일 몰림), 분야별 도넛, 1년 금액의 체감 환산(치킨·커피·영화)
2. **해지·절약 액션** — 낭비 위험 순 정렬, 항목별 해지 전 체크 포인트, 공식 홈페이지·앱스토어·구글플레이 구독 관리 경로, 결제일 3일 전 알림 `.ics` 저장
3. **절약 시뮬레이터·백업** — 끊을 항목 토글 → 1년·3년 절약액, 6초 되돌리기 삭제, JSON 내려받기·복원, AI 절약 진단 프롬프트 복사

- 4개국어(한국어 · English · 日本語 · 中文), 다크/라이트 1탭 전환, 모바일 터치 기준(44px), 가로 넘침 없음
- 요금은 2026년 12월에 공개된 대표 요금제를 기본값으로 넣었고, 모두 직접 고칠 수 있습니다.

## 여는 방법

`index.html`을 브라우저에서 열면 바로 동작합니다. GitHub Pages·정적 호스팅에 올리면 홈 화면에 앱처럼 설치할 수 있습니다(PWA).

## 파일

```
index.html            사이트 본체 (HTML/CSS/JS 4개국어 포함 단일 파일, 외부 요청 0)
manifest.webmanifest  설치 정보
sw.js                 오프라인 캐시 서비스 워커 (같은 출처 정적 파일만)
icons/                아이콘 4종
og-image.png          공유 미리보기 이미지
```

## 참고

- 계산 결과는 참고용입니다. 요금·환불·해지 조건은 각 서비스의 결제 화면과 공식 안내가 기준입니다.
- 이 도구는 어떤 서비스와도 제휴 관계가 없으며, 서비스 이름과 상표는 각 회사의 것입니다.
- 요금·해지 정책은 자주 바뀝니다. 결제 전에 공식 화면에서 한 번 더 확인하세요.
