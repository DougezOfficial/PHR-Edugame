/* =====================================================================
   Phishing Hunter v2.0 – JavaScript Game Engine
   - Async & Fallback Data Loading (60 scenarios)
   - Hacker terminal state handling & UI rendering
   - Matrix Rain Engine on Canvas Background
   - Dynamic viewports: MS Outlook UI vs Smartphone SMS UI
   ===================================================================== */

const GAME_CONFIG = {
  timeLimit: 20,
  basePoints: 100,
  speedBonusPerSec: 5,
  maxStreakMult: 2.0,
  streakIncrement: 0.2,
  storageKey: 'phishing_hunter_v2_best'
};

// EMBEDDED FALLBACK DATA (Pro případ přímého otevření souboru z disku bez serveru)
const FALLBACK_MESSAGES = [
  {"id":1,"type":"email","sender":"Finanční úřad ČR <infoportal@financniurad-vraceni.cz>","subject":"Schválená vratka daně z příjmu","text":"Vážený poplatníku,\n\nna základě ročního zúčtování daní Vám byla schválena vratka daně ve výši 4 850 Kč.\n\nPro vyplacení částky přímo na Vaši platební kartu vyplňte formulář do 48 hodin:\nhttps://financniurad-vraceni.cz/vratka\n\nS pozdravem,\nFinanční správa ČR","isPhishing":true,"explanation":"Podvod (phishing). Finanční úřad nikdy nevyplácí přeplatky daní na platební kartu a nepoužívá doménu financniurad-vraceni.cz."},
  {"id":2,"type":"email","sender":"Správce IT VDF <support@skolavdf-it.com>","subject":"DŮLEŽITÉ: Vypršení platnosti hesla k účtu Office 365","text":"Ahoj,\n\nplatnost tvého hesla ke školnímu účtu vyprší dnes ve 23:59. Pokud neprovedeš obnovu, tvůj účet bude zablokován.\n\nObnov své heslo kliknutím na tento odkaz:\nhttps://skolavdf-it.com/reset-password\n\nIT Správa","isPhishing":true,"explanation":"Podvod (phishing). Doména skolavdf-it.com je podvržená. Oficiální IT správa nikdy neposílá výzvy k resetu hesla z domény .com."},
  {"id":3,"type":"email","sender":"Účetní oddělení <faktury@stavebniny-vdf.cz>","subject":"Faktura č. 2026/0412 - Úhrada materiálu","text":"Dobrý den,\n\nv příloze Vám zasíláme fakturu za odebraný stavební materiál dle dohody. Prosíme o úhradu na náš bankovní účet do 14 dnů.\n\nPříloha: Faktura_2026_0412.pdf.exe\n\nS pozdravem,\nJana Nováková","isPhishing":true,"explanation":"Podvod (malware). Příloha obsahuje nebezpečnou dvojitou příponu .pdf.exe. Jde o program, který spustí škodlivý kód."},
  {"id":4,"type":"email","sender":"Česká spořitelna <servis@csas-bezpecnost.info>","subject":"Naléhavé: Aktualizace bezpečnostního klíče George","text":"Vážený kliente,\n\nz důvodu přechodu na nový bezpečnostní standard je nutné aktualizovat Vaše internetové bankovnictví George.\n\nAktualizovat nyní: https://csas-bezpecnost.info/george\n\nVaše Česká spořitelna","isPhishing":true,"explanation":"Podvod (phishing). Česká spořitelna používá výhradně doménu csas.cz. Odkaz vede na podvrženou doménu .info."},
  {"id":5,"type":"email","sender":"Netflix Support <account@netflix-update-billing.com>","subject":"Pozastavení předplatného: Chyba při platbě kartou","text":"Dobrý den,\n\nnepodařilo se nám obnovit Vaše měsíční předplatné Netflix. Pokud neaktualizujete své platební údaje, účet bude zrušen.\n\nAktualizovat kartu: https://netflix-update-billing.com/pay\n\nTým Netflix","isPhishing":true,"explanation":"Podvod (phishing). Netflix neposílá výzvy k platbě z neznámé domény netflix-update-billing.com."},
  {"id":16,"type":"email","sender":"Zásilkovna <info@zasilkovna.cz>","subject":"Potvrzení o doručení zásilky Z79104820","text":"Dobrý den,\n\nVaše zásilka byla doručena na výdejní místo Samoobsluhy Varnsdorf.\n\nFakturu a přehled naleznete ve své aplikaci Zásilkovna nebo na webu zasilkovna.cz.","isPhishing":false,"explanation":"Legitimní zpráva. Pochází z oficiální domény zasilkovna.cz a neobsahuje podezřelé výzvy k platbě."},
  {"id":17,"type":"email","sender":"Google Security <no-reply@accounts.google.com>","subject":"Bezpečnostní upozornění: Nové přihlášení z neznámého zařízení","text":"Dobrý den,\n\nzaznamenali jsme přihlášení k vašemu účtu Google ze zařízení Windows PC v lokalitě Liberec.\n\nPokud jste to nebyli vy, zkontrolujte aktivitu na adrese myaccount.google.com.","isPhishing":false,"explanation":"Legitimní zpráva. Pochází z oficiální adrasy accounts.google.com a radí k ruční kontrole účtu."},
  {"id":31,"type":"sms","sender":"+420 773 912 048","subject":null,"text":"Ceska posta: Vasi zasilku nelze dorucit z duvodu chybejiciho cisla domu. Doplatte poplatek 14 Kc a aktualizujte adresu: https://posta-doplatek.cc/cz","isPhishing":true,"explanation":"Podvod (smishing). Česká pošta neposílá SMS z běžných čísel s odkazem na doménu .cc."},
  {"id":32,"type":"sms","sender":"+420 608 441 209","subject":null,"text":"Ahoj mami, rozbil se mi telefon a mam nove cislo. Prosim posli mi hned 9 500 Kc na ucet 210938401/0800, musim zaplatit najem! Diky","isPhishing":true,"explanation":"Podvod (smishing - legenda 'syn/dcera v tísni'). Útočníci zneužívají emotivní tlak."},
  {"id":33,"type":"sms","sender":"+420 720 891 002","subject":null,"text":"Ministerstvo prace: Byla Vam schvalena mimoradna financni podpora 6 000 Kc. Pozadostave o vyplaceni na mpsv-davky.info","isPhishing":true,"explanation":"Podvod (smishing). Státní orgány využívají domény .gov.cz nebo .cz, ne neznámé .info weby."},
  {"id":46,"type":"sms","sender":"KB Banka","subject":null,"text":"Jednorazovy autorizacni kod pro platbu kartou 1 250 Kc u obchodnika Datart: 492019. Kod nikomu nesdelujte!","isPhishing":false,"explanation":"Legitimní SMS. Jednorázový bezpečnostní kód zaslaný bankou."},
  {"id":47,"type":"sms","sender":"DPD CZ","subject":null,"text":"Kuryr DPD Vam dnes bude dorucovat zasilku c. 89201921. Zmenu terminu nebo adresy muzete provest na my.dpd.cz.","isPhishing":false,"explanation":"Legitimní notifikace přepravce s odkazem na oficiální doménu dpd.cz."}
];

