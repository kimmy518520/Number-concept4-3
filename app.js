/**
 * 數位科技概論 (數概) 極速通關學習平台 - 主邏輯腳本
 * CompSci Master Application Logic
 */

// =============================================================================
// 1. STATE MANAGEMENT & STORAGE
// =============================================================================

const STORAGE_KEYS = {
  ANSWERS: 'csm_user_answers',
  MISTAKES: 'csm_mistake_ids',
  BOOKMARKS: 'csm_bookmarked_ids',
  FLASHCARDS: 'csm_fc_mastered',
  THEME: 'csm_theme_mode'
};

const State = {
  currentTab: 'dashboard',
  currentNotesChapter: 'ch3',
  currentLab: 1,

  // Flashcards state
  fcFilter: 'all',
  fcList: [],
  fcIndex: 0,
  fcFlipped: false,

  // Quiz state
  quizChapter: 'all',
  quizSource: 'all',
  quizType: 'all',
  activeQuestions: [],

  // Exam mode state
  examActive: false,
  examTimerInterval: null,
  examSecondsLeft: 1800, // 30 mins
  examQuestions: [],
  examAnswers: {},

  // User persistent data
  userAnswers: JSON.parse(localStorage.getItem(STORAGE_KEYS.ANSWERS) || '{}'),
  mistakeIds: new Set(JSON.parse(localStorage.getItem(STORAGE_KEYS.MISTAKES) || '[]')),
  bookmarkedIds: new Set(JSON.parse(localStorage.getItem(STORAGE_KEYS.BOOKMARKS) || '[]')),
  fcMastered: new Set(JSON.parse(localStorage.getItem(STORAGE_KEYS.FLASHCARDS) || '[]')),
  theme: localStorage.getItem(STORAGE_KEYS.THEME) || 'dark'
};

function saveState() {
  localStorage.setItem(STORAGE_KEYS.ANSWERS, JSON.stringify(State.userAnswers));
  localStorage.setItem(STORAGE_KEYS.MISTAKES, JSON.stringify(Array.from(State.mistakeIds)));
  localStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify(Array.from(State.bookmarkedIds)));
  localStorage.setItem(STORAGE_KEYS.FLASHCARDS, JSON.stringify(Array.from(State.fcMastered)));
}

// =============================================================================
// 2. THEME & APP INITIALIZATION
// =============================================================================

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const btn = document.getElementById('theme-toggle-btn');
  if (btn) btn.textContent = theme === 'dark' ? '🌙' : '☀️';
  localStorage.setItem(STORAGE_KEYS.THEME, theme);
  State.theme = theme;
}

function toggleTheme() {
  applyTheme(State.theme === 'dark' ? 'light' : 'dark');
}

window.addEventListener('DOMContentLoaded', () => {
  applyTheme(State.theme);
  updateDashboardStats();
  initNotes();
  initLab3MemoryScale();
  initLab6ZoomDemo();
  initFlashcards();
  renderQuizList();
  renderMistakesList();

  // Keyboard navigation
  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearchModal();
    }
    if (e.key === 'Escape') {
      closeSearchModal();
      closeVideoModal();
    }
    if (State.currentTab === 'flashcards') {
      if (e.code === 'Space') {
        e.preventDefault();
        flipFlashcard();
      } else if (e.key === 'ArrowRight') {
        nextFlashcard();
      } else if (e.key === 'ArrowLeft') {
        prevFlashcard();
      }
    }
  });
});

// =============================================================================
// 3. NAVIGATION & TAB SWITCHING
// =============================================================================

