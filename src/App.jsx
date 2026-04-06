import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Brain,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  RotateCcw,
  Sparkles,
  Volume2,
} from 'lucide-react';
import './App.css';

const wordData = [
  { id: 1, day: 1, category: '행동주의', word: 'Behaviorism', meaning: '행동주의' },
  { id: 2, day: 1, category: '행동주의', word: 'conditioning', meaning: '조건화' },
  { id: 3, day: 1, category: '행동주의', word: 'habit formation', meaning: '습관 형성' },
  { id: 4, day: 1, category: '행동주의', word: 'environment', meaning: '환경' },
  { id: 5, day: 1, category: '행동주의', word: 'stimulus (pl. stimuli)', meaning: '자극' },
  { id: 6, day: 1, category: '행동주의', word: 'response', meaning: '반응' },
  { id: 7, day: 1, category: '행동주의', word: 'reinforcement', meaning: '강화' },
  { id: 8, day: 1, category: '행동주의', word: 'reinforce', meaning: '강화하다' },
  { id: 9, day: 1, category: '행동주의', word: 'tabula rasa', meaning: '백지상태' },
  { id: 10, day: 1, category: '행동주의', word: 'mimicry, imitation', meaning: '모방' },
  { id: 11, day: 1, category: '행동주의', word: 'repetition', meaning: '반복' },
  { id: 12, day: 1, category: '행동주의', word: 'audiolingualism', meaning: '청화식 교수법' },
  { id: 13, day: 1, category: '행동주의', word: 'drill', meaning: '반복 연습' },
  { id: 14, day: 1, category: '생득주의', word: 'Nativism/Innatism', meaning: '생득주의' },
  { id: 15, day: 1, category: '생득주의', word: 'LAD; Language Acquisition Device', meaning: '언어 습득 장치' },
  { id: 16, day: 1, category: '생득주의', word: 'innate', meaning: '선천적인, 타고난' },
  { id: 17, day: 1, category: '생득주의 추가', word: 'hypothesis', meaning: '가설' },
  { id: 18, day: 1, category: '생득주의 추가', word: 'hypothesize', meaning: '가설을 세우다[제기하다]' },
  { id: 19, day: 2, category: '구성주의 / 기능적 접근', word: 'Constructivism', meaning: '구성주의' },
  { id: 20, day: 2, category: '구성주의 / 기능적 접근', word: 'cognitive dimension', meaning: '인지적 차원' },
  { id: 21, day: 2, category: '구성주의 / 기능적 접근', word: 'social dimension', meaning: '사회적 차원' },
  { id: 22, day: 2, category: '구성주의 / 기능적 접근', word: '(social) interaction', meaning: '(사회적) 상호작용' },
  { id: 23, day: 2, category: '구성주의 / 기능적 접근', word: 'interact', meaning: '상호작용하다' },
  { id: 24, day: 2, category: '구성주의 / 기능적 접근', word: 'teacher-centered', meaning: '교사 중심의' },
  { id: 25, day: 2, category: '구성주의 / 기능적 접근', word: 'student-centered', meaning: '학습자 중심의' },
  { id: 26, day: 2, category: '구성주의 / 기능적 접근', word: 'Functional Approach', meaning: '기능적 접근' },
  { id: 27, day: 2, category: '구성주의 / 기능적 접근', word: 'communicative', meaning: '의사소통적' },
  { id: 28, day: 2, category: '구성주의 / 기능적 접근', word: 'function', meaning: '기능' },
  { id: 29, day: 2, category: '구성주의 / 기능적 접근', word: 'pragmatic', meaning: '화용론적' },
  { id: 30, day: 2, category: '구성주의 / 기능적 접근', word: 'form', meaning: '형태' },
  { id: 31, day: 2, category: '기능적 접근 추가', word: 'internal', meaning: '내부의' },
  { id: 32, day: 2, category: '기능적 접근 추가', word: 'generative', meaning: '문장을 생성하는' },
  { id: 33, day: 2, category: '기능적 접근 추가', word: 'morpheme', meaning: '형태소' },
  { id: 34, day: 2, category: 'Five Hypotheses (Krashen)', word: 'Acquisition-Learning Hypothesis', meaning: '습득-학습 가설' },
  { id: 35, day: 2, category: 'Five Hypotheses (Krashen)', word: 'acquisition', meaning: '습득' },
  { id: 36, day: 2, category: 'Five Hypotheses (Krashen)', word: 'subconscious', meaning: '무의식적인, 잠재의식의' },
  { id: 37, day: 2, category: 'Five Hypotheses (Krashen)', word: 'intuition', meaning: '직관' },
  { id: 38, day: 3, category: 'Language Learning', word: 'implicit', meaning: '암시적, 암묵적' },
  { id: 39, day: 3, category: 'Language Learning', word: 'fluency', meaning: '유창성' },
  { id: 40, day: 3, category: 'Language Learning', word: 'learning', meaning: '학습' },
  { id: 41, day: 3, category: 'Language Learning', word: 'conscious', meaning: '의식적인' },
  { id: 42, day: 3, category: 'Language Learning', word: 'explicit', meaning: '명시적' },
  { id: 43, day: 3, category: 'Monitor Hypothesis', word: 'Monitor Hypothesis', meaning: '모니터 가설' },
  { id: 44, day: 3, category: 'Monitor Hypothesis', word: 'editor', meaning: '교정자' },
  { id: 45, day: 3, category: 'Input Hypothesis', word: 'Input Hypothesis', meaning: '입력 가설' },
  { id: 46, day: 3, category: 'Input Hypothesis', word: 'input', meaning: '입력' },
  { id: 47, day: 3, category: 'Input Hypothesis', word: 'output', meaning: '출력' },
  { id: 48, day: 3, category: 'Input Hypothesis', word: 'comprehensible input', meaning: '이해 가능한 입력' },
  { id: 49, day: 3, category: 'Input Hypothesis', word: 'message', meaning: '메시지' },
  { id: 50, day: 3, category: 'Input Hypothesis', word: 'intelligible', meaning: '이해할 수 있는' },
  { id: 51, day: 3, category: 'Input Hypothesis', word: 'modify', meaning: '수정하다' },
  { id: 52, day: 3, category: 'Speech Types', word: 'caretaker speech/talk', meaning: '보모말' },
  { id: 53, day: 3, category: 'Speech Types', word: 'foreigner speech/talk', meaning: '외국인 말' },
  { id: 54, day: 3, category: 'Tools/Periods', word: 'realia', meaning: '실물' },
  { id: 55, day: 3, category: 'Tools/Periods', word: 'silent period', meaning: '침묵기' },
  { id: 56, day: 3, category: 'Affective Filter', word: 'Affective Filter Hypothesis', meaning: '정의적 여과막 가설' },
  { id: 57, day: 3, category: 'Affective Filter', word: 'motivation', meaning: '동기' },
  { id: 58, day: 3, category: 'Affective Filter', word: 'confidence', meaning: '자신감' },
  { id: 59, day: 3, category: 'Affective Filter', word: 'anxiety', meaning: '불안감' },
  { id: 60, day: 4, category: 'Natural Order Hypothesis', word: 'Natural Order Hypothesis', meaning: '자연 순서 가설' },
  { id: 61, day: 4, category: 'Natural Order Hypothesis', word: 'predictable', meaning: '예측 가능한' },
  { id: 62, day: 4, category: 'Natural Order Hypothesis', word: 'zero option', meaning: '문법 지도가 필요 없다는 Krashen 입장' },
  { id: 63, day: 4, category: 'Additional Context Words', word: 'mutually', meaning: '상호간에' },
  { id: 64, day: 4, category: 'Additional Context Words', word: 'exclusive', meaning: '배타적인' },
  { id: 65, day: 4, category: 'Additional Context Words', word: 'spontaneous', meaning: '즉흥적인' },
  { id: 66, day: 4, category: 'Additional Context Words', word: 'relevant', meaning: '관련 있는' },
  { id: 67, day: 4, category: 'Additional Context Words', word: 'current', meaning: '현재의' },
  { id: 68, day: 4, category: 'Additional Context Words', word: 'competence', meaning: '능력' },
  { id: 69, day: 4, category: 'Additional Context Words', word: 'corollary', meaning: '필연적인 결과' },
  { id: 70, day: 4, category: 'Additional Context Words', word: 'overwhelm', meaning: '압도하다' },
  { id: 71, day: 4, category: 'Additional Context Words', word: 'elaborate', meaning: '(더) 자세히 설명하다' },
  { id: 72, day: 4, category: 'Additional Context Words', word: 'emerge', meaning: '나타나다' },
  { id: 73, day: 4, category: 'Additional Context Words', word: 'metaphor', meaning: '비유' },
  { id: 74, day: 4, category: 'Additional Context Words', word: 'well-disposed', meaning: '(...에 대해) 호의적인' },
  { id: 75, day: 4, category: 'Additional Context Words', word: 'block', meaning: '차단하다' },
  { id: 76, day: 4, category: 'Additional Context Words', word: 'appear', meaning: '...처럼 보인다' },
  { id: 77, day: 4, category: 'Additional Context Words', word: 'determine', meaning: '확정[결정]하다' },
  { id: 78, day: 4, category: 'Additional Context Words', word: 'evidence', meaning: '증거' },
  { id: 79, day: 4, category: 'Additional Context Words', word: 'independent of', meaning: '...와는 관계없이' },
  { id: 80, day: 4, category: 'Output Hypothesis', word: 'semantic processing', meaning: '의미 처리 과정' },
  { id: 81, day: 5, category: 'Output Hypothesis Functions', word: 'syntactic processing', meaning: '통사적 처리' },
  { id: 82, day: 5, category: 'Output Hypothesis Functions', word: 'pushed output', meaning: '강요된 출력' },
  { id: 83, day: 5, category: 'Output Hypothesis Functions', word: 'noticing function', meaning: '주목화 기능' },
  { id: 84, day: 5, category: 'Output Hypothesis Functions', word: 'hypothesis-testing function', meaning: '가설 검증 기능' },
  { id: 85, day: 5, category: 'Output Hypothesis Functions', word: 'metalinguistic function', meaning: '상위언어적 기능' },
  { id: 86, day: 5, category: 'Output Hypothesis Context', word: 'convincing', meaning: '설득력 있는' },
  { id: 87, day: 5, category: 'Output Hypothesis Context', word: 'significant', meaning: '중요한' },
  { id: 88, day: 5, category: 'Output Hypothesis Context', word: 'attempt', meaning: '시도' },
  { id: 89, day: 5, category: 'Output Hypothesis Context', word: 'convey', meaning: '전달하다' },
  { id: 90, day: 5, category: 'Output Hypothesis Context', word: 'shortcoming', meaning: '단점' },
  { id: 91, day: 5, category: 'Output Hypothesis Context', word: 'prompt', meaning: '(어떻게 하도록·되도록) 하다' },
  { id: 92, day: 5, category: 'Output Hypothesis Context', word: 'recognize', meaning: '인식하다' },
  { id: 93, day: 5, category: 'Output Hypothesis Context', word: 'means', meaning: '수단' },
  { id: 94, day: 5, category: 'Output Hypothesis Context', word: 'reflect', meaning: '~을 되돌아보다' },
  { id: 95, day: 5, category: 'Output Hypothesis Context', word: 'manifest', meaning: '나타내다' },
  { id: 96, day: 5, category: 'Output Hypothesis Context', word: 'crystallize', meaning: '구체화하다' },
  { id: 97, day: 5, category: 'Output Hypothesis Context', word: 'inconsistency', meaning: '불일치' },
  { id: 98, day: 5, category: 'Interaction Hypothesis', word: 'social interaction', meaning: '사회적 상호작용' },
  { id: 99, day: 5, category: 'Interaction Hypothesis', word: 'modified interaction', meaning: '수정된 상호작용' },
  { id: 100, day: 5, category: 'Interaction Hypothesis', word: 'meaning negotiation / negotiation of meaning', meaning: '의미 협상' },
];