let allMessages = [];
let gameState = {
  mode: 'mix',
  activeDeck: [],
  currentIndex: 0,
  score: 0,
  streak: 0,
  timeLeft: 20.0,
  timerInterval: null,
  isLocked: false,
  answers: []
};

// DOM prvků
const screens = {
  menu: document.getElementById('screen-menu'),
  game: document.getElementById('screen-game'),
  result: document.getElementById('screen-result')
};

const hud = {
  progressText: document.getElementById('hud-progress-text'),
  score: document.getElementById('hud-score'),
  streak: document.getElementById('hud-streak'),
  timerSec: document.getElementById('timer-sec'),
  timerFill: document.getElementById('timer-fill')
};

const mockupViewport = document.getElementById('mockup-viewport');
const actionControls = document.getElementById('action-controls');
const feedbackCard = document.getElementById('feedback-card');

function showScreen(screenName) {
  Object.keys(screens).forEach(key => {
    if (screens[key]) {
      screens[key].classList.toggle('hidden', key !== screenName);
    }
  });
}

function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function getBestScore() {
  try {
    return JSON.parse(localStorage.getItem(GAME_CONFIG.storageKey));
  } catch (e) {
    return null;
  }
}

function saveBestScore(score, accuracy) {
  try {
    const current = getBestScore();
    if (!current || score > current.score) {
      localStorage.setItem(GAME_CONFIG.storageKey, JSON.stringify({ score, accuracy }));
    }
  } catch (e) {}
}

