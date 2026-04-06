# Photo to English Vocab Book

영어 단어장 사진을 보내면, 사진 속 단어와 뜻을 구조화해서 인터랙티브 학습용 단어장으로 바꾸는 프로젝트입니다.

이 저장소는 두 가지 목적을 가집니다.

1. **사진 기반 영단어장 생성 Gem의 기준 구조 정리**
2. **추출된 단어 데이터를 바로 학습 가능한 UI로 보여주는 React 앱 제공**

---

## Core idea

사용자는 영어 단어장 사진을 보냅니다.

프로젝트/Gem은 다음 흐름을 목표로 합니다.

**사진 입력**
→ **단어/뜻 추출**
→ **구조화 데이터 정리**
→ **학습용 목록 / 플래시카드 / 퀴즈 생성**

즉, 단순 OCR 도구가 아니라 **공부 가능한 결과물**을 만드는 것이 핵심입니다.

---

## What this repo currently includes

현재 저장소에는 다음이 포함되어 있습니다.

- React + Vite 기반 인터랙티브 영단어장 UI
- day별 단어 목록 보기
- 체크 기반 학습 진도 표시
- Web Speech API 기반 발음 듣기
- 플래시카드 모드
- 무작위 객관식 퀴즈 모드
- 사진 기반 Gem 설명문 초안

현재 예시 데이터는 `src/App.jsx` 내부의 `wordData`에 포함되어 있으며,
향후에는 사진에서 추출한 결과를 이 데이터 구조로 변환해 연결하는 방식으로 확장할 수 있습니다.

---

## Intended workflow

### 1. User sends a photo
사용자가 영어 단어장 이미지(손글씨, 프린트, 교재 사진 등)를 보냅니다.

### 2. Extract vocabulary entries
이미지에서 가능한 한 정확하게 아래 정보를 추출합니다.

- word
- meaning
- day / unit / section
- category (if inferable)
- uncertainty notes for unclear OCR

### 3. Convert into structured study data
추출 결과를 학습용으로 재사용 가능한 구조화 데이터로 정리합니다.

예시:

```js
{
  id: 1,
  day: 1,
  category: 'Behaviorism',
  word: 'conditioning',
  meaning: '조건화'
}
```

### 4. Render as study app
정리된 데이터를 바탕으로 아래 학습 기능을 제공합니다.

- 목록 보기
- 플래시카드
- 객관식 퀴즈
- 진도 체크

---

## Tech stack

- React
- Vite
- lucide-react
- Custom CSS
- Web Speech API

---

## Run locally

```bash
npm install
npm run dev
```

---

## Build

```bash
npm run build
npm run preview
```

---

## Project structure

```text
src/
  App.jsx       # main vocabulary study UI
  App.css       # app-specific styling
  index.css     # global styles

GEMS_COPY.md    # copy drafts for Gem registration
README.md       # repository overview
```

---

## Suggested next upgrades

### Product / Gem layer
- 이미지 업로드 입력 UI 추가
- OCR 연동
- 인식 불확실 항목 검토 플로우 추가
- 추출 결과를 JSON으로 저장하는 파이프라인 추가

### Study layer
- localStorage 기반 진도 저장
- 오답노트 모드
- 주관식 테스트 모드
- 카테고리 필터
- 복습 우선순위 기능

### Repository / shipping layer
- LICENSE 추가
- 샘플 이미지와 샘플 결과 JSON 추가
- `src/data/words.js` 또는 JSON 파일로 데이터 분리
- Gem 등록용 `PROMPT.md` / `SPEC.md` 문서 추가

---

## Positioning

이 프로젝트의 핵심 포지셔닝은 아래와 같습니다.

> A Gem that turns photos of English vocabulary notes into structured, reusable, interactive study materials.

즉,
**사진 속 단어를 읽어내는 것**과
**그걸 실제 학습 가능한 도구로 바꾸는 것**
사이의 다리를 놓는 프로젝트입니다.

---

## License

원하시는 공개 범위에 따라 추가하면 됩니다.
보통은 MIT License를 추천합니다.
