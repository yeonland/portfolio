# 웹 퍼블리셔 정연주 포트폴리오

흩어진 정보를 한눈에 들어오는 화면으로 만드는 웹 퍼블리셔 정연주의 포트폴리오 사이트입니다.

🔗 **사이트:** https://yeonland.github.io/portfolio/

## 프로젝트

| 프로젝트 | 설명 | 기술 | 링크 |
|---|---|---|---|
| **한화문물연구원** (개인) | 문화재 조사기관 반응형 리뉴얼 (모바일 · 태블릿 · PC, 접근성 반영) | Figma · HTML · CSS · JavaScript · jQuery | [사이트](https://yeonland.github.io/portfolio/project_02/) · [설명](https://yeonland.github.io/portfolio/projects/hanwha.html) |
| **전시갈래** (개인) | 공공문화정보 기반 전시 탐색 서비스 | React · Vite · Vercel Functions · AI 코딩 도구 | [사이트](https://jeonsi-gallae.vercel.app/) · [GitHub](https://github.com/yeonland/jeonsi-gallae) |
| **교대노트** (개인) | 편의점 교대 보고를 자동으로 만드는 모바일 웹앱 | HTML · CSS · JavaScript · Claude Code | [사이트](https://yeonland.github.io/handover/) · [GitHub](https://github.com/yeonland/handover) |
| **땅파기전** (개인) | 공사 전 문화유산 사전 확인 지도 서비스 | React · Leaflet · Vercel Functions · AI 코딩 도구 | [사이트](https://before-digging.vercel.app/) · [GitHub](https://github.com/yeonland/before-digging) |
| **첫직관** (개인) | 경기장에 처음 가는 사람을 위한 직관 가이드 웹앱 | Figma · HTML · CSS · JavaScript · AI 코딩 도구 | [사이트](https://yeonland.github.io/first-gikgwan/) · [GitHub](https://github.com/yeonland/first-gikgwan) |
| **핀잇 PinIt** (개인) | 디자인 탐색부터 예약 문의까지 이어지는 모바일 앱 | Flutter · Dart · Vercel · AI 코딩 도구 | [사이트](https://pinit-beta.vercel.app/) · [GitHub](https://github.com/yeonland/pinit-app) |
| **소하** (개인) | 감성 디지털 문구 쇼핑몰 웹사이트 | Photoshop · Illustrator · HTML · CSS · Sass(SCSS) · JavaScript(jQuery에서 전환) · Swiper.js | [사이트](https://yeonland.github.io/portfolio/project_01/) · [설명](./project_01/README.md) · [기획서](./file/project_plan_01.pdf) |

### 한화문물연구원 — 문화재 조사기관 반응형 리뉴얼
- PC 화면만 있던 기관 홈페이지를 Figma로 다시 설계하고 모바일 · 태블릿 · PC 반응형으로 구현
- 문화재 실무 경험을 바탕으로 기관 콘텐츠 구조 정리, 반응형 메인과 인사말 서브페이지 구현
- 텍스트가 많은 화면에 사진·여백·줄 간격을 더해 읽기 편하게 개선
- 접근성: 글자가 함께 있는 장식용 아이콘 · 배너는 `alt=""`로 두어 화면 낭독기가 두 번 읽지 않도록 함

### 전시갈래 — 전시 탐색 서비스
- 공공문화정보 API로 전시 데이터를 조회하고 실시간 검색, 관람 상태 구분, 카드형 전시 목록 구현
- 기능과 화면을 정의해 ChatGPT·Claude Code로 구현

### 교대노트 — 편의점 교대 보고 자동 생성
- 실제 근무 흐름을 바탕으로 필요한 기능을 정의하고 Claude Code로 구현
- 지금도 근무하며 직접 쓰고 고치는 중

### 땅파기전 — 문화유산 사전 확인 지도
- 문화재 조사 현장에서 겪은 불편을 바탕으로 기획
- 지도에서 필지를 누르면 필요한 절차를 쉬운 말로 안내하도록 구현

### 첫직관 — 직관 가이드 웹앱
- 종이 티켓 스크랩북 콘셉트로 디자인 기준을 정함
- 응원팀을 고르면 구단 색이 화면 전체에 적용되도록 구현

### 핀잇 PinIt — 디자인 탐색 · 예약 문의 앱
- 네일·케이크·타투처럼 디자인을 보고 고르는 샵을 위한 Flutter 모바일 앱 (웹 빌드로 브라우저에서 체험 가능)
- 카테고리 홈, 2열 디자인 카드, 검색·키워드·가격대 필터, 보관함, 샵 지도 탐색 화면 구현
- 피드에서 고른 디자인이 자동 입력되는 예약 양식과 예약 문의 메시지 자동 생성·복사 기능 구현
- 직접 느낀 불편에서 아이디어를 내고, Claude와 유사 서비스 비교·차별점 분석을 거쳐 기획을 구체화
- 화면 구성과 기능 범위는 직접 정하고, 코드는 Claude를 활용해 구현

### 소하 — 디지털 문구 쇼핑몰
- 기획 흐름 정리부터 디자인·퍼블리싱까지 전담
- Swiper.js 슬라이드, 장바구니·최근 본 상품 인터랙션 구현 (처음엔 jQuery로 만들고 리뉴얼에서 JavaScript로 전환)
- 강사님의 코드 리뷰 피드백을 반영해 2차 버전에서 UI와 기능 개선 (페이지네이션, Top 버튼, 고정 헤더 앵커 위치 수정 등)
- 2026년 1차 리뉴얼(2026.10 – 2026.11): Sass 리팩터링, 반응형(PC · 태블릿 · 모바일), 장바구니 → 주문/결제 → 주문완료 흐름 추가

## 포트폴리오 사이트
- HTML · CSS · JavaScript · jQuery
- Flex · Grid · 미디어쿼리를 활용한 반응형 화면
- GitHub Pages 배포

## 연락처
- 이메일: yeonisle@gmail.com

---
이 사이트는 포트폴리오 용도로 제작되었으며, 상업적 이익을 창출하지 않습니다.