function switchTab(tabId) {
  State.currentTab = tabId;

  // Nav buttons
  document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
  const activeBtn = document.getElementById(`nav-${tabId}`);
  if (activeBtn) activeBtn.classList.add('active');

  // Tab views
  document.querySelectorAll('.tab-content').forEach(view => view.classList.remove('active'));
  const activeView = document.getElementById(`tab-${tabId}`);
  if (activeView) activeView.classList.add('active');

  // Trigger tab-specific refreshes
  if (tabId === 'dashboard') updateDashboardStats();
  if (tabId === 'mistakes') renderMistakesList();
  if (tabId === 'flashcards') updateFlashcardDisplay();

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goToChapterNotes(chKey) {
  switchTab('notes');
  switchNotesChapter(chKey);
}

function filterQuizChapter(chNum) {
  switchTab('quiz');
  const sel = document.getElementById('quiz-chapter-select');
  if (sel) {
    sel.value = String(chNum);
    applyQuizFilters();
  }
}

function openTopicMode(mode) {
  if (mode === 'comparison') {
    goToChapterNotes('ch3');
    setTimeout(() => {
      const el = document.getElementById('ch3-sec3');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 150);
  } else if (mode === 'advanced') {
    switchTab('quiz');
    document.getElementById('quiz-type-select').value = 'advanced';
    applyQuizFilters();
  } else if (mode === 'scenarios') {
    switchTab('quiz');
    document.getElementById('quiz-type-select').value = 'scenario';
    applyQuizFilters();
  }
}

function startQuickStudy() {
  goToChapterNotes('ch3');
}

// =============================================================================
// 4. DASHBOARD & PROGRESS STATS
// =============================================================================

function updateDashboardStats() {
  const totalQuestions = QUESTIONS_DATA.length; // 103
  const answeredKeys = Object.keys(State.userAnswers);
  const totalAnswered = answeredKeys.length;

  let correctCount = 0;
  answeredKeys.forEach(qid => {
    const q = QUESTIONS_DATA.find(item => item.id === qid);
    if (q && State.userAnswers[qid] === q.answer) {
      correctCount++;
    }
  });

  const accuracy = totalAnswered > 0 ? Math.round((correctCount / totalAnswered) * 100) : 0;
  const fcCount = State.fcMastered.size;
  const totalFc = FLASHCARDS_DATA.length; // 50

  // Combined weighted progress: 70% questions + 30% flashcards
  const qProgress = totalAnswered / totalQuestions;
  const fcProgress = fcCount / totalFc;
  const overall = Math.min(100, Math.round((qProgress * 70) + (fcProgress * 30)));

  // Update DOM elements
  const elProgress = document.getElementById('stat-progress-val');
  if (elProgress) elProgress.textContent = `${overall}%`;

  const elAnswered = document.getElementById('stat-answered-val');
  if (elAnswered) elAnswered.textContent = `${totalAnswered} / ${totalQuestions}`;

  const elAcc = document.getElementById('stat-accuracy-val');
  if (elAcc) elAcc.textContent = totalAnswered > 0 ? `${accuracy}%` : '--%';

  const elMistakes = document.getElementById('stat-mistakes-val');
  if (elMistakes) elMistakes.textContent = State.mistakeIds.size;

  const elBadge = document.getElementById('mistakes-count-badge');
  if (elBadge) elBadge.textContent = State.mistakeIds.size;
}

// =============================================================================
// 5. STUDY NOTES ENGINE
// =============================================================================

function initNotes() {
  renderNotesChapter(State.currentNotesChapter);
}

function switchNotesChapter(chKey) {
  State.currentNotesChapter = chKey;

  // Sidebar buttons
  document.querySelectorAll('.notes-nav-item').forEach(item => item.classList.remove('active'));
  const idx = ['ch3', 'ch4', 'ch5', 'ch6'].indexOf(chKey);
  const items = document.querySelectorAll('.notes-nav-item');
  if (items[idx]) items[idx].classList.add('active');

  renderNotesChapter(chKey);
}

function renderNotesChapter(chKey) {
  const container = document.getElementById('notes-content-area');
  const chData = NOTES_DATA[chKey];
  if (!container || !chData) return;

  let html = `
    <div class="chapter-header-box">
      <div class="chapter-super-title">數位科技概論 · 速讀精華筆記</div>
      <h1 class="chapter-main-title">${chData.title}</h1>
      <p class="chapter-lead-desc">${chData.desc}</p>
    </div>
  `;

  chData.sections.forEach(sec => {
    html += `
      <section id="${sec.id}">
        ${sec.content}
      </section>
    `;
  });

  container.innerHTML = html;
}

function practiceCurrentChapterQuiz() {
  const chMap = { 'ch3': 3, 'ch4': 4, 'ch5': 5, 'ch6': 6 };
  filterQuizChapter(chMap[State.currentNotesChapter] || 'all');
}

// =============================================================================
// 6. INTERACTIVE LABS
// =============================================================================

function switchLab(labNum) {
  State.currentLab = labNum;

  document.querySelectorAll('.lab-tab-btn').forEach((btn, idx) => {
    btn.classList.toggle('active', idx + 1 === labNum);
  });

  document.querySelectorAll('.lab-panel').forEach((panel, idx) => {
    panel.classList.toggle('active', idx + 1 === labNum);
  });
}

// Lab 1: Von Neumann 5 Units
function highlightUnit(unit) {
  resetUnitHighlights();
  const el = document.getElementById(`unit-${unit}`);
  if (el) el.classList.add('active');

  const monitor = document.getElementById('lab1-monitor');
  const infoMap = {
    'cu': '[控制單元 CU]：神經中樞！負責向記憶體擷取指令 (Fetch)、解碼指令 (Decode)，並發送控制訊號指揮各單元步調。',
    'alu': '[算術邏輯單元 ALU]：運算工廠！執行加減乘除與 AND、OR、NOT、比大小等運算。',
    'mu': '[記憶單元 MU]：資料庫！儲存輸入資料、執行中程式與運算結果 (包含 RAM、快取與暫存器)。',
    'iu': '[輸入單元 IU]：外部窗口！接收鍵盤、滑鼠、掃描器等外界訊號與命令。',
    'ou': '[輸出單元 OU]：成果呈現！將運算處理結果送至螢幕、印表機、喇叭等呈現給使用者。'
  };
  if (monitor) monitor.textContent = infoMap[unit] || '';
}

function resetUnitHighlights() {
  ['iu', 'cu', 'alu', 'ou', 'mu'].forEach(u => {
    const el = document.getElementById(`unit-${u}`);
    if (el) el.classList.remove('active');
  });
  const monitor = document.getElementById('lab1-monitor');
  if (monitor) monitor.textContent = '[系統就緒] 點擊下方情境按鈕，觀看單元間如何協同運作：';
}

function runSimScenario(scenario) {
  resetUnitHighlights();
  const monitor = document.getElementById('lab1-monitor');

  if (scenario === 'add') {
    monitor.innerHTML = '<strong>[步驟 1]</strong> 輸入單元 (IU) 輸入數字 3 與 5，寫入記憶單元 (MU)...';
    document.getElementById('unit-iu').classList.add('active');
    document.getElementById('unit-mu').classList.add('active');

    setTimeout(() => {
      monitor.innerHTML = '<strong>[步驟 2]</strong> 控制單元 (CU) 擷取加法指令，並命令 MU 將數字傳送至 ALU...';
      resetUnitHighlights();
      document.getElementById('unit-cu').classList.add('active');
      document.getElementById('unit-alu').classList.add('active');
    }, 1200);

    setTimeout(() => {
      monitor.innerHTML = '<strong>[步驟 3]</strong> 算術邏輯單元 (ALU) 運算 3 + 5 = 8，將結果存回 MU (累加器/記憶體)...';
      resetUnitHighlights();
      document.getElementById('unit-alu').classList.add('active');
      document.getElementById('unit-mu').classList.add('active');
    }, 2400);

    setTimeout(() => {
      monitor.innerHTML = '<strong>[步驟 4]</strong> CU 控制將運算成果 8 傳送至輸出單元 (OU 螢幕) 顯示！運算完成！🎉';
      resetUnitHighlights();
      document.getElementById('unit-cu').classList.add('active');
      document.getElementById('unit-ou').classList.add('active');
    }, 3600);
  } else if (scenario === 'print') {
    monitor.innerHTML = '<strong>[列印流程]</strong> 控制單元 (CU) 命令記憶體 (MU) 將檔案透過資料匯流排排存 (Spooling) 傳送至輸出單元 (OU 印表機)！';
    document.getElementById('unit-cu').classList.add('active');
    document.getElementById('unit-mu').classList.add('active');
    document.getElementById('unit-ou').classList.add('active');
  } else if (scenario === 'input') {
    monitor.innerHTML = '<strong>[輸入流程]</strong> 輸入單元 (IU 鍵盤) 接收敲擊訊號，經由匯流排傳入記憶單元 (MU) 的輸入緩衝區中！';
    document.getElementById('unit-iu').classList.add('active');
    document.getElementById('unit-mu').classList.add('active');
  }
}

// Lab 2: Machine Cycle
let cycleCurrentStep = 1;
let cycleAutoInterval = null;

const cycleStepsData = {
  1: {
    title: '步驟 1：擷取 (Fetch) —— 指令週期 I-Time',
    desc: '控制單元 (CU) 根據程式計數器 (PC) 的位址，從記憶體中將指令讀取到 CPU 內部的指令暫存器 (IR) 中，並自動更新 PC 指向下一個位址。'
  },
  2: {
    title: '步驟 2：解碼 (Decode) —— 指令週期 I-Time',
    desc: 'CU 內部的指令解碼器對 IR 中的指令進行分析，解讀出該指令要執行的操作碼 (Opcode) 與所需運算元 (Operands)。'
  },
  3: {
    title: '步驟 3：執行 (Execute) —— 執行週期 E-Time',
    desc: '算術邏輯單元 (ALU) 根據解碼指令的指示，進行具體的四則運算或邏輯判斷操作。'
  },
  4: {
    title: '步驟 4：儲存 (Store / Writeback) —— 執行週期 E-Time',
    desc: '將運算完成的結果暫存到累加器 (AC) 或寫回主記憶體對應位址中，完成一個機器週期的運作。'
  }
};

function updateCycleUI() {
  for (let i = 1; i <= 4; i++) {
    const el = document.getElementById(`cstep-${i}`);
    if (el) el.classList.toggle('active', i === cycleCurrentStep);
  }
  const titleEl = document.getElementById('cycle-step-title');
  const descEl = document.getElementById('cycle-step-desc');
  if (titleEl && descEl) {
    titleEl.textContent = cycleStepsData[cycleCurrentStep].title;
    descEl.textContent = cycleStepsData[cycleCurrentStep].desc;
  }
}

function nextCycleStep() {
  cycleCurrentStep = (cycleCurrentStep % 4) + 1;
  updateCycleUI();
}

function resetCycleStep() {
  cycleCurrentStep = 1;
  updateCycleUI();
  if (cycleAutoInterval) {
    clearInterval(cycleAutoInterval);
    cycleAutoInterval = null;
    document.getElementById('btn-cycle-auto').textContent = '自動輪播播放';
  }
}

function toggleAutoCycle() {
  const btn = document.getElementById('btn-cycle-auto');
  if (cycleAutoInterval) {
    clearInterval(cycleAutoInterval);
    cycleAutoInterval = null;
    btn.textContent = '自動輪播播放';
  } else {
    btn.textContent = '⏸️ 暫停輪播';
    cycleAutoInterval = setInterval(() => {
      nextCycleStep();
    }, 1800);
  }
}

// Lab 3: Memory Scale
const memoryHierarchyData = [
  { name: '暫存器 (Register)', fill: 100, speed: '0.5 ns', tech: 'Flip-Flop 正反器', cost: '極高 (CPU內部)', desc: '存取速度全電腦最快！容量最小（僅數百Bytes），與 CPU 時脈同步運作。' },
  { name: '快取記憶體 (L1/L2/L3 SRAM)', fill: 80, speed: '1 ~ 5 ns', tech: 'SRAM (靜態RAM)', cost: '昂貴', desc: '不需充電更新，介於 CPU 與主記憶體之間，大幅減少 CPU 等待主記憶體的時間。' },
  { name: '主記憶體 (RAM / DRAM)', fill: 60, speed: '30 ~ 60 ns', tech: 'DRAM (電容+電晶體)', cost: '中等便宜', desc: '揮發性記憶體，需要週期性充電 (Refresh)，存放目前正在執行的作業系統與程式碼。' },
  { name: '固態硬碟 (SSD NVMe/SATA)', fill: 40, speed: '50 ~ 100 μs', tech: 'NAND Flash 快閃晶片', cost: '普及', desc: '非揮發性輔助儲存，抗震、零噪音、高速。嚴禁進行磁碟重組！' },
  { name: '傳統機械硬碟 (HDD)', fill: 20, speed: '5 ~ 10 ms (尋道)', tech: '磁性碟片 + 讀寫頭', cost: '最便宜 (海量)', desc: '靠馬達旋轉磁碟與手臂尋道，有延遲與碰撞刮傷風險，需定期磁碟重組。' },
  { name: '光碟 (Blu-ray / DVD)', fill: 8, speed: '數百毫秒 (ms)', tech: '雷射光學讀取', cost: '極低', desc: '離線長期備份用途，存取速度最慢。' }
];

function initLab3MemoryScale() {
  const container = document.getElementById('mem-scale-list');
  if (!container) return;

  let html = '';
  memoryHierarchyData.forEach((item, idx) => {
    html += `
      <div class="mem-row" onclick="selectMemoryItem(${idx})">
        <span class="mem-name">${item.name}</span>
        <div class="mem-bar-track">
          <div class="mem-bar-fill" style="width: ${item.fill}%;"></div>
        </div>
        <span class="mem-speed-stat">${item.speed}</span>
      </div>
    `;
  });
  container.innerHTML = html;
}

function selectMemoryItem(idx) {
  const item = memoryHierarchyData[idx];
  const box = document.getElementById('mem-selected-info');
  if (box && item) {
    box.innerHTML = `
      <strong style="color: var(--accent-cyan); font-size: 1.05rem;">${item.name}</strong>
      <div style="margin-top: 6px; font-size: 0.9rem; line-height: 1.6;">
        • <strong>存取延遲：</strong>${item.speed}<br>
        • <strong>底層技術：</strong>${item.tech}（成本：${item.cost}）<br>
        • <strong>核心特性與考點：</strong>${item.desc}
      </div>
    `;
  }
}

// Lab 4: Process State Machine
function triggerProcessEvent(evt) {
  const nodes = ['new', 'ready', 'running', 'waiting', 'terminated'];
  const log = document.getElementById('process-log');

  nodes.forEach(n => {
    const el = document.getElementById(`pnode-${n}`);
    if (el) el.classList.remove('active');
  });

  if (evt === 'timeout') {
    document.getElementById('pnode-ready').classList.add('active');
    log.innerHTML = '<strong>[時間片到期 Timeout]</strong> 執行中的行程已耗盡分配的 CPU 時間，被強制暫停，回到【就緒 (Ready)】佇列排隊！';
  } else if (evt === 'io_wait') {
    document.getElementById('pnode-waiting').classList.add('active');
    log.innerHTML = '<strong>[請求 I/O]</strong> 行程需要等待使用者鍵盤輸入或印表機回應，主動釋放 CPU，轉入【等待 (Waiting)】阻塞狀態！';
  } else if (evt === 'io_done') {
    document.getElementById('pnode-ready').classList.add('active');
    log.innerHTML = '<strong>[I/O 完成]</strong> 印表機列印或資料讀取完畢，行程甦醒，回到【就緒 (Ready)】佇列等待 CPU 再次排程！';
  } else if (evt === 'dispatch') {
    document.getElementById('pnode-running').classList.add('active');
    log.innerHTML = '<strong>[CPU 排程指派 Dispatch]</strong> 作業系統挑選就緒佇列首位的行程，取得 CPU 控制權，進入【執行 (Running)】狀態！';
  } else if (evt === 'finish') {
    document.getElementById('pnode-terminated').classList.add('active');
    log.innerHTML = '<strong>[程式正常結束]</strong> 所有指令執行完畢，行程轉為【結束 (Terminated)】狀態，作業系統釋放記憶體資源！';
  } else if (evt === 'new') {
    document.getElementById('pnode-new').classList.add('active');
    log.innerHTML = '<strong>[建立新行程 New]</strong> 使用者點擊開啟應用程式，作業系統正在建立 PCB (行程控制表) 並分配記憶體！';
  }
}

// Lab 6: Bitmap vs Vector Zoom Demo
function initLab6ZoomDemo() {
  updateZoomDemo(1);
}

function updateZoomDemo(val) {
  const lbl = document.getElementById('zoom-val-label');
  if (lbl) lbl.textContent = `${Number(val).toFixed(1)}x`;

  // Draw bitmap with jagged pixels on canvas
  const canvas = document.getElementById('bitmap-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    const scale = Number(val);
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, 200, 200);

    // Render an 8x8 smiley icon enlarged
    const pixels = [
      "  XXXX  ",
      " X    X ",
      "X X  X X",
      "X      X",
      "X X  X X",
      "X  XX  X",
      " X    X ",
      "  XXXX  "
    ];

    const basePixelSize = 14 * scale;
    const startX = (200 - 8 * basePixelSize) / 2;
    const startY = (200 - 8 * basePixelSize) / 2;

    ctx.fillStyle = "#fb7185";
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        if (pixels[r][c] === 'X') {
          ctx.fillRect(startX + c * basePixelSize, startY + r * basePixelSize, basePixelSize, basePixelSize);
        }
      }
    }
  }

  // Scale vector SVG smoothly
  const svg = document.getElementById('vector-svg');
  if (svg) {
    svg.style.transform = `scale(${val})`;
    svg.style.transformOrigin = 'center center';
  }
}

