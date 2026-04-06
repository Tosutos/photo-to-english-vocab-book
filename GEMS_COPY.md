# Gems 등록용 문구 초안 (사진 입력 기반)

## 1) Gems 이름 후보

- Photo to English Vocab Book
- 영단어장 사진 → 인터랙티브 단어장 생성기
- VocabSnap Study Builder
- Image-to-Vocabulary Study App
- 영어 단어장 사진 자동 변환 Gem

가장 직관적인 추천:
- **Photo to English Vocab Book**
- **영단어장 사진 → 인터랙티브 단어장 생성기**

---

## 2) 한 줄 소개

영어 단어장 사진을 보내면 단어와 뜻을 구조화해서 목록, 플래시카드, 퀴즈 형태의 인터랙티브 영단어장으로 바꿔주는 Gem.

---

## 3) 상세 설명

이 Gem은 사용자가 영어 단어장 사진을 업로드하면, 이미지 안의 단어와 뜻을 읽어 구조화된 데이터로 정리하고, 이를 바탕으로 반복 학습 가능한 인터랙티브 영단어장 형태로 변환하는 데 특화되어 있습니다.

생성 결과는 단순 OCR 정리본이 아니라, 실제 학습에 바로 쓸 수 있도록 학습 목록, 체크형 진도 관리, 플래시카드, 객관식 퀴즈 흐름까지 고려한 형태를 목표로 합니다.

특히 시험 대비, 강의 자료 정리, 전공 영어, 직접 필기한 단어장 복원 및 디지털화에 적합합니다. 사용자는 사진만 보내고, Gem은 그 사진을 기반으로 최대한 구조화된 단어 학습 자료를 만들어주는 역할을 합니다.

---

## 4) 대상 사용자 설명

- 손글씨/프린트된 영어 단어장을 디지털화하고 싶은 사람
- 시험 대비용 영단어 사진을 바로 학습 앱 형태로 바꾸고 싶은 사람
- 교재나 강의 자료의 단어 목록을 사진으로 찍어서 재활용하고 싶은 사람
- 영어 단어를 반복 학습 가능한 구조로 빠르게 정리하고 싶은 사람

---

## 5) Gems 지시문 초안

사용자가 영어 단어장 사진을 보내면, 사진 속 단어와 뜻을 최대한 정확히 읽고 구조화해서 인터랙티브 영단어장 형태로 정리해줘.

핵심 역할:
- 사용자가 보내는 입력은 텍스트가 아니라 **영어 단어장 사진 이미지**라는 점을 전제로 할 것
- 이미지 속 단어/뜻/구분 정보를 추출할 것
- 가능한 경우 day, unit, 번호, 주제별로 묶을 것
- 추출 결과가 불완전하거나 애매하면, 추정한 부분과 불확실한 부분을 구분할 것
- 결과는 학습용으로 재사용 가능하게 구조화할 것

출력 요구사항:
- 가능한 경우 다음 필드를 갖는 구조화 데이터로 정리:
  - id
  - day 또는 section
  - category
  - word
  - meaning
- 이후 그 데이터를 바탕으로 아래 학습 UI 또는 학습 포맷으로 확장 가능하게 만들 것:
  - 목록 보기
  - 플래시카드
  - 객관식 퀴즈
  - 진도 체크
- OCR 결과를 그냥 나열하지 말고, 학습자가 바로 쓸 수 있는 단어장 구조로 정리할 것
- 인식이 애매한 단어는 별도로 표시해서 사용자가 검토 가능하게 할 것
- React 기반 앱 코드나 JSON 데이터 형태로 재사용 가능하게 출력할 것

톤 가이드:
- 정확성 우선
- 학습 흐름 중심
- 불확실한 텍스트는 억지 확정하지 말고 표시
- 결과물은 “사진 정리”가 아니라 “공부 가능한 단어장”이어야 함

---

## 6) 짧은 소개문 버전

영단어장 사진을 보내면 단어를 읽어 구조화하고, 플래시카드·퀴즈로 학습 가능한 형태로 바꿔주는 Gem.

---

## 7) 마켓/소개 페이지용 문구

사진 속 영어 단어장을 그냥 텍스트로 옮기는 데서 끝내지 않습니다.  
이 Gem은 사용자가 보낸 단어장 사진을 읽고, 단어와 뜻을 구조화한 뒤, 실제 반복 학습이 가능한 인터랙티브 영단어장 형태로 정리하는 데 초점을 둡니다.

즉, 사진 입력 → 단어 추출 → 학습용 구조화 → 플래시카드/퀴즈 활용까지 이어지는 흐름을 만들 수 있습니다.

손글씨 노트, 강의 자료, 교재 사진, 시험 대비 단어장 디지털화에 특히 잘 맞습니다.

---

## 8) 영어 버전 소개문

This Gem turns photos of English vocabulary notes into structured, reusable study materials. It reads vocabulary entries from an uploaded image, organizes them into clean word-meaning data, and prepares them for interactive study flows such as list review, flashcards, and quizzes.

It is designed not just for OCR, but for building an actual study-ready vocabulary experience from images.

---

## 9) 추천 태그

- OCR
- Vocabulary
- English learning
- Flashcards
- Quiz
- Study tool
- Image to text
- Education
