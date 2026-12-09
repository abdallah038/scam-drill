import { scenarios } from './scenarios.js';
import { buildRun, finalScore, rankForScore, scoreRound, shareBand } from './game.js';

const $ = (id) => document.getElementById(id);
const icons = {
  voice: '<svg viewBox="0 0 24 24"><path d="M7 4h3l1.5 4-2 1.5a15 15 0 0 0 5 5L16 13l4 1.5v3c0 1.5-1 2.5-2.5 2.5C9.5 19.5 4.5 14.5 4 6.5 4 5 5 4 7 4Z"/></svg>',
  video: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="14" height="14" rx="3"/><path d="m17 10 4-2v8l-4-2M9 9l4 3-4 3Z"/></svg>',
  chat: '<svg viewBox="0 0 24 24"><path d="M5 4h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-8l-5 3v-3H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"/><path d="M8 9h8M8 13h5"/></svg>',
  web: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 8h18M7 6h.01M10 6h.01M8 13l2 2 5-5"/></svg>',
  check: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16 9"/></svg>',
  alert: '<svg viewBox="0 0 24 24"><path d="M12 4 3 20h18L12 4Z"/><path d="M12 9v5M12 17v.1"/></svg>',
};

const text = {
  en: {
    brandTag: 'Say it or cut it?', eyebrow: 'FREE 5-MINUTE SAFETY GAME',
    heroTitle: 'The voice sounds real.<br><em>Your next move matters.</em>',
    heroDescription: 'Practice eight realistic messages, calls, and videos. Catch the evidence, choose the safest response, and become the person your family can call before they click.',
    startButton: 'Start the safety drill', featureCases: '8 short cases', featurePrivacy: 'No account or tracking',
    caseLabel: 'CASE', scoreLabel: 'SCORE', evidenceInstruction: 'Tap the phrases that help your decision. Green marks your selected evidence.',
    verdictQuestion: '1. What is your first instinct?', stopTitle: 'STOP. Verify first', stopHint: 'Something does not add up', safeTitle: 'Looks safe', safeHint: 'The details check out',
    actionQuestion: '2. What is the safest next move?', submitAnswer: 'Check my answer', ruleTitle: 'THE RULE TO REMEMBER', nextCase: 'Next case', finalCase: 'See my report',
    reportLabel: 'YOUR VERIFICATION REPORT', verdictStat: 'correct calls', evidenceStat: 'clues caught', actionStat: 'safe moves',
    learnedTitle: 'YOUR NEW HABIT', learnedRule: 'Pause. Find an independent channel. Verify before you pay, click, or share a code.',
    shareResult: 'Share my result', downloadCard: 'Download score card', openScorePage: 'Open score-specific share page', playAgain: 'Play a new shuffle',
    fictional: 'All scenarios are fictional and safe. No answers leave your browser.', level: 'LEVEL', roundScore: 'Round score',
    verdictPoints: 'First instinct', evidencePoints: 'Evidence', actionPoints: 'Safe move',
    strong: 'Strong verification', medium: 'Good pause — keep checking', weak: 'This one caught you',
    correctClue: 'Caught', missedClue: 'Missed', falseClue: 'False alarm',
    copied: 'Result copied — paste it anywhere.', downloaded: 'Score card downloaded.', shareTitle: 'My Scam Drill result',
    shareText: (score, rank) => `I scored ${score}/100 and earned “${rank}” in Scam Drill. Can you spot AI deception and choose the safe response?`,
    resultMessages: ['Every pause is progress. Play again and practice the verification habit.', 'You are building a useful instinct. Keep checking the details independently.', 'Good instincts. Your next step is making verification automatic.', 'Strong work. You know when to pause and how to check safely.', 'Excellent. You are ready to help your family pause and verify.'],
  },
  ar: {
    brandTag: 'قول ولا قطع؟', eyebrow: 'لعبة أمان مجانية · 5 دقايق',
    heroTitle: 'الصوت ممكن يبقى حقيقي.<br><em>بس قرارك هو المهم.</em>',
    heroDescription: 'تدرّب على 8 رسايل ومكالمات وفيديوهات واقعية. اكتشف الدليل، اختار التصرف الآمن، وخليك الشخص اللي عيلتك تسأله قبل ما يدوسوا على أي لينك.',
    startButton: 'ابدأ تدريب الأمان', featureCases: '8 مواقف قصيرة', featurePrivacy: 'من غير حساب أو تتبع',
    caseLabel: 'الموقف', scoreLabel: 'النقاط', evidenceInstruction: 'دوس على الجمل اللي بتساعدك تقرر. اللون الأخضر معناه إنك اخترت الدليل.',
    verdictQuestion: '1. إيه أول إحساس عندك؟', stopTitle: 'قف. لازم أتأكد', stopHint: 'فيه حاجة مش مظبوطة', safeTitle: 'الوضع آمن', safeHint: 'التفاصيل منطقية',
    actionQuestion: '2. إيه أأمن خطوة بعد كده؟', submitAnswer: 'راجع إجابتي', ruleTitle: 'القاعدة اللي تفتكرها', nextCase: 'الموقف التالي', finalCase: 'شوف تقريري',
    reportLabel: 'تقرير التحقق بتاعك', verdictStat: 'قرارات صحيحة', evidenceStat: 'أدلة اكتشفتها', actionStat: 'تصرفات آمنة',
    learnedTitle: 'العادة الجديدة', learnedRule: 'قف. دور على قناة تواصل مستقلة. وتحقق قبل الدفع أو الضغط أو مشاركة أي كود.',
    shareResult: 'شارك نتيجتي', downloadCard: 'نزّل كارت النتيجة', openScorePage: 'افتح صفحة مشاركة النتيجة', playAgain: 'العب ترتيب جديد',
    fictional: 'كل المواقف خيالية وآمنة. إجاباتك لا تترك المتصفح.', level: 'المستوى', roundScore: 'نقاط الجولة',
    verdictPoints: 'القرار الأول', evidencePoints: 'الأدلة', actionPoints: 'التصرف الآمن',
    strong: 'تحقق ممتاز', medium: 'وقفة كويسة — كمّل تدقيق', weak: 'الموقف ده وقع منك',
    correctClue: 'اكتشفته', missedClue: 'فاتك', falseClue: 'إنذار كاذب',
    copied: 'النتيجة اتنسخت — تقدر تلصقها في أي مكان.', downloaded: 'كارت النتيجة اتنزّل.', shareTitle: 'نتيجتي في تدريب كشف النصب',
    shareText: (score, rank) => `جبت ${score}/100 ووصلت لمستوى «${rank}» في تدريب كشف النصب. تقدر تكتشف خداع الـAI وتختار التصرف الآمن؟`,
    resultMessages: ['كل وقفة تقدّم. العب تاني ودرّب نفسك على عادة التحقق.', 'إحساسك بيكبر. كمّل تدقيق في التفاصيل من مصدر مستقل.', 'إحساس كويس. الخطوة الجاية إن التحقق يبقى عادة تلقائية.', 'شغل قوي. بقت تعرف تقف وتتحقق بأمان.', 'ممتاز. تقدر تساعد عيلتك يقفوا ويتحققوا قبل أي خطوة.'],
  },
};