// =============================================================================
// 7. SMART FLASHCARDS ENGINE
// =============================================================================

function initFlashcards() {
  filterFlashcards('all');
}

function filterFlashcards(filterType) {
  State.fcFilter = filterType;

  // Update pills active
  document.querySelectorAll('#fc-filter-pills .pill-btn').forEach(btn => {
    btn.classList.remove('active');
  });

  let cards = [];
  if (filterType === 'all') {
    cards = [...FLASHCARDS_DATA];
  } else if (typeof filterType === 'number') {
    cards = FLASHCARDS_DATA.filter(c => c.ch === filterType);
  } else if (filterType === 'mastered') {
    cards = FLASHCARDS_DATA.filter((c, idx) => State.fcMastered.has(idx));
  } else if (filterType === 'unmastered') {
    cards = FLASHCARDS_DATA.filter((c, idx) => !State.fcMastered.has(idx));
  }

  State.fcList = cards;
  State.fcIndex = 0;
  State.fcFlipped = false;
  updateFlashcardDisplay();
}

function updateFlashcardDisplay() {
  const cardEl = document.getElementById('active-flashcard');
  if (cardEl) {
    cardEl.classList.remove('is-flipped');
    State.fcFlipped = false;
  }

  const numEl = document.getElementById('fc-progress-num');
  if (State.fcList.length === 0) {
    if (numEl) numEl.textContent = '0 / 0';
    document.getElementById('fc-front-q').textContent = '此篩選類別下無卡片！請選擇「全部卡片」';
    document.getElementById('fc-back-a').textContent = '';
    return;
  }

  const cur = State.fcList[State.fcIndex];
  if (!cur) return;

  if (numEl) numEl.textContent = `${State.fcIndex + 1} / ${State.fcList.length}`;
  document.getElementById('fc-front-ch').textContent = `第 ${cur.ch} 章 · 必考卡片`;
  document.getElementById('fc-front-q').textContent = cur.q;
  document.getElementById('fc-front-tag').textContent = `#${cur.tag || '核心重點'}`;
  document.getElementById('fc-back-a').textContent = cur.a;
}