function updateBestScoreBadge() {
  const best = getBestScore();
  const badge = document.getElementById('best-score-badge');
  if (best && badge) {
    document.getElementById('best-score-val').textContent = best.score;
    document.getElementById('best-pct-val').textContent = best.accuracy;
    badge.classList.remove('hidden');
  }
}

// ===== MATRIX RAIN ENGINE =====
function initMatrixRain() {
  const canvas = document.getElementById('matrix-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const chars = 'אבגדהוזחטיכלמנסעפצקרשתךםןףץ';
  const fontSize = 14;
  let columns = Math.floor(canvas.width / fontSize);
  let drops = Array(columns).fill(1);

  window.addEventListener('resize', () => {
    columns = Math.floor(canvas.width / fontSize);
    drops = Array(columns).fill(1);
  });

  function draw() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#00ff66';
    ctx.font = `${fontSize}px monospace`;

    for (let i = 0; i < drops.length; i++) {
      const char = chars[Math.floor(Math.random() * chars.length)];
      const x = i * fontSize;
      const y = drops[i] * fontSize;

      ctx.fillText(char, x, y);

      if (y > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i]++;
    }
  }

  setInterval(draw, 33);
}

// ASYNC DATA LOAD WITH FALLBACK
async function loadMessagesData() {
  try {
    const response = await fetch('messages.json');
    if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);
    const data = await response.json();
    if (Array.isArray(data) && data.length > 0) {
      allMessages = data;
      console.log(`Načteno ${allMessages.length} zpráv ze souboru messages.json`);
      return;
    }
  } catch (err) {
    console.warn('Nelze načíst messages.json přes fetch (aktivována záložní databáze):', err);
  }
  allMessages = FALLBACK_MESSAGES;
}

// POMOCNÁ FUNKCE PRO SANITIZACI HTML
function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// DYNAMIC MOCKUP RENDERER
function renderMockup(scenario) {
  if (!mockupViewport || !scenario) return;
  mockupViewport.innerHTML = '';

  if (scenario.type === 'email') {
    let senderDisplay = scenario.sender || '';
    let senderAddr = scenario.sender || '';
    if (scenario.sender && scenario.sender.includes('<')) {
      const parts = scenario.sender.split('<');
      senderDisplay = parts[0].trim();
      senderAddr = parts[1].replace('>', '').trim();
    }

    const html = `
      <div class="outlook-window">
        <div class="outlook-header">
          <span>Pošta | Microsoft Outlook</span>
          <span>Složka: Doručená pošta</span>
        </div>
        <div class="outlook-workspace">
          <div class="outlook-sidebar">
            <div class="outlook-folder active">Doručená pošta</div>
            <div class="outlook-folder">Odeslané</div>
            <div class="outlook-folder">Koncepty</div>
            <div class="outlook-folder">Junk / Spam</div>
          </div>
          <div class="outlook-content">
            <div class="email-meta">
              <div class="email-subject">${escapeHtml(scenario.subject || 'Bez předmětu')}</div>
              <div class="email-sender-line">
                Od: <strong>${escapeHtml(senderDisplay)}</strong> 
                <span class="email-sender-addr">&lt;${escapeHtml(senderAddr)}&gt;</span>
              </div>
            </div>
            <div class="email-body">${escapeHtml(scenario.text)}</div>
          </div>
        </div>
      </div>
    `;
    mockupViewport.innerHTML = html;

  } else if (scenario.type === 'sms') {
    const html = `
      <div class="phone-frame">
        <div class="phone-top-bar">
          <span>SIM 1 - 5G</span>
          <span>100% BAT</span>
        </div>
        <div class="phone-contact">Odesílatel: ${escapeHtml(scenario.sender)}</div>
        <div class="phone-screen">
          <div class="sms-bubble">
            ${escapeHtml(scenario.text)}
            <span class="sms-timestamp">Dnes 10:22</span>
          </div>
        </div>
      </div>
    `;
    mockupViewport.innerHTML = html;
  }
}