const state = {
  language: localStorage.getItem('scam-drill-language') === 'ar' ? 'ar' : 'en',
  run: [], round: 0, answers: [], verdict: null, evidence: new Set(), actionId: null, currentResult: null,
};

function localize(value) {
  return value?.[state.language] ?? value?.en ?? value;
}

function applyLanguage() {
  document.documentElement.lang = state.language;
  document.documentElement.dir = state.language === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const value = text[state.language][element.dataset.i18n];
    if (typeof value === 'string') element.innerHTML = value;
  });
  $('language-toggle').textContent = state.language === 'ar' ? 'English' : 'العربية';
  $('language-toggle').setAttribute('aria-label', state.language === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
}

function showScreen(name) {
  for (const screen of document.querySelectorAll('.screen')) {
    screen.hidden = screen.id !== `${name}-screen`;
    screen.classList.toggle('is-active', screen.id === `${name}-screen`);
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
  $('main').focus({ preventScroll: true });
}

function startGame() {
  state.run = buildRun(scenarios, Date.now());
  state.round = 0;
  state.answers = [];
  state.currentResult = null;
  showScreen('game');
  renderRound();
}

function renderRound(preserve = false) {
  const scenario = state.run[state.round];
  if (!preserve) {
    state.verdict = null;
    state.evidence = new Set();
    state.actionId = null;
    state.currentResult = null;
  }
  $('round-number').textContent = `${state.round + 1} / ${state.run.length}`;
  $('progress-fill').style.width = `${((state.round + 1) / state.run.length) * 100}%`;
  $('live-score').textContent = finalScore(state.answers.map((answer) => answer.result.total));
  $('scenario-sender').textContent = localize(scenario.sender);
  $('scenario-level').textContent = `${text[state.language].level} ${scenario.level}`;
  $('scenario-difficulty').textContent = scenario.category.toUpperCase();
  $('scenario-subject').textContent = localize(scenario.subject);
  $('scenario-card').dataset.scenarioId = scenario.id;
  $('channel-icon').innerHTML = icons[scenario.channel];
  $('message-box').replaceChildren();
  for (const segment of scenario.body[state.language]) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'message-part';
    button.textContent = segment.text;
    button.dataset.hasEvidence = String(Boolean(segment.evidence));
    button.dataset.evidenceId = segment.evidence || '';
    button.setAttribute('aria-pressed', String(Boolean(segment.evidence && state.evidence.has(segment.evidence))));
    if (segment.evidence && state.evidence.has(segment.evidence)) button.classList.add('is-selected');
    button.disabled = Boolean(state.currentResult);
    if (state.currentResult && segment.evidence) {
      const selected = state.evidence.has(segment.evidence);
      button.classList.add(selected ? 'is-correct' : 'is-missed');
    }
    button.addEventListener('click', () => toggleEvidence(segment.evidence, button));
    $('message-box').appendChild(button);
  }
  for (const button of document.querySelectorAll('[data-verdict]')) {
    const selected = button.dataset.verdict === state.verdict;
    button.setAttribute('aria-pressed', String(selected));
    button.disabled = Boolean(state.currentResult);
  }
  renderActions(scenario);
  updateSubmitState();
  $('feedback-card').hidden = !state.currentResult;
  $('submit-answer').hidden = Boolean(state.currentResult);
  if (state.currentResult) renderFeedback();
}