function flipFlashcard() {
  const cardEl = document.getElementById('active-flashcard');
  if (cardEl) {
    State.fcFlipped = !State.fcFlipped;
    cardEl.classList.toggle('is-flipped', State.fcFlipped);
  }
}

function nextFlashcard() {
  if (State.fcList.length === 0) return;
  State.fcIndex = (State.fcIndex + 1) % State.fcList.length;
  updateFlashcardDisplay();
}

function prevFlashcard() {
  if (State.fcList.length === 0) return;
  State.fcIndex = (State.fcIndex - 1 + State.fcList.length) % State.fcList.length;
  updateFlashcardDisplay();
}

function shuffleFlashcards() {
  for (let i = State.fcList.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [State.fcList[i], State.fcList[j]] = [State.fcList[j], State.fcList[i]];
  }
  State.fcIndex = 0;
  updateFlashcardDisplay();
}

function markFlashcardStatus(isMastered) {
  if (State.fcList.length === 0) return;
  const cur = State.fcList[State.fcIndex];
  // find index in main FLASHCARDS_DATA
  const mainIdx = FLASHCARDS_DATA.indexOf(cur);
  if (mainIdx !== -1) {
    if (isMastered) {
      State.fcMastered.add(mainIdx);
    } else {
      State.fcMastered.delete(mainIdx);
    }
    saveState();
    updateDashboardStats();
  }
  nextFlashcard();
}

