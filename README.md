# 🍜 다국어 QR 메뉴판 데모 — 「해운대 로스터리 · 소금과 파도 (Salt & Wave Roastery)」

크몽 1순위 빈자리 실험 상품(파이프라인 1호기) **「카페·베이커리 다국어(한·영·일·중) QR 메뉴판 + 인스타 링크 + 인쇄 PDF」**의 라이브 데모와 납품 샘플 패키지입니다.

- **라이브 데모**: https://galgory18.github.io/qr-menu-demo/ (`galgory18/qr-menu-demo`, Public · GitHub Pages `main / (root)`)
- **포지션**: 예약·주문·결제·POS 시스템이 **아닙니다**. 메뉴 안내 + 기존 채널(네이버 예약/패스오더/전화/지도/인스타그램) **링크 연결 버튼**만 제공합니다. 첫 화면에 `샘플 데모 · 가상 매장` 배지를 항상 표시합니다.
- **가상 브랜드 고지**: ‘소금과 파도(Salt & Wave Roastery)’는 가상의 샘플 브랜드이며 실제 영업 매장이 아닙니다. 메뉴·가격·주소·전화번호·링크는 모두 예시이며, 페이지 하단과 PDF·QR 카드에 명시되어 있습니다.
- **사진**: `images` 명령으로 생성한 AI 연출 이미지 17장(웹용 WebP 변환, 원본 PNG는 `build/originals/`). 사진 깨짐 0건.

## 구성

```
products/qr_menu_demo/
├─ index.html                      라이브 데모 (정적 HTML, 외부 CDN 없음)
├─ assets/
│  ├─ css/style.css                디자인 (모바일 퍼스트, 390×844 기준)
│  ├─ js/i18n.js                   UI 문자열 4개 언어 (ko/en/ja/zh, 158키 동일)
│  ├─ js/menu.js                   메뉴 16종 데이터 (이름·설명·가격·알레르기·옵션 4개 언어)
│  ├─ js/app.js                    언어 전환·메뉴 상세 시트·안내 모달·복사/토스트
│  ├─ fonts/SaltWaveSans.woff2     Noto Sans CJK KR 서브셋 (OFL)
│  ├─ fonts/SaltWaveSerif.woff2    Noto Serif CJK KR 서브셋 (OFL)
│  ├─ img/*.webp                   메뉴 사진 16종 + 매장 히어로 (450w / 900w)
│  ├─ qr-live.svg                  라이브 URL QR (https://galgory18.github.io/qr-menu-demo/)
│  ├─ samples/                     페이지에 노출되는 납품 샘플 (경량 A4 PDF·QR 카드 PDF·썸네일)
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

1. **한·영·일·중 원탭 언어 전환** — 메뉴명·설명·카테고리·공지·버튼·알레르기·옵션·면책까지 4개 언어 100% 일치(159키×4). `?lang=en|ja|zh` 로 바로 열기 가능. 일본어·중국어는 자연 줄바꿈(`word-break: normal`)으로 히어로 잘림 0.
2. **기존 링크 연결 버튼 5종** — 네이버 예약 · 패스오더 · 전화 걸기 · 지도(카카오/네이버) · 인스타그램(@saltwave_haeundae 예시). 가상 매장이라 각 버튼은 **샘플 안내 모달**로 처리(죽은 링크 0건). 하단에 “기존 페이지로 연결하는 버튼 (직접 예약·결제 시스템 아님)” 안내 문구 표시.
3. **첫 화면 배지** — 히어로에 `샘플 데모 · 가상 매장` 배지 상시 노출(4개 언어).
4. **매장 공지 배너** — 연말 시즌 한정, 영업시간, 무료 Wi-Fi 원탭 복사(클립보드).
5. **메뉴 상세 시트** — 16개 메뉴(커피 5 · 논커피 4 · 디저트 5 · 원두/굿즈 2), 알레르기 6종 아이콘, HOT/ICED · 디카페인 +500원 · 샷 추가 +500원 · 분쇄 선택. 시트 본문 **맨 위에 ‘메뉴·옵션 참고용 미리보기입니다 — 주문·결제는 카운터에서 진행됩니다 (온라인 주문·결제 기능 없음)’ 안내 바**를 배치(옵션 선택 영역보다 위)하고, 합계 라벨은 **`예상 금액 (참고)`** 로 표시(4개 국어).
6. **적용 구성 · 납품 샘플 미리보기 섹션** — `assets/qr-live.svg` 실제 QR 이미지 + `assets/samples/saltwave_menu_a4_sample.pdf`(경량 2.1MB) · `saltwave_table_qr_card_sample.pdf`(0.5MB) 미리보기/다운로드 링크 + 썸네일.
7. **하단 크몽 판매 안내 배너** — “이 데모처럼 우리 가게 메뉴판 제작하기 · 월 이용료 0원 / 1회 제작 · 39,000원~” → 구성 안내 모달에 **3단 패키지(39,000 / 59,000 / 99,000원 · 납기 3/5/7일 · 수정 2/3/3회 · “참고 제안가 — 실제 판매가·조건은 크몽 상품 페이지 기준”)**, **조건 안내(수정 횟수 · 납품 후 메뉴 수정·유지보수 건당 10,000원(옵션) 또는 정적 HTML 원본 직접 수정 · ‘월 이용료 0원’ 조건: 무료 정적 호스팅(GitHub Pages / Netlify 기본 주소) 기준 0원, 커스텀 도메인 희망 시 연 1~2만 원 도메인 등록비만 실비 별도)** 과 **`크몽 상품 페이지로 이동`** 버튼(→ `https://kmong.com/gig/977113`, 새 창 `target="_blank" rel="noopener noreferrer"`). 버튼 위에는 **“크몽에 정식 등록된 상품입니다. 아래 버튼을 누르면 크몽 상품 페이지(새 창)로 이동합니다.”** 를 4개 국어로 표시하고, 모달 푸터의 보조 링크(`문의 문구 · 데모 링크 복사`)로 문의 문구·데모 링크 복사 화면을 열 수 있습니다(그 화면의 기본 버튼도 크몽 상품 페이지로 이동).

