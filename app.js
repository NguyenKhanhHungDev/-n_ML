(function () {
  "use strict";

  const TOPICS = [
    { id: 0, name: "Tất cả 9 chủ đề" },
    { id: 1, name: "1. Tổng quan, Tiền xử lý & Đánh giá" },
    { id: 2, name: "2. Mạng Nơ-ron (ANN) & Tối ưu hóa" },
    { id: 3, name: "3. Thuật toán k-NN" },
    { id: 4, name: "4. CNN / ResNet & Dữ liệu ảnh" },
    { id: 5, name: "5. SVM & Hồi quy Logistic" },
    { id: 6, name: "6. Cây quyết định & Random Forest" },
    { id: 7, name: "7. NLP, LLM & Mô hình sinh" },
    { id: 8, name: "8. Phân cụm K-means & Silhouette" },
    { id: 9, name: "9. PyTorch & Triển khai (Deploy)" },
  ];

  const TOPIC_MAP = new Map(TOPICS.map((t) => [t.id, t.name]));
  const STORAGE_KEY = "ml_study_hub_v1";

  const ALL_QUESTIONS = [
    ...(window.EXAM_QUESTIONS || []),
    ...(window.WILEY_QUESTIONS || []),
  ];

  // Saved user state
  let saved = loadSaved();

  // UI view state
  const state = {
    mode: "study", // study | quiz | flashcard | cheatsheet
    source: "all", // all | exam | wiley | calc | review
    topicId: 0,
    search: "",
    revealAll: false,
    shuffledOrder: null,
    openExplainIds: new Set(),
    fcIndex: 0,
    fcFlipped: false,
  };

  function loadSaved() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return { answers: {}, flagged: {}, mastered: {}, theme: "paper" };
      }
      const parsed = JSON.parse(raw);
      return {
        answers: parsed.answers || {},
        flagged: parsed.flagged || {},
        mastered: parsed.mastered || {},
        theme: parsed.theme || "paper",
      };
    } catch {
      return { answers: {}, flagged: {}, mastered: {}, theme: "paper" };
    }
  }

  function persistSaved() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch {
      // Ignore storage quota errors
    }
  }

  function normalizeText(str) {
    return (str || "")
      .replace(/<[^>]+>/g, " ")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d");
  }

  function isNeedsReview(q) {
    const picked = saved.answers[q.id];
    const wrong = picked && picked !== q.answer;
    return Boolean(wrong || saved.flagged[q.id]);
  }

  function getFilteredQuestions() {
    let list = state.shuffledOrder
      ? state.shuffledOrder.map((id) => ALL_QUESTIONS.find((q) => q.id === id)).filter(Boolean)
      : ALL_QUESTIONS.slice();

    if (state.source === "exam") {
      list = list.filter((q) => q.source === "exam");
    } else if (state.source === "wiley") {
      list = list.filter((q) => q.source === "wiley");
    } else if (state.source === "calc") {
      list = list.filter((q) => q.isCalc);
    } else if (state.source === "review") {
      list = list.filter(isNeedsReview);
    }

    if (state.topicId !== 0) {
      list = list.filter((q) => q.topicId === state.topicId);
    }

    if (state.search.trim()) {
      const needle = normalizeText(state.search.trim());
      list = list.filter((q) => {
        const hay = normalizeText(
          [
            q.label,
            q.question,
            q.explain,
            q.memoryTip,
            TOPIC_MAP.get(q.topicId) || "",
            ...(q.options || []).map((o) => o.text),
          ].join(" ")
        );
        return hay.includes(needle);
      });
    }

    return list;
  }

  function applyTheme(themeName) {
    document.documentElement.setAttribute("data-theme", themeName);
    saved.theme = themeName;
    persistSaved();
    document.querySelectorAll("[data-theme-set]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.themeSet === themeName);
    });
  }

  function updateStatsAndCounts() {
    const total = ALL_QUESTIONS.length;
    let done = 0;
    let correct = 0;
    let needReview = 0;

    ALL_QUESTIONS.forEach((q) => {
      const picked = saved.answers[q.id];
      if (picked) {
        done++;
        if (picked === q.answer) correct++;
      } else if (saved.mastered[q.id]) {
        done++;
        correct++;
      }
      if (isNeedsReview(q)) needReview++;
    });

    document.getElementById("statDone").textContent = String(done);
    document.getElementById("statTotal").textContent = String(total);
    document.getElementById("statCorrect").textContent = String(correct);
    document.getElementById("statWrong").textContent = String(needReview);

    const pct = total ? Math.round((done / total) * 100) : 0;
    document.getElementById("progressFill").style.width = `${pct}%`;
    document.getElementById("progressBar").setAttribute("aria-valuenow", String(pct));

    document.getElementById("cntAll").textContent = String(total);
    document.getElementById("cntExam").textContent = String(
      ALL_QUESTIONS.filter((q) => q.source === "exam").length
    );
    document.getElementById("cntWiley").textContent = String(
      ALL_QUESTIONS.filter((q) => q.source === "wiley").length
    );
    document.getElementById("cntCalc").textContent = String(
      ALL_QUESTIONS.filter((q) => q.isCalc).length
    );
    document.getElementById("cntReview").textContent = String(needReview);

    renderTopicList();
  }

  function renderTopicList() {
    const container = document.getElementById("topicList");
    // Count matching current source filter
    const base = ALL_QUESTIONS.filter((q) => {
      if (state.source === "exam") return q.source === "exam";
      if (state.source === "wiley") return q.source === "wiley";
      if (state.source === "calc") return q.isCalc;
      if (state.source === "review") return isNeedsReview(q);
      return true;
    });

    container.innerHTML = TOPICS.map((t) => {
      const count = t.id === 0 ? base.length : base.filter((q) => q.topicId === t.id).length;
      const active = state.topicId === t.id ? " is-active" : "";
      return `
        <button type="button" class="topic-btn${active}" data-topic="${t.id}">
          <span>${t.name}</span>
          <span class="topic-btn-count">${count}</span>
        </button>
      `;
    }).join("");
  }

  function buildQuestionCard(q) {
    const picked = saved.answers[q.id];
    const isAnswered = Boolean(picked);
    const isCorrect = picked === q.answer;
    const isFlagged = Boolean(saved.flagged[q.id]);
    const showExplain =
      state.mode === "study"
        ? state.revealAll || isAnswered || state.openExplainIds.has(q.id)
        : isAnswered;

    const cardStateClass = isAnswered
      ? isCorrect
        ? " is-correct"
        : " is-wrong"
      : "";

    const sourceBadge =
      q.source === "exam"
        ? `<span class="badge badge-exam">Đề thi · ${q.label}</span>`
        : `<span class="badge badge-wiley">Sách Wiley · ${q.label.replace(/^Wiley\s*/i, "Câu ")}</span>`;

    const calcBadge = q.isCalc ? `<span class="badge badge-calc">Tính tay</span>` : "";
    const errataBadge = q.bookAnswerNote ? `<span class="badge badge-errata">Có đính chính sách</span>` : "";

    const longOptions = (q.options || []).some((o) => o.text.replace(/<[^>]+>/g, "").length > 58);

    const optionsHtml = (q.options || [])
      .map((opt) => {
        let cls = "opt-btn";
        if (isAnswered || (state.mode === "study" && state.revealAll)) {
          if (opt.key === q.answer) {
            cls += " is-correct-opt";
          } else if (picked === opt.key && opt.key !== q.answer) {
            cls += " is-wrong-opt";
          }
        }
        return `
          <button type="button" class="${cls}" data-qid="${q.id}" data-opt="${opt.key}">
            <span class="opt-key">${opt.key}</span>
            <span>${opt.text}</span>
          </button>
        `;
      })
      .join("");

    const correctOpt = (q.options || []).find((o) => o.key === q.answer);
    const explainHtml = showExplain
      ? `
        <div class="explain-box">
          <div class="explain-answer-row">
            <span class="answer-pill">Đáp án đúng: ${q.answer}</span>
            <span>${correctOpt ? correctOpt.text : ""}</span>
          </div>
          <div class="explain-body">${q.explain}</div>
          <div class="memory-tip-box"><strong>Mẹo nhớ nhanh:</strong> ${q.memoryTip}</div>
          ${q.bookAnswerNote ? `<div class="errata-box"><strong>Lưu ý sách Wiley:</strong> ${q.bookAnswerNote}</div>` : ""}
        </div>
      `
      : "";

    const toggleBtn =
      state.mode === "study" && !state.revealAll
        ? `<div class="q-footer-actions">
             <button type="button" class="explain-toggle" data-toggle-explain="${q.id}">
               ${showExplain ? "Ẩn giải thích ▲" : "Xem giải thích & mẹo nhớ ▼"}
             </button>
           </div>`
        : "";

    return `
      <article class="q-card${cardStateClass}" id="card-${q.id}">
        <div class="q-meta">
          <div class="q-badges">
            ${sourceBadge}
            <span class="badge badge-topic">${TOPIC_MAP.get(q.topicId) || ""}</span>
            ${calcBadge}
            ${errataBadge}
          </div>
          <button type="button" class="q-flag-btn${isFlagged ? " is-flagged" : ""}" data-flag="${q.id}">
            ${isFlagged ? "★ Đã đánh dấu ôn" : "☆ Đánh dấu ôn"}
          </button>
        </div>

        <div class="q-stem">${q.question}</div>
        ${q.extraHtml ? `<div class="q-extra">${q.extraHtml}</div>` : ""}
        <div class="options-grid${longOptions ? " is-stacked" : ""}">
          ${optionsHtml}
        </div>
        ${toggleBtn}
        ${explainHtml}
      </article>
    `;
  }

  function renderListView(questions) {
    const container = document.getElementById("questionContainer");
    const emptyState = document.getElementById("emptyState");
    const heading = document.getElementById("viewHeading");
    const hint = document.getElementById("viewHint");
    const countBadge = document.getElementById("resultCount");
    const quizBanner = document.getElementById("quizSummaryBanner");

    const sourceNames = {
      all: "Tất cả câu hỏi",
      exam: "49 câu Đề thi trọng tâm",
      wiley: "53 câu Trắc nghiệm sách Wiley",
      calc: "Các câu Tính tay & Công thức",
      review: "Các câu Làm sai / Đánh dấu cần ôn",
    };

    heading.textContent =
      state.topicId === 0
        ? sourceNames[state.source]
        : `${TOPIC_MAP.get(state.topicId)} (${sourceNames[state.source]})`;

    countBadge.textContent = `${questions.length} câu`;
    quizBanner.hidden = state.mode !== "quiz";
    hint.hidden = state.mode === "quiz";

    if (questions.length === 0) {
      container.innerHTML = "";
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;
    container.innerHTML = questions.map(buildQuestionCard).join("");
  }

  function renderFlashcardView(questions) {
    const card = document.getElementById("fcCard");
    const counter = document.getElementById("fcCounter");

    if (questions.length === 0) {
      counter.textContent = "0 / 0 thẻ";
      document.getElementById("fcMeta").innerHTML = "";
      document.getElementById("fcQuestion").textContent = "Không có câu hỏi nào khớp bộ lọc hiện tại.";
      document.getElementById("fcExtra").innerHTML = "";
      document.getElementById("fcOptions").innerHTML = "";
      document.getElementById("fcBack").hidden = true;
      document.getElementById("fcFlipPrompt").hidden = true;
      return;
    }

    if (state.fcIndex >= questions.length) state.fcIndex = 0;
    if (state.fcIndex < 0) state.fcIndex = questions.length - 1;

    const q = questions[state.fcIndex];
    counter.textContent = `Thẻ ${state.fcIndex + 1} / ${questions.length}`;

    const sourceBadge =
      q.source === "exam"
        ? `<span class="badge badge-exam">Đề thi · ${q.label}</span>`
        : `<span class="badge badge-wiley">Sách Wiley · ${q.label.replace(/^Wiley\s*/i, "Câu ")}</span>`;

    document.getElementById("fcMeta").innerHTML = `
      <div class="q-badges">
        ${sourceBadge}
        <span class="badge badge-topic">${TOPIC_MAP.get(q.topicId) || ""}</span>
        ${q.isCalc ? `<span class="badge badge-calc">Tính tay</span>` : ""}
      </div>
    `;

    document.getElementById("fcQuestion").innerHTML = q.question;
    document.getElementById("fcExtra").innerHTML = q.extraHtml || "";
    document.getElementById("fcOptions").innerHTML = (q.options || [])
      .map((o) => {
        const cls = state.fcFlipped && o.key === q.answer ? "fc-opt-item is-fc-correct" : "fc-opt-item";
        return `<div class="${cls}"><strong>${o.key}.</strong> ${o.text}</div>`;
      })
      .join("");

    const back = document.getElementById("fcBack");
    const prompt = document.getElementById("fcFlipPrompt");

    if (state.fcFlipped) {
      const correctOpt = (q.options || []).find((o) => o.key === q.answer);
      document.getElementById("fcAnswerLine").innerHTML = `Đáp án đúng: ${q.answer}. ${correctOpt ? correctOpt.text : ""}`;
      document.getElementById("fcExplain").innerHTML = q.explain;
      document.getElementById("fcTip").innerHTML = `<strong>Mẹo nhớ nhanh:</strong> ${q.memoryTip}`;
      const errataEl = document.getElementById("fcErrata");
      if (q.bookAnswerNote) {
        errataEl.className = "errata-box";
        errataEl.innerHTML = `<strong>Lưu ý sách Wiley:</strong> ${q.bookAnswerNote}`;
        errataEl.hidden = false;
      } else {
        errataEl.hidden = true;
      }
      back.hidden = false;
      prompt.hidden = true;
    } else {
      back.hidden = true;
      prompt.hidden = false;
    }

    card.dataset.currentId = q.id;
  }

  function render() {
    updateStatsAndCounts();

    const listView = document.getElementById("listView");
    const flashcardView = document.getElementById("flashcardView");
    const cheatsheetView = document.getElementById("cheatsheetView");
    const sidebar = document.getElementById("filterSidebar");
    const mainLayout = document.getElementById("mainContent");
    const studyUtilities = document.getElementById("studyUtilities");

    const isCheat = state.mode === "cheatsheet";
    sidebar.hidden = isCheat;
    mainLayout.classList.toggle("is-wide", isCheat);
    studyUtilities.hidden = isCheat || state.mode === "flashcard";
    document.querySelector(".toggle-chip").hidden = state.mode !== "study";

    listView.hidden = !(state.mode === "study" || state.mode === "quiz");
    flashcardView.hidden = state.mode !== "flashcard";
    cheatsheetView.hidden = !isCheat;

    const questions = getFilteredQuestions();
    if (state.mode === "study" || state.mode === "quiz") {
      renderListView(questions);
    } else if (state.mode === "flashcard") {
      renderFlashcardView(questions);
    }
  }

  // Event wiring
  document.querySelectorAll("[data-theme-set]").forEach((btn) => {
    btn.addEventListener("click", () => applyTheme(btn.dataset.themeSet));
  });

  document.querySelectorAll("[data-mode]").forEach((tab) => {
    tab.addEventListener("click", () => {
      state.mode = tab.dataset.mode;
      state.fcFlipped = false;
      document.querySelectorAll("[data-mode]").forEach((t) => {
        const active = t.dataset.mode === state.mode;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      render();
    });
  });

  document.getElementById("sourcePills").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-source]");
    if (!btn) return;
    state.source = btn.dataset.source;
    state.fcIndex = 0;
    state.fcFlipped = false;
    document.querySelectorAll("[data-source]").forEach((p) => {
      p.classList.toggle("is-active", p.dataset.source === state.source);
    });
    render();
  });

  document.getElementById("topicList").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-topic]");
    if (!btn) return;
    state.topicId = Number(btn.dataset.topic);
    state.fcIndex = 0;
    state.fcFlipped = false;
    render();
  });

  document.getElementById("searchInput").addEventListener("input", (e) => {
    state.search = e.target.value;
    state.fcIndex = 0;
    state.fcFlipped = false;
    render();
  });

  document.getElementById("revealAllToggle").addEventListener("change", (e) => {
    state.revealAll = e.target.checked;
    render();
  });

  document.getElementById("shuffleBtn").addEventListener("click", () => {
    const ids = ALL_QUESTIONS.map((q) => q.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    state.shuffledOrder = ids;
    state.fcIndex = 0;
    state.fcFlipped = false;
    render();
  });

  document.getElementById("questionContainer").addEventListener("click", (e) => {
    const optBtn = e.target.closest("[data-opt]");
    if (optBtn) {
      const qid = optBtn.dataset.qid;
      const opt = optBtn.dataset.opt;
      saved.answers[qid] = opt;
      const q = ALL_QUESTIONS.find((x) => x.id === qid);
      if (q && opt === q.answer) {
        saved.mastered[qid] = true;
      }
      persistSaved();
      render();
      return;
    }

    const flagBtn = e.target.closest("[data-flag]");
    if (flagBtn) {
      const qid = flagBtn.dataset.flag;
      if (saved.flagged[qid]) {
        delete saved.flagged[qid];
      } else {
        saved.flagged[qid] = true;
      }
      persistSaved();
      render();
      return;
    }

    const toggleBtn = e.target.closest("[data-toggle-explain]");
    if (toggleBtn) {
      const qid = toggleBtn.dataset.toggleExplain;
      if (state.openExplainIds.has(qid)) {
        state.openExplainIds.delete(qid);
      } else {
        state.openExplainIds.add(qid);
      }
      render();
    }
  });

  document.getElementById("clearFiltersBtn").addEventListener("click", () => {
    state.source = "all";
    state.topicId = 0;
    state.search = "";
    document.getElementById("searchInput").value = "";
    document.querySelectorAll("[data-source]").forEach((p) => {
      p.classList.toggle("is-active", p.dataset.source === "all");
    });
    render();
  });

  document.getElementById("resetViewAnswersBtn").addEventListener("click", () => {
    const list = getFilteredQuestions();
    list.forEach((q) => {
      delete saved.answers[q.id];
    });
    persistSaved();
    render();
  });

  document.getElementById("resetProgressBtn").addEventListener("click", () => {
    if (!window.confirm("Xóa toàn bộ đáp án đã chọn và các câu đã đánh dấu ôn?")) return;
    saved = { answers: {}, flagged: {}, mastered: {}, theme: saved.theme };
    state.openExplainIds.clear();
    state.shuffledOrder = null;
    persistSaved();
    render();
  });

  // Flashcard controls
  document.getElementById("fcCard").addEventListener("click", () => {
    state.fcFlipped = !state.fcFlipped;
    renderFlashcardView(getFilteredQuestions());
  });

  document.getElementById("fcPrevBtn").addEventListener("click", () => {
    state.fcIndex--;
    state.fcFlipped = false;
    renderFlashcardView(getFilteredQuestions());
  });

  document.getElementById("fcNextBtn").addEventListener("click", () => {
    state.fcIndex++;
    state.fcFlipped = false;
    renderFlashcardView(getFilteredQuestions());
  });

  document.getElementById("fcNeedReviewBtn").addEventListener("click", () => {
    const list = getFilteredQuestions();
    const q = list[state.fcIndex];
    if (!q) return;
    saved.flagged[q.id] = true;
    delete saved.mastered[q.id];
    persistSaved();
    state.fcIndex++;
    state.fcFlipped = false;
    render();
  });

  document.getElementById("fcMasteredBtn").addEventListener("click", () => {
    const list = getFilteredQuestions();
    const q = list[state.fcIndex];
    if (!q) return;
    saved.mastered[q.id] = true;
    delete saved.flagged[q.id];
    saved.answers[q.id] = q.answer;
    persistSaved();
    state.fcIndex++;
    state.fcFlipped = false;
    render();
  });

  document.addEventListener("keydown", (e) => {
    if (state.mode !== "flashcard") return;
    if (document.activeElement && document.activeElement.tagName === "INPUT") return;
    if (e.code === "Space") {
      e.preventDefault();
      state.fcFlipped = !state.fcFlipped;
      renderFlashcardView(getFilteredQuestions());
    } else if (e.code === "ArrowRight") {
      state.fcIndex++;
      state.fcFlipped = false;
      renderFlashcardView(getFilteredQuestions());
    } else if (e.code === "ArrowLeft") {
      state.fcIndex--;
      state.fcFlipped = false;
      renderFlashcardView(getFilteredQuestions());
    }
  });

  // Init
  applyTheme(saved.theme || "paper");
  render();
})();