// =============================================================================
// 8. QUIZ & EXAM ENGINE
// =============================================================================

function applyQuizFilters() {
  const chVal = document.getElementById('quiz-chapter-select').value;
  const srcVal = document.getElementById('quiz-source-select').value;
  const typeVal = document.getElementById('quiz-type-select').value;

  State.quizChapter = chVal;
  State.quizSource = srcVal;
  State.quizType = typeVal;

  renderQuizList();
}

function renderQuizList() {
  const container = document.getElementById('quiz-questions-list');
  if (!container) return;

  let filtered = [...QUESTIONS_DATA];

  // Chapter filter
  if (State.quizChapter !== 'all') {
    filtered = filtered.filter(q => q.chapter === parseInt(State.quizChapter));
  }

  // Source filter
  if (State.quizSource === 'quiz') {
    filtered = filtered.filter(q => q.source.includes('隨堂測驗卷'));
  } else if (State.quizSource === 'exercise') {
    filtered = filtered.filter(q => q.source.includes('習作本'));
  }

  // Type filter
  if (State.quizType === 'advanced') {
    filtered = filtered.filter(q => q.is_advanced);
  } else if (State.quizType === 'scenario') {
    filtered = filtered.filter(q => q.is_scenario);
  } else if (State.quizType === 'unanswered') {
    filtered = filtered.filter(q => !State.userAnswers[q.id]);
  }

  State.activeQuestions = filtered;

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 60px 20px; color: var(--text-secondary);">
        <div style="font-size: 40px; margin-bottom: 12px;">🔍</div>
        <h3>沒有符合篩選條件的題目</h3>
        <p style="margin-top: 6px; font-size: 0.9rem;">請調整章節、題型或來源篩選設定。</p>
      </div>
    `;
    return;
  }

  let html = '';
  filtered.forEach((q, idx) => {
    html += renderQuestionCard(q, idx + 1);
  });
  container.innerHTML = html;
}

function renderQuestionCard(q, displayIndex, isMistakeMode = false) {
  const chosen = State.userAnswers[q.id];
  const isAnswered = chosen !== undefined;
  const isCorrect = chosen === q.answer;
  const isBookmarked = State.bookmarkedIds.has(q.id);

  let cardClass = 'question-card';
  if (isAnswered) {
    cardClass += isCorrect ? ' answered-correct' : ' answered-wrong';
  }

  let optionsHtml = '';
  ['A', 'B', 'C', 'D'].forEach(optKey => {
    const optVal = q.options[optKey] || '';
    let optClass = 'option-item';

    if (isAnswered) {
      if (optKey === chosen) {
        optClass += isCorrect ? ' selected-correct' : ' selected-wrong';
      }
      if (!isCorrect && optKey === q.answer) {
        optClass += ' reveal-answer';
      }
    }

    optionsHtml += `
      <div class="${optClass}" onclick="handleOptionSelect('${q.id}', '${optKey}', ${isMistakeMode})">
        <div class="option-key">${optKey}</div>
        <div class="option-text">${optVal}</div>
      </div>
    `;
  });

  return `
    <div class="${cardClass}" id="card-${q.id}">
      <div class="question-card-header">
        <div class="question-badges">
          <span class="q-badge q-badge-chapter">第 ${q.chapter} 章</span>
          <span class="q-badge q-badge-source">${q.source}</span>
          ${q.is_advanced ? '<span class="q-badge q-badge-adv">⭐ 進階必考</span>' : ''}
          ${q.is_scenario ? '<span class="q-badge q-badge-scenario">💡 情境素養</span>' : ''}
          ${q.tag ? `<span class="q-badge" style="background: rgba(255,255,255,0.05); color: var(--text-muted);">#${q.tag}</span>` : ''}
        </div>
        <div class="question-actions-top">
          <button class="btn-bookmark ${isBookmarked ? 'active' : ''}" onclick="toggleBookmark('${q.id}')" title="收藏此題">
            ${isBookmarked ? '★' : '☆'}
          </button>
        </div>
      </div>

      <div class="question-stem">${displayIndex}. ${q.stem}</div>

      <div class="options-grid">
        ${optionsHtml}
      </div>

      <div class="explanation-box ${isAnswered ? 'active' : ''}" id="exp-${q.id}">
        <div class="explanation-header">
          <span>${isCorrect ? '✅ 答對了！' : '❌ 答錯了！正確答案是 (' + q.answer + ')'}</span>
        </div>
        <div>${q.explanation || '本題考查核心基本定義，請熟練掌握。'}</div>
      </div>
    </div>
  `;
}

function handleOptionSelect(qid, optKey, isMistakeMode = false) {
  const q = QUESTIONS_DATA.find(item => item.id === qid);
  if (!q) return;

  const isCorrect = optKey === q.answer;
  State.userAnswers[qid] = optKey;

  if (!isCorrect) {
    State.mistakeIds.add(qid);
  } else {
    // If answered correctly in mistake mode, give option to remove
    if (isMistakeMode && State.mistakeIds.has(qid)) {
      State.mistakeIds.delete(qid);
    }
  }

  saveState();
  updateDashboardStats();

  // Re-render this specific question card
  const card = document.getElementById(`card-${qid}`);
  if (card) {
    const parent = card.parentElement;
    const cards = Array.from(parent.children);
    const idx = cards.indexOf(card) + 1;
    card.outerHTML = renderQuestionCard(q, idx, isMistakeMode);
  }
}

function toggleBookmark(qid) {
  if (State.bookmarkedIds.has(qid)) {
    State.bookmarkedIds.delete(qid);
  } else {
    State.bookmarkedIds.add(qid);
  }
  saveState();
  renderQuizList();
  if (State.currentTab === 'mistakes') renderMistakesList();
}

function resetAllQuizAnswers() {
  if (confirm('確定要清除所有練習作答紀錄嗎？（錯題本將保留）')) {
    State.userAnswers = {};
    saveState();
    updateDashboardStats();
    renderQuizList();
  }
}

// =============================================================================
// 9. TIMED EXAM MODE
// =============================================================================

function startTimedExam(numQuestions = 25) {
  switchTab('quiz');

  // Shuffle and pick 25 questions
  const shuffled = [...QUESTIONS_DATA].sort(() => 0.5 - Math.random());
  State.examQuestions = shuffled.slice(0, numQuestions);
  State.examActive = true;
  State.examSecondsLeft = 1800; // 30 minutes
  State.examAnswers = {};

  // Show exam sticky bar
  document.getElementById('exam-timer-bar').style.display = 'flex';
  document.getElementById('quiz-filter-container').style.display = 'none';

  // Render exam list
  const container = document.getElementById('quiz-questions-list');
  let html = `
    <div style="background: rgba(99, 102, 241, 0.1); border: 1px solid var(--border-highlight); border-radius: var(--radius-md); padding: 18px; margin-bottom: 24px;">
      <h3 style="color: #a5b4fc; margin-bottom: 4px;">🎯 全真模擬段考開始</h3>
      <p style="font-size: 0.88rem; color: var(--text-secondary);">共 25 題單選題，限時 30 分鐘。每題 4 分，滿分 100 分。完成後點選右上角「立即交卷評分」！</p>
    </div>
  `;

  State.examQuestions.forEach((q, idx) => {
    html += renderExamQuestionCard(q, idx + 1);
  });
  container.innerHTML = html;

  // Start countdown timer
  if (State.examTimerInterval) clearInterval(State.examTimerInterval);
  State.examTimerInterval = setInterval(() => {
    State.examSecondsLeft--;
    updateExamTimer();
    if (State.examSecondsLeft <= 0) {
      clearInterval(State.examTimerInterval);
      alert('⏰ 測驗時間結束！系統為您自動交卷。');
      submitExam();
    }
  }, 1000);

  updateExamTimer();
}

function updateExamTimer() {
  const mins = Math.floor(State.examSecondsLeft / 60);
  const secs = State.examSecondsLeft % 60;
  const str = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  const el = document.getElementById('exam-countdown');
  if (el) el.textContent = str;

  const doneCount = Object.keys(State.examAnswers).length;
  const doneEl = document.getElementById('exam-done-count');
  if (doneEl) doneEl.textContent = doneCount;
}

function renderExamQuestionCard(q, displayIndex) {
  const chosen = State.examAnswers[q.id];

  let optionsHtml = '';
  ['A', 'B', 'C', 'D'].forEach(optKey => {
    const optVal = q.options[optKey] || '';
    const isSelected = chosen === optKey;

    optionsHtml += `
      <div class="option-item ${isSelected ? 'selected-correct' : ''}" onclick="selectExamOption('${q.id}', '${optKey}')">
        <div class="option-key">${optKey}</div>
        <div class="option-text">${optVal}</div>
      </div>
    `;
  });

  return `
    <div class="question-card" id="exam-card-${q.id}">
      <div class="question-card-header">
        <span class="q-badge q-badge-chapter">第 ${q.chapter} 章</span>
        <span style="font-size: 0.8rem; color: var(--text-muted);">題號 ${displayIndex} / 25</span>
      </div>
      <div class="question-stem">${displayIndex}. ${q.stem}</div>
      <div class="options-grid">
        ${optionsHtml}
      </div>
    </div>
  `;
}

function selectExamOption(qid, optKey) {
  State.examAnswers[qid] = optKey;
  updateExamTimer();

  const q = State.examQuestions.find(item => item.id === qid);
  const card = document.getElementById(`exam-card-${qid}`);
  if (card && q) {
    const parent = card.parentElement;
    const cards = Array.from(parent.children);
    const idx = cards.indexOf(card);
    card.outerHTML = renderExamQuestionCard(q, idx);
  }
}

function submitExam() {
  if (State.examTimerInterval) clearInterval(State.examTimerInterval);

  let score = 0;
  let correctCount = 0;

  State.examQuestions.forEach(q => {
    const userChoice = State.examAnswers[q.id];
    if (userChoice === q.answer) {
      score += 4;
      correctCount++;
    } else {
      State.mistakeIds.add(q.id);
    }
    // Also record into user general answers
    if (userChoice) {
      State.userAnswers[q.id] = userChoice;
    }
  });

  saveState();
  updateDashboardStats();

  exitExamMode();

  alert(`🎉 測驗完成！\n\n您的總分：${score} / 100 分\n答對題數：${correctCount} / 25 題\n\n答錯題目已自動為您匯入「📕 弱點錯題本」，請前往進行重點複習！`);
  switchTab('mistakes');
}

function exitExamMode() {
  State.examActive = false;
  if (State.examTimerInterval) clearInterval(State.examTimerInterval);
  document.getElementById('exam-timer-bar').style.display = 'none';
  document.getElementById('quiz-filter-container').style.display = 'flex';
  renderQuizList();
}

// =============================================================================
// 10. MISTAKE NOTEBOOK
// =============================================================================

function renderMistakesList() {
  const container = document.getElementById('mistakes-questions-list');
  if (!container) return;

  const mistakeQuestions = QUESTIONS_DATA.filter(q => State.mistakeIds.has(q.id));

  if (mistakeQuestions.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 60px 20px; color: var(--text-secondary);">
        <div style="font-size: 48px; margin-bottom: 12px;">🎉</div>
        <h3>太棒了！目前錯題本空空如也！</h3>
        <p style="margin-top: 6px; font-size: 0.9rem;">在題庫中多練習或參加 25 題全真模擬考，系統會自動收錄做錯的題目。</p>
      </div>
    `;
    return;
  }

  let html = `
    <div style="margin-bottom: 18px; padding: 12px 18px; background: rgba(244, 63, 94, 0.08); border: 1px solid rgba(244, 63, 94, 0.25); border-radius: var(--radius-md); font-size: 0.88rem; color: #fda4af;">
      💡 提示：點擊下方選項重新作答，答對後該題將自動從錯題本中消除！
    </div>
  `;

  mistakeQuestions.forEach((q, idx) => {
    html += renderQuestionCard(q, idx + 1, true);
  });

  container.innerHTML = html;
}