// GAME LOGIC
function initGame() {
  if (!allMessages || allMessages.length === 0) {
    allMessages = FALLBACK_MESSAGES;
  }

  let pool = [];
  if (gameState.mode === 'email') {
    pool = allMessages.filter(m => m.type === 'email');
  } else if (gameState.mode === 'sms') {
    pool = allMessages.filter(m => m.type === 'sms');
  } else {
    pool = [...allMessages];
  }

  if (pool.length === 0) pool = [...FALLBACK_MESSAGES];

  const count = Math.min(20, pool.length);
  gameState.activeDeck = shuffleArray(pool).slice(0, count);

  gameState.currentIndex = 0;
  gameState.score = 0;
  gameState.streak = 0;
  gameState.answers = [];
  gameState.isLocked = false;

  showScreen('game');
  loadQuestion();
}

function resetToMenu() {
  if (gameState.timerInterval) {
    clearInterval(gameState.timerInterval);
    gameState.timerInterval = null;
  }
  gameState.currentIndex = 0;
  gameState.score = 0;
  gameState.streak = 0;
  gameState.answers = [];
  gameState.isLocked = false;
  showScreen('menu');
}

function loadQuestion() {
  gameState.isLocked = false;
  if (gameState.timerInterval) {
    clearInterval(gameState.timerInterval);
    gameState.timerInterval = null;
  }

  if (!gameState.activeDeck || gameState.currentIndex >= gameState.activeDeck.length) {
    showResults();
    return;
  }

  const scenario = gameState.activeDeck[gameState.currentIndex];

  hud.progressText.textContent = `[ZPRÁVA ${String(gameState.currentIndex + 1).padStart(2, '0')}/${String(gameState.activeDeck.length).padStart(2, '0')}]`;
  hud.score.textContent = String(gameState.score).padStart(4, '0');
  
  const mult = Math.min(GAME_CONFIG.maxStreakMult, 1 + gameState.streak * GAME_CONFIG.streakIncrement);
  hud.streak.textContent = `×${mult.toFixed(1)}`;

  feedbackCard.classList.add('hidden');
  actionControls.classList.remove('hidden');

  renderMockup(scenario);

  gameState.timeLeft = GAME_CONFIG.timeLimit;
  updateTimerUI();

  gameState.timerInterval = setInterval(() => {
    gameState.timeLeft -= 0.1;
    if (gameState.timeLeft <= 0) {
      gameState.timeLeft = 0;
      updateTimerUI();
      handleAnswer(null);
    } else {
      updateTimerUI();
    }
  }, 100);
}

function updateTimerUI() {
  hud.timerSec.textContent = `${gameState.timeLeft.toFixed(1)} s`;
  const pct = (gameState.timeLeft / GAME_CONFIG.timeLimit) * 100;
  hud.timerFill.style.width = `${pct}%`;
  hud.timerFill.classList.toggle('critical', gameState.timeLeft <= 5.0);
}

