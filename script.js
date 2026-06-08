// ===== 問題データ =====
const questions = [
  {
    question: '太陽系で最も大きな惑星はどれでしょうか？',
    choices: ['土星', '木星', '天王星', '海王星'],
    answer: 1,
    explanation: '木星は直径が約14万2,984kmで、太陽系最大の惑星です。質量は他の惑星すべてを合わせた2倍以上あります。'
  },
  {
    question: '日本で2番目に高い山はどれでしょうか？',
    choices: ['北岳', '奥穂高岳', '槍ヶ岳', '間ノ岳'],
    answer: 0,
    explanation: '北岳（標高3,193m）は南アルプスにある山で、富士山（3,776m）に次ぐ日本第2位の高峰です。'
  },
  {
    question: '人体の中で最も大きな臓器はどれでしょうか？',
    choices: ['肺', '肝臓', '皮膚', '心臓'],
    answer: 2,
    explanation: '皮膚は体表面を覆う最大の臓器で、成人の場合その面積は約1.6〜1.8m²、重さは約3〜4kgにもなります。'
  },
  {
    question: '国際宇宙ステーション（ISS）が地球を1周するのにかかる時間はおよそ何分でしょうか？',
    choices: ['約45分', '約90分', '約180分', '約360分'],
    answer: 1,
    explanation: 'ISSは高度約400kmを時速約27,700kmで飛行しており、地球を約90分（1日約16周）で1周します。'
  },
  {
    question: '「ゲルニカ」を描いた画家は誰でしょうか？',
    choices: ['サルバドール・ダリ', 'フリーダ・カーロ', 'パブロ・ピカソ', 'ワシリー・カンディンスキー'],
    answer: 2,
    explanation: 'ゲルニカはパブロ・ピカソが1937年に描いた大作で、スペイン内戦中のゲルニカ爆撃を題材にした反戦絵画です。現在マドリードのソフィア王妃芸術センターに所蔵されています。'
  },
  {
    question: '世界で最も面積が大きい国はどれでしょうか？',
    choices: ['中国', 'アメリカ', 'カナダ', 'ロシア'],
    answer: 3,
    explanation: 'ロシアの国土面積は約1,710万km²で世界最大です。日本の約45倍、地球の陸地面積の約11%を占めます。'
  },
  {
    question: '人間の体内で最も硬い組織はどれでしょうか？',
    choices: ['骨', '歯のエナメル質', '爪', '軟骨'],
    answer: 1,
    explanation: '歯のエナメル質はモース硬度7で、人体の中で最も硬い組織です。骨はモース硬度5程度で、エナメル質のほうが硬くなっています。'
  },
  {
    question: 'オリンピックの五輪の輪が表しているものはどれでしょうか？',
    choices: ['5大陸', '5つの海', '5つの精神', '5つの競技種別'],
    answer: 0,
    explanation: '五輪の輪はアフリカ・アメリカ・アジア・ヨーロッパ・オセアニアの5大陸を表しています。1913年にピエール・ド・クーベルタンが考案しました。'
  },
  {
    question: '日本の都道府県は全部でいくつあるでしょうか？',
    choices: ['43', '45', '47', '49'],
    answer: 2,
    explanation: '日本は1都（東京都）・1道（北海道）・2府（大阪府・京都府）・43県の計47都道府県で構成されています。'
  }
];

// ===== 状態管理 =====
const state = {
  currentIndex: 0,
  score: 0,
  answered: false
};

// ===== DOM参照 =====
const screens = {
  start: document.getElementById('start-screen'),
  quiz: document.getElementById('quiz-screen'),
  result: document.getElementById('result-screen')
};