function clearMistakes() {
  if (confirm('確定要清空錯題本嗎？')) {
    State.mistakeIds.clear();
    saveState();
    updateDashboardStats();
    renderMistakesList();
  }
}

// =============================================================================
// 11. OMNI-SEARCH MODAL
// =============================================================================

function openSearchModal() {
  const modal = document.getElementById('search-modal');
  if (modal) {
    modal.classList.add('active');
    const input = document.getElementById('search-input');
    if (input) {
      input.value = '';
      input.focus();
      handleSearch('');
    }
  }
}

function closeSearchModal() {
  const modal = document.getElementById('search-modal');
  if (modal) modal.classList.remove('active');
}

function closeSearchModalOnBackdrop(e) {
  if (e.target.id === 'search-modal') {
    closeSearchModal();
  }
}

function handleSearch(query) {
  const list = document.getElementById('search-results-list');
  if (!list) return;

  const q = query.trim().toLowerCase();
  let matches = [];

  if (q.length === 0) {
    matches = GLOSSARY_DATA.slice(0, 10);
  } else {
    matches = GLOSSARY_DATA.filter(item => {
      return item.term.toLowerCase().includes(q) ||
             item.en.toLowerCase().includes(q) ||
             item.def.toLowerCase().includes(q);
    });
  }

  if (matches.length === 0) {
    list.innerHTML = `
      <div style="text-align: center; padding: 30px; color: var(--text-muted); font-size: 0.9rem;">
        找不到與「${query}」相符的術語或概念
      </div>
    `;
    return;
  }

  let html = '';
  matches.forEach(item => {
    html += `
      <li class="search-result-item" onclick="jumpToGlossaryChapter(${item.ch})">
        <div class="result-term">
          <span>${item.term}</span>
          <small style="color: var(--text-muted); font-weight: 500;">(${item.en})</small>
          <span class="q-badge q-badge-chapter" style="margin-left: auto;">第 ${item.ch} 章</span>
        </div>
        <div class="result-def">${item.def}</div>
      </li>
    `;
  });

  list.innerHTML = html;
}