function handleAnswer(userChoice) {
  if (gameState.isLocked) return;
  gameState.isLocked = true;
  if (gameState.timerInterval) {
    clearInterval(gameState.timerInterval);
    gameState.timerInterval = null;
  }

  const scenario = gameState.activeDeck[gameState.currentIndex];
  const isCorrect = (userChoice === scenario.isPhishing);
  let pointsEarned = 0;

  if (isCorrect) {
    const mult = Math.min(GAME_CONFIG.maxStreakMult, 1 + gameState.streak * GAME_CONFIG.streakIncrement);
    const speedBonus = Math.floor(gameState.timeLeft) * GAME_CONFIG.speedBonusPerSec;
    pointsEarned = Math.round((GAME_CONFIG.basePoints + speedBonus) * mult);
    gameState.score += pointsEarned;
    gameState.streak++;
  } else {
    gameState.streak = 0;
  }

  gameState.answers.push({
    scenario,
    userChoice,
    isCorrect,
    pointsEarned
  });

  showFeedback(isCorrect, userChoice, scenario, pointsEarned);
}

function showFeedback(isCorrect, userChoice, scenario, pointsEarned) {
  actionControls.classList.add('hidden');
  feedbackCard.classList.remove('hidden', 'correct', 'wrong');

  const badgeElem = document.getElementById('feedback-badge');
  const titleElem = document.getElementById('feedback-title');
  const explanationElem = document.getElementById('feedback-explanation');
  const pointsElem = document.getElementById('feedback-points');

  if (isCorrect) {
    feedbackCard.classList.add('correct');
    badgeElem.textContent = '[SPRÁVNĚ]';
    titleElem.textContent = scenario.isPhishing ? 'SPRÁVNĚ: Detekován phishingový útok!' : 'SPRÁVNĚ: Identifikována bezpečná komunikace.';
    pointsElem.textContent = `+${pointsEarned} BODŮ // SÉRIE: ×${Math.min(GAME_CONFIG.maxStreakMult, 1 + gameState.streak * GAME_CONFIG.streakIncrement).toFixed(1)}`;
  } else {
    feedbackCard.classList.add('wrong');
    badgeElem.textContent = '[CHYBA]';
    if (userChoice === null) {
      titleElem.textContent = 'VYPRŠEL ČASOVÝ LIMIT!';
    } else if (scenario.isPhishing) {
      titleElem.textContent = 'POZOR: Naletěli jste na podvodnou zprávu!';
    } else {
      titleElem.textContent = 'PLANÝ POPLACH: Zpráva byla ve skutečnosti bezpečná.';
    }
    pointsElem.textContent = '+0 BODŮ // SÉRIE PŘERUŠENA';
  }

  explanationElem.textContent = scenario.explanation;
  document.getElementById('btn-next').focus();
}

function nextQuestion() {
  gameState.currentIndex++;
  if (gameState.currentIndex < gameState.activeDeck.length) {
    loadQuestion();
  } else {
    showResults();
  }
}