const els = {
  startBtn: document.getElementById('start-btn'),
  nextBtn: document.getElementById('next-btn'),
  restartBtn: document.getElementById('restart-btn'),
  retryBtn: document.getElementById('retry-btn'),
  questionNumber: document.getElementById('question-number'),
  questionText: document.getElementById('question-text'),
  choices: document.getElementById('choices'),
  feedback: document.getElementById('feedback'),
  feedbackText: document.getElementById('feedback-text'),
  explanationText: document.getElementById('explanation-text'),
  progressFill: document.getElementById('progress-fill'),
  scoreNumber: document.getElementById('score-number'),
  scoreDenom: document.querySelector('.score-denom'),
  scoreMessage: document.getElementById('score-message')
};

// ===== 画面切り替え =====
const showScreen = (name) => {
  Object.values(screens).forEach(s => s.classList.remove('active'));
  screens[name].classList.add('active');
};

// ===== 問題を表示 =====
const renderQuestion = () => {
  const q = questions[state.currentIndex];
  state.answered = false;

  const progress = (state.currentIndex / questions.length) * 100;
  els.progressFill.style.width = `${progress}%`;
  els.questionNumber.textContent = `${state.currentIndex + 1} / ${questions.length}`;
  els.questionText.textContent = q.question;

  els.feedback.className = 'feedback hidden';

  els.choices.innerHTML = '';
  q.choices.forEach((choice, i) => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.textContent = choice;
    btn.setAttribute('aria-label', `選択肢${i + 1}: ${choice}`);
    btn.addEventListener('click', () => handleAnswer(i));
    els.choices.appendChild(btn);
  });
};

// ===== 回答処理 =====
const handleAnswer = (selectedIndex) => {
  if (state.answered) return;
  state.answered = true;

  const q = questions[state.currentIndex];
  const isCorrect = selectedIndex === q.answer;
  if (isCorrect) state.score++;

  const choiceBtns = els.choices.querySelectorAll('.choice-btn');
  choiceBtns.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.answer) {
      // 正解の選択肢を示す（自分が選んだかどうかで色分け）
      btn.classList.add(selectedIndex === i ? 'correct' : 'reveal');
    } else if (i === selectedIndex) {
      btn.classList.add('incorrect');
    }
  });

  els.feedback.className = `feedback ${isCorrect ? 'correct-fb' : 'incorrect-fb'}`;
  els.feedbackText.textContent = isCorrect ? '✓ 正解！' : '✗ 不正解…';
  els.explanationText.textContent = q.explanation;
  els.nextBtn.textContent =
    state.currentIndex === questions.length - 1 ? '結果を見る' : '次の問題へ';
};

// ===== 次の問題 or 結果 =====
const handleNext = () => {
  if (!state.answered) return;
  state.currentIndex++;
  if (state.currentIndex < questions.length) {
    renderQuestion();
  } else {
    showResult();
  }
};

// ===== 結果表示 =====
const showResult = () => {
  els.progressFill.style.width = '100%';
  els.scoreNumber.textContent = state.score;
  els.scoreDenom.textContent = `${questions.length}問中 ${state.score}問正解`;
  els.scoreMessage.textContent = getScoreMessage(state.score);
  showScreen('result');
};

// ===== スコアメッセージ =====
const getScoreMessage = (score) => {
  const total = questions.length;
  if (score === total) return '全問正解！完璧です！';
  if (score >= total * 0.8) return 'あと少し！とても優秀です！';
  if (score >= total * 0.6) return '半分以上正解！もう一歩です。';
  if (score >= total * 0.4) return 'もう少し！復習してみましょう。';
  if (score >= 1) return 'まだまだこれから！再チャレンジを。';
  return '全問不正解でした。もう一度挑戦！';
};

// ===== クイズをリセット =====
const resetQuiz = () => {
  state.currentIndex = 0;
  state.score = 0;
  state.answered = false;
  els.progressFill.style.width = '0%';
  renderQuestion();
  showScreen('quiz');
};

// ===== イベントリスナー =====
els.startBtn.addEventListener('click', resetQuiz);
els.nextBtn.addEventListener('click', handleNext);
els.restartBtn.addEventListener('click', resetQuiz);
els.retryBtn.addEventListener('click', () => showScreen('start'));