function jumpToGlossaryChapter(chNum) {
  closeSearchModal();
  goToChapterNotes(`ch${chNum}`);
}

// =============================================================================
// 12. FULLSCREEN PROMO VIDEO MODAL
// =============================================================================

function openVideoModal() {
  const modal = document.getElementById('video-modal');
  const video = document.getElementById('promo-video');
  if (!modal || !video) return;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';

  // Enter native browser fullscreen directly on user click gesture
  const enterFullscreen =
    modal.requestFullscreen ||
    modal.webkitRequestFullscreen ||
    modal.msRequestFullscreen;

  if (enterFullscreen) {
    try {
      const result = enterFullscreen.call(modal);
      if (result && typeof result.catch === 'function') {
        result.catch(() => {});
      }
    } catch (_) {
      // Fallback: modal itself is already 100vw x 100vh fullscreen
    }
  } else if (typeof video.webkitEnterFullscreen === 'function') {
    try {
      video.webkitEnterFullscreen();
    } catch (_) {}
  }

  video.currentTime = 0;
  video.muted = false;
  const playPromise = video.play();
  if (playPromise && typeof playPromise.catch === 'function') {
    playPromise.catch(() => {
      // If browser blocks unmuted playback, keep controls visible for user
    });
  }
}

function closeVideoModal() {
  const modal = document.getElementById('video-modal');
  const video = document.getElementById('promo-video');
  if (!modal || !modal.classList.contains('active')) return;

  if (video) {
    video.pause();
    video.currentTime = 0;
  }

  const fsElement =
    document.fullscreenElement ||
    document.webkitFullscreenElement ||
    document.msFullscreenElement;

  if (fsElement) {
    const exitFullscreen =
      document.exitFullscreen ||
      document.webkitExitFullscreen ||
      document.msExitFullscreen;
    if (exitFullscreen) {
      try {
        const result = exitFullscreen.call(document);
        if (result && typeof result.catch === 'function') {
          result.catch(() => {});
        }
      } catch (_) {}
    }
  }

  modal.classList.remove('active');
  document.body.style.overflow = '';
}