const dayMeta = {
  1: { label: 'Day 1', theme: 'Behaviorism & Nativism' },
  2: { label: 'Day 2', theme: 'Constructivism & Krashen' },
  3: { label: 'Day 3', theme: 'Input & Affective Filter' },
  4: { label: 'Day 4', theme: 'Natural Order & Context' },
  5: { label: 'Day 5', theme: 'Output & Interaction' },
};

function App() {
  const [selectedDay, setSelectedDay] = useState(5);
  const [view, setView] = useState('list');
  const [checkedWords, setCheckedWords] = useState({});
  const [flashCardIndex, setFlashCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [quizPool, setQuizPool] = useState([]);
  const [quizState, setQuizState] = useState({
    currentIndex: 0,
    score: 0,
    showResult: false,
    options: [],
    selectedOption: null,
    isCorrect: null,
  });

  const currentWords = useMemo(
    () => wordData.filter((item) => item.day === selectedDay),
    [selectedDay],
  );

  const categories = useMemo(
    () => [...new Set(currentWords.map((item) => item.category))],
    [currentWords],
  );

  const dayProgress = useMemo(() => {
    if (currentWords.length === 0) return 0;
    const checkedCount = currentWords.filter((item) => checkedWords[item.id]).length;
    return Math.round((checkedCount / currentWords.length) * 100);
  }, [checkedWords, currentWords]);

  const toggleCheck = (id) => {
    setCheckedWords((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const speak = (text) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.92;
    window.speechSynthesis.speak(utterance);
  };

  const goToDay = (day) => {
    setSelectedDay(day);
    setView('list');
    setFlashCardIndex(0);
    setIsFlipped(false);
  };

  const nextCard = () => {
    setIsFlipped(false);
    window.setTimeout(() => {
      setFlashCardIndex((prev) => (prev + 1) % currentWords.length);
    }, 140);
  };

  const prevCard = () => {
    setIsFlipped(false);
    window.setTimeout(() => {
      setFlashCardIndex((prev) => (prev - 1 + currentWords.length) % currentWords.length);
    }, 140);
  };

  const startQuiz = () => {
    const shuffled = [...currentWords].sort(() => Math.random() - 0.5);
    setQuizPool(shuffled);
    setQuizState({
      currentIndex: 0,
      score: 0,
      showResult: false,
      options: [],
      selectedOption: null,
      isCorrect: null,
    });
    setView('quiz');
  };

  useEffect(() => {
    setFlashCardIndex(0);
    setIsFlipped(false);
  }, [selectedDay]);

  useEffect(() => {
    if (view === 'quiz' && quizPool.length > 0 && !quizState.showResult) {
      const correctWord = quizPool[quizState.currentIndex];
      const options = [correctWord.meaning];
      const allMeanings = wordData.map((item) => item.meaning);

      while (options.length < 4) {
        const randomMeaning = allMeanings[Math.floor(Math.random() * allMeanings.length)];
        if (!options.includes(randomMeaning)) {
          options.push(randomMeaning);
        }
      }

      setQuizState((prev) => ({
        ...prev,
        options: options.sort(() => Math.random() - 0.5),
        selectedOption: null,
        isCorrect: null,
      }));
    }
  }, [view, quizState.currentIndex, quizPool, quizState.showResult]);

  const handleQuizAnswer = (option) => {
    if (quizState.selectedOption !== null) return;

    const isCorrect = option === quizPool[quizState.currentIndex].meaning;
    setQuizState((prev) => ({
      ...prev,
      selectedOption: option,
      isCorrect,
      score: isCorrect ? prev.score + 1 : prev.score,
    }));

    window.setTimeout(() => {
      if (quizState.currentIndex < quizPool.length - 1) {
        setQuizState((prev) => ({ ...prev, currentIndex: prev.currentIndex + 1 }));
      } else {
        setQuizState((prev) => ({ ...prev, showResult: true }));
      }
    }, 1100);
  };

  const activeCard = currentWords[flashCardIndex];

  return (
    <div className="app-shell">
      <div className="ambient ambient-a" />
      <div className="ambient ambient-b" />

      <header className="hero-panel">
        <div className="hero-copy">
          <p className="eyebrow">
            <Sparkles size={14} /> Teaching English Vocabulary Studio
          </p>
          <h1>임용 영단어 정복</h1>
          <p className="hero-description">
            day별 학습 목록, 플래시카드, 무작위 퀴즈를 한 화면 흐름 안에서 매끄럽게 돌리는
            인터랙티브 영단어장입니다.
          </p>
        </div>

        <div className="hero-stats">
          <div className="stat-card glass">
            <span className="stat-label">Current day</span>
            <strong>{dayMeta[selectedDay].label}</strong>
            <small>{dayMeta[selectedDay].theme}</small>
          </div>
          <div className="stat-card glass accent">
            <span className="stat-label">Progress</span>
            <strong>{dayProgress}%</strong>
            <small>
              {currentWords.filter((item) => checkedWords[item.id]).length} / {currentWords.length} 완료
            </small>
          </div>
        </div>
      </header>

      <main className="main-layout">
        <aside className="side-panel glass">
          <div className="panel-title">
            <span>Study Days</span>
            <small>5-day sequence</small>
          </div>

          <div className="day-list">
            {[1, 2, 3, 4, 5].map((day) => (
              <button
                key={day}
                type="button"
                className={`day-pill ${selectedDay === day ? 'active' : ''}`}
                onClick={() => goToDay(day)}
              >
                <span>{dayMeta[day].label}</span>
                <small>{dayMeta[day].theme}</small>
              </button>
            ))}
          </div>

          <div className="panel-title second">
            <span>Modes</span>
            <small>switch instantly</small>
          </div>

          <div className="mode-switcher">
            <button
              type="button"
              className={`mode-button ${view === 'list' ? 'active' : ''}`}
              onClick={() => setView('list')}
            >
              <BookOpen size={18} /> 학습 목록
            </button>
            <button
              type="button"
              className={`mode-button ${view === 'flashcard' ? 'active' : ''}`}
              onClick={() => setView('flashcard')}
            >
              <CreditCard size={18} /> 플래시 카드
            </button>
            <button
              type="button"
              className={`mode-button ${view === 'quiz' ? 'active' : ''}`}
              onClick={startQuiz}
            >
              <Brain size={18} /> 무작위 퀴즈
            </button>
          </div>
        </aside>

        <section className="content-panel">
          {view === 'list' && (
            <div className="view-stack">
              {categories.map((category) => (
                <section key={category} className="category-block glass">
                  <div className="category-head">
                    <span>{category}</span>
                    <small>
                      {currentWords.filter((item) => item.category === category).length} words
                    </small>
                  </div>

                  <div className="word-grid">
                    {currentWords
                      .filter((item) => item.category === category)
                      .map((item) => (
                        <article
                          key={item.id}
                          className={`word-card ${checkedWords[item.id] ? 'checked' : ''}`}
                          onClick={() => toggleCheck(item.id)}
                        >
                          <div className="word-main">
                            <div>
                              <h3>{item.word}</h3>
                              <p>{item.meaning}</p>
                            </div>
                            <button
                              type="button"
                              className="sound-button"
                              aria-label={`${item.word} 발음 듣기`}
                              onClick={(event) => {
                                event.stopPropagation();
                                speak(item.word);
                              }}
                            >
                              <Volume2 size={18} />
                            </button>
                          </div>

                          <div className="word-foot">
                            <span>{item.category}</span>
                            <div className={`check-indicator ${checkedWords[item.id] ? 'active' : ''}`}>
                              <CheckCircle2 size={18} />
                            </div>
                          </div>
                        </article>
                      ))}
                  </div>
                </section>
              ))}
            </div>
          )}

          {view === 'flashcard' && activeCard && (
            <div className="flash-stage glass">
              <div className="flash-topbar">
                <div>
                  <span className="mini-label">Flash mode</span>
                  <strong>
                    {flashCardIndex + 1} / {currentWords.length}
                  </strong>
                </div>
                <button type="button" className="ghost-button" onClick={() => speak(activeCard.word)}>
                  <Volume2 size={16} /> 발음 듣기
                </button>
              </div>

              <button
                type="button"
                className={`flashcard-shell ${isFlipped ? 'flipped' : ''}`}
                onClick={() => setIsFlipped((prev) => !prev)}
              >
                <div className="flashcard-face flashcard-front">
                  <span>{activeCard.category}</span>
                  <h2>{activeCard.word}</h2>
                  <p>클릭해서 뜻 보기</p>
                  <RotateCcw size={24} />
                </div>
                <div className="flashcard-face flashcard-back">
                  <span>Meaning</span>
                  <h2>{activeCard.meaning}</h2>
                  <p>{activeCard.word}</p>
                </div>
              </button>

              <div className="flash-controls">
                <button type="button" className="nav-button" onClick={prevCard}>
                  <ChevronLeft size={22} /> 이전
                </button>
                <button type="button" className="nav-button emphasis" onClick={nextCard}>
                  다음 <ChevronRight size={22} />
                </button>
              </div>
            </div>
          )}

          {view === 'quiz' && (
            <div className="quiz-stage glass">
              {!quizState.showResult && quizPool.length > 0 ? (
                <>
                  <div className="quiz-head">
                    <div>
                      <span className="mini-label">Quiz progress</span>
                      <strong>
                        {quizState.currentIndex + 1} / {quizPool.length}
                      </strong>
                    </div>
                    <div className="score-chip">정답 {quizState.score}</div>
                  </div>

                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{ width: `${((quizState.currentIndex + 1) / quizPool.length) * 100}%` }}
                    />
                  </div>

                  <div className="quiz-card">
                    <span>뜻을 고르세요</span>
                    <h2>{quizPool[quizState.currentIndex].word}</h2>
                  </div>

                  <div className="quiz-options">
                    {quizState.options.map((option) => {
                      const isSelected = quizState.selectedOption === option;
                      const isCorrectOption = option === quizPool[quizState.currentIndex].meaning;

                      let className = 'quiz-option';
                      if (quizState.selectedOption !== null) {
                        if (isCorrectOption) className += ' correct';
                        else if (isSelected) className += ' wrong';
                        else className += ' muted';
                      }

                      return (
                        <button
                          key={option}
                          type="button"
                          disabled={quizState.selectedOption !== null}
                          className={className}
                          onClick={() => handleQuizAnswer(option)}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </>
              ) : (
                <div className="result-card">
                  <span className="result-badge">Session complete</span>
                  <h2>{dayMeta[selectedDay].label} 완료</h2>
                  <p>{dayMeta[selectedDay].theme} 범위를 다시 한 번 정리해보세요.</p>

                  <div className="result-score">
                    {Math.round((quizState.score / quizPool.length) * 100)}
                    <small>%</small>
                  </div>

                  <div className="result-stats">
                    <div>
                      <span>Total</span>
                      <strong>{quizPool.length}</strong>
                    </div>
                    <div>
                      <span>Correct</span>
                      <strong>{quizState.score}</strong>
                    </div>
                  </div>

                  <button type="button" className="restart-button" onClick={startQuiz}>
                    다시 풀기
                  </button>
                </div>
              )}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