## 검증 방법 (재현)

```bash
cd products/qr_menu_demo
python3 build/validate_data.py                       # 정적 데이터 검사 (i18n·메뉴 완결성)
python3 -m http.server 8123 --bind 127.0.0.1 &        # 로컬 서빙
python3 build/test_site.py --base http://127.0.0.1:8123/ --tag local
# 실 URL 검증(배포 후)
python3 build/test_site.py --base https://galgory18.github.io/qr-menu-demo/ --tag live
```

배포 후 실 URL 검증 결과는 `build/test_report_live.json` 에 저장됩니다. (HTTP 200 · 콘솔/페이지/실패 요청 0 · 4개 언어 전환 실측 · 히어로 잘림/가로 넘침 0px(모바일 390×844·데스크톱 1280) · 메뉴 상세 시트 안내 바 위치 DOM 순서/좌표 · Wi-Fi 버튼 줄바꿈/라벨 (ja 포함) · 연결 모달 5종 · 크몽 모달 3단 패키지·조건·`https://kmong.com/gig/977113` 링크(href/target/rel)와 실제 클릭 새 탭 이동(모바일 390×844·데스크톱 1280×800) · QR 이미지 naturalWidth>0 · 샘플 PDF 200/%PDF · Chromium 내장 PDF 뷰어 렌더 + PDFium 고해상 렌더 양 페이지 QR 디코드 일치)

## v1.2 변경 사항 (뮤즈 최종 보완 5건)

1. **문의 버튼(모달)**: 구성 모달 하단 고정 바의 `문의하기 (샘플 상담)` 버튼 바로 위와 문의 화면 상단에 “현재는 데모 단계입니다. 대표 최종 승인·크몽 등록 후 실제 크몽/채널 문의처로 연결되는 자리입니다.” 를 4개 국어로 표시(문의 문구 복사 기능 유지).
2. **구성 창 조건 보강**: 패키지별 수정 횟수(BASIC 2회 / STANDARD 3회 / PREMIUM 3회 · 초기 오타·표기 수정 포함), 납품 후 메뉴 수정·유지보수(건당 10,000원 옵션 또는 정적 HTML 원본 직접 수정), ‘월 이용료 0원’ 조건(무료 정적 호스팅 GitHub Pages / Netlify 기본 주소 기준 0원 · 커스텀 도메인 희망 시 연 1~2만 원 등록비만 실비 별도)을 4개 국어로 명시.
3. **메뉴 상세 시트**: 옵션 선택 영역보다 위(시트 본문 맨 위)에 ‘주문·결제 없음’ 안내 바 배치, 합계 라벨을 `예상 금액 (참고)` 로 완화.
4. **일본어 Wi-Fi 버튼**: `white-space: nowrap` 유지 + 좁은 화면에서 버튼을 SSID 텍스트 아래 자기 줄로 내려 우측 정렬(`flex-wrap`, `flex: 1 1 190px`, `margin-left: auto`, 패딩 확대) — 390px에서 버튼 줄바꿈 0·겹침 0.
5. **A4 PDF 재확인**: `assets/samples/saltwave_menu_a4_sample.pdf` 를 Chromium 내장 PDF 뷰어(실 URL)로 1·2페이지 렌더 스크린샷 + PDFium 고해상 렌더로 한·영(1p)/일·중(2p)·가격·QR 깨짐/겹침 없음 확인(양 페이지 QR = 라이브 URL 디코드 일치).

## v1.3 변경 사항 (크몽 #977113 라이브 링크 교체 · 2026-12-24)

1. **문의/주문 버튼 → 크몽 상품 페이지**: 구성 모달 하단 고정 바의 CTA를 `크몽 상품 페이지로 이동` 링크(`<a href="https://kmong.com/gig/977113" target="_blank" rel="noopener noreferrer">`)로 교체. 4개 국어 동일.
2. **등록 전 안내 → 등록 후 안내 문구**: “현재는 데모 단계입니다…” 문구를 “크몽에 정식 등록된 상품입니다. 아래 버튼을 누르면 크몽 상품 페이지(새 창)로 이동합니다.” 로 교체(모달 고정 바 + 문의 화면 상단 공통). 가격 표기도 “크몽 등록 예정 (미게시)” → “실제 판매가·조건은 크몽 상품 페이지 기준”으로 정리.
3. **문의 문구·데모 링크 복사 보조 화면 유지**: 모달 푸터의 `문의 문구 · 데모 링크 복사` 링크로 열리며, 해당 화면의 기본 버튼도 크몽 상품 페이지로 이동. 복사 기능·토스트는 그대로.
4. **샘플 데모 고지 유지**: `샘플 데모 · 가상 매장` 배지, 가상 브랜드 면책, 메뉴 시트의 ‘주문·결제는 카운터에서’ 안내 바, 3단 패키지·수정 횟수·유지보수·월 이용료 0원 조건은 변경 없음.

## 배포

- 저장소: `galgory18/qr-menu-demo` (Public) · Pages: `main / (root)` · HTTPS 적용
- 업로드 대상: `index.html`, `README.md`, `assets/**` (build/·screenshots/·submission/ 제외)
- QR 코드(인쇄 PDF·테이블 QR 카드)는 모두 위 라이브 URL을 가리키며, 300dpi 렌더에서 디코드 일치를 확인했습니다.