function closeVideoModalOnBackdrop(e) {
  if (e.target.id === 'video-modal' || e.target.classList.contains('video-modal-stage')) {
    closeVideoModal();
  }
}

function toggleVideoFullscreen() {
  const modal = document.getElementById('video-modal');
  const video = document.getElementById('promo-video');
  if (!modal) return;

  const fsElement =
    document.fullscreenElement ||
    document.webkitFullscreenElement ||
    document.msFullscreenElement;

  if (fsElement) {
    const exitFullscreen =
      document.exitFullscreen ||
      document.webkitExitFullscreen ||
      document.msExitFullscreen;
    if (exitFullscreen) {
      try {
        const result = exitFullscreen.call(document);
        if (result && typeof result.catch === 'function') {
          result.catch(() => {});
        }
      } catch (_) {}
    }
    return;
  }

  const enterFullscreen =
    modal.requestFullscreen ||
    modal.webkitRequestFullscreen ||
    modal.msRequestFullscreen;

  if (enterFullscreen) {
    try {
      const result = enterFullscreen.call(modal);
      if (result && typeof result.catch === 'function') {
        result.catch(() => {});
      }
    } catch (_) {}
  } else if (video && typeof video.webkitEnterFullscreen === 'function') {
    try {
      video.webkitEnterFullscreen();
    } catch (_) {}
  }
}