// RESULTS PROTOCOL
function showResults() {
  showScreen('result');

  const total = gameState.answers.length;
  const correctCount = gameState.answers.filter(a => a.isCorrect).length;
  const accuracyPct = total > 0 ? Math.round((correctCount / total) * 100) : 0;

  saveBestScore(gameState.score, accuracyPct);
  updateBestScoreBadge();

  document.getElementById('res-accuracy').textContent = `${accuracyPct}%`;
  document.getElementById('res-score-total').innerHTML = `Celkové skóre: <strong>${gameState.score} bodů</strong>`;

  const levelTitle = document.getElementById('res-level-title');
  const levelDesc = document.getElementById('res-level-desc');

  if (accuracyPct >= 90) {
    levelTitle.textContent = '[ÚROVEŇ 4] EXPERT BEZPEČNOSTI';
    levelDesc.textContent = 'Vynikající postřeh. Přesně detekujete podvržené domény, malware přílohy i psychologický nátlak.';
  } else if (accuracyPct >= 70) {
    levelTitle.textContent = '[ÚROVEŇ 3] POKROČILÝ UŽIVATEL';
    levelDesc.textContent = 'Dobrá odolnost proti běžným útokům. Věnujte pozornost detailům v adresách odesílatelů.';
  } else if (accuracyPct >= 50) {
    levelTitle.textContent = '[ÚROVEŇ 2] POUČENÝ ZAČÁTEČNÍK';
    levelDesc.textContent = 'Základní hrozby vnímáte, ale stále můžete naletět pod časovým tlakem nebo na falešné SMS.';
  } else {
    levelTitle.textContent = '[ÚROVEŇ 1] VYSOKÉ RIZIKO ZRANITELNOSTI';
    levelDesc.textContent = 'V reálném provozu vám hrozí únik údajů nebo finanční ztráta. Doporučujeme prostudovat analýzu níže.';
  }

  const missedPhish = gameState.answers.filter(a => a.scenario.isPhishing && !a.isCorrect).length;
  const falseAlarms = gameState.answers.filter(a => !a.scenario.isPhishing && !a.isCorrect).length;

  document.getElementById('stat-correct').textContent = `${correctCount} / ${total}`;
  document.getElementById('stat-wrong').textContent = `${total - correctCount}`;
  document.getElementById('stat-missed').textContent = `${missedPhish}`;
  document.getElementById('stat-false-alarm').textContent = `${falseAlarms}`;

  const emailAnswers = gameState.answers.filter(a => a.scenario.type === 'email');
  const smsAnswers = gameState.answers.filter(a => a.scenario.type === 'sms');

  const emailAcc = emailAnswers.length ? Math.round((emailAnswers.filter(a => a.isCorrect).length / emailAnswers.length) * 100) : 0;
  const smsAcc = smsAnswers.length ? Math.round((smsAnswers.filter(a => a.isCorrect).length / smsAnswers.length) * 100) : 0;

  document.getElementById('email-acc-text').textContent = `${emailAcc}% (${emailAnswers.filter(a => a.isCorrect).length}/${emailAnswers.length})`;
  document.getElementById('email-bar-fill').style.width = `${emailAcc}%`;

  document.getElementById('sms-acc-text').textContent = `${smsAcc}% (${smsAnswers.filter(a => a.isCorrect).length}/${smsAnswers.length})`;
  document.getElementById('sms-bar-fill').style.width = `${smsAcc}%`;

  const recoContainer = document.getElementById('recommendations-list');
  recoContainer.innerHTML = '';
  const recos = [];

  if (missedPhish > 0) {
    recos.push('[KONTROLA_DOMÉNY] Kontrolujte celou doménu odesílatele za znakem @. Podvržené domény se snaží napodobit originál.');
  }
  if (smsAcc < 70 && smsAnswers.length > 0) {
    recos.push('[SMISHING_VAROVÁNÍ] SMS zprávy s žádostí o úhradu poplatků nebo doplatků poštovného přes zadané odkazy jsou v 99 % případů podvod.');
  }
  if (falseAlarms > 2) {
    recos.push('[ANALÝZA_NOTIFIKACÍ] Legitimní systémové zprávy bez žádostí o hesla či platby kartou nejsou nebezpečné.');
  }
  if (recos.length === 0) {
    recos.push('[SYSTÉM_BEZ_CHYB] Výborná práce. Vaše schopnosti rozpoznávat phishing jsou na profesionální úrovni.');
  }

  recos.forEach(text => {
    const div = document.createElement('div');
    div.className = 'reco-item';
    div.textContent = text;
    recoContainer.appendChild(div);
  });
}

// INICIALIZACE PO NAČTENÍ DOM
document.addEventListener('DOMContentLoaded', () => {
  loadMessagesData();
  updateBestScoreBadge();

  // Spuštění Matrix Rain
  initMatrixRain();

  const modeCards = document.querySelectorAll('.mode-card');
  modeCards.forEach(card => {
    card.addEventListener('click', () => {
      modeCards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      gameState.mode = card.dataset.mode;
    });
  });

  document.getElementById('btn-start').addEventListener('click', initGame);
  document.getElementById('btn-restart').addEventListener('click', () => showScreen('menu'));
  
  const btnQuit = document.getElementById('btn-quit');
  if (btnQuit) {
    btnQuit.addEventListener('click', resetToMenu);
  }

  document.getElementById('btn-legit').addEventListener('click', () => handleAnswer(false));
  document.getElementById('btn-phish').addEventListener('click', () => handleAnswer(true));
  document.getElementById('btn-next').addEventListener('click', nextQuestion);
});