function renderActions(scenario) {
  const list = $('action-list');
  list.replaceChildren();
  scenario.actions.forEach((action, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'action-option';
    button.dataset.actionId = action.id;
    button.setAttribute('aria-pressed', String(action.id === state.actionId));
    button.disabled = Boolean(state.currentResult);
    const letter = document.createElement('span');
    letter.className = 'action-letter';
    letter.textContent = String.fromCharCode(65 + index);
    const label = document.createElement('span');
    label.textContent = localize(action);
    button.append(letter, label);
    button.addEventListener('click', () => {
      if (state.currentResult) return;
      state.actionId = action.id;
      for (const option of list.children) option.setAttribute('aria-pressed', String(option === button));
      updateSubmitState();
    });
    list.appendChild(button);
  });
}

function toggleEvidence(id, button) {
  if (!id || state.currentResult) return;
  if (state.evidence.has(id)) state.evidence.delete(id);
  else state.evidence.add(id);
  const selected = state.evidence.has(id);
  button.classList.toggle('is-selected', selected);
  button.setAttribute('aria-pressed', String(selected));
}

function updateSubmitState() {
  $('submit-answer').disabled = !(state.verdict && state.actionId);
}

function checkAnswer() {
  if (!(state.verdict && state.actionId) || state.currentResult) return;
  const scenario = state.run[state.round];
  const answer = { verdict: state.verdict, evidence: [...state.evidence], actionId: state.actionId };
  const result = scoreRound(scenario, answer);
  state.currentResult = result;
  state.answers.push({ scenario, answer, result });
  for (const button of document.querySelectorAll('.message-part')) {
    button.disabled = true;
    const id = button.dataset.evidenceId;
    if (!id) continue;
    button.classList.remove('is-selected');
    button.classList.add(state.evidence.has(id) ? 'is-correct' : 'is-missed');
  }
  for (const button of document.querySelectorAll('[data-verdict], .action-option')) button.disabled = true;
  $('submit-answer').hidden = true;
  $('feedback-card').hidden = false;
  renderFeedback();
  $('feedback-card').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function renderFeedback() {
  const scenario = state.run[state.round];
  const result = state.currentResult;
  const titleKey = result.total >= 70 ? 'strong' : result.total >= 40 ? 'medium' : 'weak';
  $('feedback-title').textContent = text[state.language][titleKey];
  $('feedback-icon').innerHTML = result.total >= 40 ? icons.check : icons.alert;
  $('feedback-score').textContent = `${text[state.language].roundScore}: ${result.total}/100`;
  $('score-breakdown').replaceChildren();
  const parts = [
    [text[state.language].verdictPoints, result.verdictPoints, 40],
    [text[state.language].evidencePoints, result.evidencePoints, 30],
    [text[state.language].actionPoints, result.actionPoints, 30],
  ];
  for (const [label, value, max] of parts) {
    const element = document.createElement('div');
    element.className = 'score-part';
    const strong = document.createElement('strong');
    strong.textContent = `${value}/${max}`;
    const span = document.createElement('span');
    span.textContent = label;
    element.append(strong, span);
    $('score-breakdown').appendChild(element);
  }
  $('evidence-review').replaceChildren();
  for (const item of scenario.evidence) {
    const caught = state.evidence.has(item.id);
    const review = document.createElement('div');
    review.className = `review-item${caught ? '' : ' missed'}`;
    const strong = document.createElement('strong');
    strong.textContent = `${caught ? text[state.language].correctClue : text[state.language].missedClue}: ${localize(item)}`;
    const explanation = document.createElement('p');
    explanation.textContent = scenario.body[state.language].find((segment) => segment.evidence === item.id)?.text || '';
    review.append(strong, explanation);
    $('evidence-review').appendChild(review);
  }
  $('scenario-rule').textContent = localize(scenario.rule);
  $('next-button').querySelector('span').textContent = state.round === state.run.length - 1 ? text[state.language].finalCase : text[state.language].nextCase;
}

function nextRound() {
  if (state.round < state.run.length - 1) {
    state.round += 1;
    renderRound();
    showScreen('game');
  } else {
    showResults();
  }
}

function showResults() {
  const score = finalScore(state.answers.map((answer) => answer.result.total));
  const rank = rankForScore(score);
  const band = shareBand(score);
  showScreen('result');
  $('final-score').textContent = score;
  $('result-title').textContent = localize(rank);
  $('result-message').textContent = text[state.language].resultMessages[band];
  $('correct-verdicts').textContent = `${state.answers.filter((answer) => answer.answer.verdict === (answer.scenario.scam ? 'stop' : 'safe')).length}/${state.run.length}`;
  $('correct-evidence').textContent = state.answers.reduce((sum, answer) => sum + answer.result.correctEvidence, 0);
  $('safe-actions').textContent = `${state.answers.filter((answer) => answer.result.actionPoints === 30).length}/${state.run.length}`;
  $('score-page-link').href = new URL(`share/${band}/`, document.baseURI).href;
}

async function shareResult() {
  const score = Number($('final-score').textContent);
  const rank = rankForScore(score);
  const url = new URL(`share/${shareBand(score)}/`, document.baseURI).href;
  const shareData = { title: text[state.language].shareTitle, text: text[state.language].shareText(score, localize(rank)), url };
  try {
    if (navigator.share) await navigator.share(shareData);
    else {
      await copyText(`${shareData.text} ${url}`);
      showToast(text[state.language].copied);
    }
  } catch (error) {
    if (error.name !== 'AbortError') {
      await copyText(`${shareData.text} ${url}`);
      showToast(text[state.language].copied);
    }
  }
}

function downloadCard() {
  const score = Number($('final-score').textContent);
  const rank = rankForScore(score);
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 630;
  const context = canvas.getContext('2d');
  const gradient = context.createLinearGradient(0, 0, 1200, 630);
  gradient.addColorStop(0, '#eef2ff');
  gradient.addColorStop(1, '#c7d2fe');
  context.fillStyle = gradient;
  context.fillRect(0, 0, 1200, 630);
  context.fillStyle = '#4f46e5';
  context.fillRect(0, 0, 1200, 28);
  context.fillStyle = '#1e1b4b';
  context.textAlign = 'center';
  context.font = '800 34px "Baloo 2", sans-serif';
  context.fillText('SCAM DRILL', 600, 95);
  context.fillStyle = '#475569';
  context.font = '600 22px "Baloo 2", sans-serif';
  context.fillText('VERIFICATION REPORT · POIDH BOUNTY #1586', 600, 138);
  context.fillStyle = '#4f46e5';
  context.font = '800 170px "Baloo 2", sans-serif';
  context.fillText(`${score}`, 600, 330);
  context.fillStyle = '#1e1b4b';
  context.font = '800 48px "Baloo 2", "Noto Sans Arabic", sans-serif';
  context.fillText(`${localize(rank)} · ${score}/100`, 600, 405);
  context.fillStyle = '#475569';
  context.font = '500 25px "Baloo 2", "Noto Sans Arabic", sans-serif';
  const habit = state.language === 'ar' ? 'قف. تحقق من مصدر مستقل. بعدين تصرف.' : 'Pause. Verify independently. Then act.';
  context.fillText(habit, 600, 465);
  context.fillStyle = '#1e1b4b';
  context.font = '700 24px "Baloo 2", sans-serif';
  context.fillText('Play free: https://abdallah038.github.io/scam-drill/', 600, 555);
  const link = document.createElement('a');
  link.download = `scam-drill-${score}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
  showToast(text[state.language].downloaded);
}

async function copyText(value) {
  if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(value);
  const area = document.createElement('textarea');
  area.value = value;
  document.body.appendChild(area);
  area.select();
  document.execCommand('copy');
  area.remove();
}

let toastTimer;
function showToast(message) {
  $('toast').textContent = message;
  $('toast').classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('toast').classList.remove('is-visible'), 2600);
}

$('start-button').addEventListener('click', startGame);
$('restart-button').addEventListener('click', startGame);
$('submit-answer').addEventListener('click', checkAnswer);
$('next-button').addEventListener('click', nextRound);
$('share-button').addEventListener('click', shareResult);
$('download-button').addEventListener('click', downloadCard);
for (const button of document.querySelectorAll('[data-verdict]')) {
  button.addEventListener('click', () => {
    if (state.currentResult) return;
    state.verdict = button.dataset.verdict;
    for (const option of document.querySelectorAll('[data-verdict]')) option.setAttribute('aria-pressed', String(option === button));
    updateSubmitState();
  });
}
$('language-toggle').addEventListener('click', () => {
  state.language = state.language === 'ar' ? 'en' : 'ar';
  localStorage.setItem('scam-drill-language', state.language);
  applyLanguage();
  if (!$('game-screen').hidden) renderRound(true);
  if (!$('result-screen').hidden) showResults();
});

applyLanguage();
