# 🍜 다국어 QR 메뉴판 데모 — 「해운대 로스터리 · 소금과 파도 (Salt & Wave Roastery)」

크몽 1순위 빈자리 실험 상품(파이프라인 1호기) **「카페·베이커리 다국어(한·영·일·중) QR 메뉴판 + 인스타 링크 + 인쇄 PDF」**의 라이브 데모와 납품 샘플 패키지입니다.

- **라이브 데모**: https://galgory18.github.io/qr-menu-demo/ (`galgory18/qr-menu-demo`, Public · GitHub Pages `main / (root)`)
- **포지션**: 예약·주문·결제·POS 시스템이 **아닙니다**. 메뉴 안내 + 기존 채널(네이버 예약/패스오더/전화/지도) 연결 버튼만 제공합니다.
- **가상 브랜드 고지**: ‘소금과 파도(Salt & Wave Roastery)’는 가상의 샘플 브랜드이며 실제 영업 매장이 아닙니다. 메뉴·가격·주소·전화번호·링크는 모두 예시이며, 페이지 하단과 PDF·QR 카드에 명시되어 있습니다.
- **사진**: `images` 명령으로 생성한 AI 연출 이미지 17장(웹용 WebP 변환, 원본 PNG는 `build/originals/`). 사진 깨짐 0건.

## 구성

```
products/qr_menu_demo/
├─ index.html                      라이브 데모 (정적 HTML, 외부 CDN 없음)
├─ assets/
│  ├─ css/style.css                디자인 (모바일 퍼스트, 390×844 기준)
│  ├─ js/i18n.js                   UI 문자열 4개 언어 (ko/en/ja/zh, 102키 동일)
│  ├─ js/menu.js                   메뉴 16종 데이터 (이름·설명·가격·알레르기·옵션 4개 언어)
│  ├─ js/app.js                    언어 전환·메뉴 상세 시트·안내 모달·복사/토스트
│  ├─ fonts/SaltWaveSans.woff2     Noto Sans CJK KR 서브셋 (OFL)
│  ├─ fonts/SaltWaveSerif.woff2    Noto Serif CJK KR 서브셋 (OFL)
│  ├─ img/*.webp                   메뉴 사진 16종 + 매장 히어로 (450w / 900w)
│  ├─ qr-live.svg                  라이브 URL QR (https://galgory18.github.io/qr-menu-demo/)
│  └─ favicon.svg
├─ submission/                     영업·납품 샘플 산출물
│  ├─ 소금과파도_다국어메뉴판_A4샘플.pdf     A4 2페이지 (1p 한|영, 2p 일|중, 사진 4컷, 실제 QR)
│  ├─ 소금과파도_테이블QR카드_샘플.pdf       A6 2페이지 (앞: QR / 뒤: 바로 연결 안내)
│  ├─ 소금과파도_테이블QR카드_샘플.png       300dpi 미리보기 (1238×1747)
│  ├─ before_after_sample.png               크몽 상세페이지용 Before→After (1600×1100)
│  └─ kmong_copy_draft.md                   크몽 등록용 카피 초안 (미게시, 39/59/99천원 3단)
├─ screenshots/                    실 URL Playwright 검증 스크린샷 (live_ko/en/ja/zh.png, live_desktop.png)
└─ build/                          빌드 스크립트·원본 사진·검증 리포트 (배포 안 함)
   ├─ gen_images.py                images 명령으로 메뉴 사진 생성
   ├─ subset_fonts.py              사용 글리프만 서브셋 → woff2
   ├─ validate_data.py             i18n 키 일치·메뉴 번역 완결성 정적 검사
   ├─ build_artifacts.py           PDF 2종 + before/after 이미지 생성
   └─ test_site.py                 Playwright 실 URL E2E 검증 (101 체크)
```

## 데모 기능

1. **한·영·일·중 원탭 언어 전환** — 메뉴명·설명·카테고리·공지·버튼·알레르기·옵션·면책까지 4개 언어 100% 일치. `?lang=en|ja|zh` 로 바로 열기 가능.
2. **연결 버튼 4종** — 네이버 예약 · 패스오더 · 전화 걸기 · 지도(카카오/네이버). 가상 매장이라 각 버튼은 **샘플 안내 모달**로 처리(죽은 링크 0건).
3. **매장 공지 배너** — 연말 시즌 한정, 영업시간, 무료 Wi-Fi 원탭 복사(클립보드).
4. **메뉴 상세 시트** — 16개 메뉴(커피 5 · 논커피 4 · 디저트 5 · 원두/굿즈 2), 알레르기 6종 아이콘, HOT/ICED · 디카페인 +500원 · 샷 추가 +500원 · 분쇄 선택, 카운터 결제 금액 실시간 계산(주문·결제 아님 안내).
5. **하단 크몽 판매 안내 배너** — “이 데모처럼 우리 가게 메뉴판 제작하기 · 월 이용료 0원 / 1회 제작” → 구성 안내 모달.

## 검증 방법 (재현)

```bash
cd products/qr_menu_demo
python3 build/validate_data.py                       # 정적 데이터 검사
python3 -m http.server 8123 --bind 127.0.0.1 &        # 로컬 서빙
LD_LIBRARY_PATH=/workspace/.local/sysroot/usr/lib/x86_64-linux-gnu \
  python3 build/test_site.py --base http://127.0.0.1:8123/ --tag local
# 실 URL 검증(배포 후)
LD_LIBRARY_PATH=/workspace/.local/sysroot/usr/lib/x86_64-linux-gnu \
  python3 build/test_site.py --base https://galgory18.github.io/qr-menu-demo/ --tag live
```

배포 후 실 URL 검증 결과는 `build/test_report_live.json` 에 저장됩니다.

## 배포

- 저장소: `galgory18/qr-menu-demo` (Public) · Pages: `main / (root)`
- 업로드 대상: `index.html`, `assets/**` (build/·screenshots/·submission/ 제외)
- 업로드 후 브라우저 GitHub 세션에서 발급한 fine-grained PAT(1일 만료)는 **사용 직후 삭제 + HTTP 401 확인 + vault 삭제**까지 완료했습니다.
