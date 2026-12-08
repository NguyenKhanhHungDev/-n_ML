(function () {
  "use strict";

  const TOPICS = [
    { id: 0, name: "Tất cả chủ đề" },
    { id: 1, name: "1. Tổng quan, Tiền xử lý & Đánh giá" },
    { id: 2, name: "2. Mạng Nơ-ron & Tối ưu hóa" },
    { id: 3, name: "3. Thuật toán k-NN" },
    { id: 4, name: "4. CNN / ResNet & Dữ liệu ảnh" },
    { id: 5, name: "5. SVM & Hồi quy Logistic" },
    { id: 6, name: "6. Cây quyết định & Random Forest" },
    { id: 7, name: "7. NLP, LLM & Mô hình sinh" },
    { id: 8, name: "8. Phân cụm K-means & Silhouette" },
    { id: 9, name: "9. PyTorch & Triển khai (Deploy)" },
    { id: 10, name: "10. Mở rộng Wiley (Ma trận, Python, Bayes, HMM)" },
  ];

  const TOPIC_SHORT = {
    1: "Tổng quan & Đánh giá",
    2: "Mạng Nơ-ron & Tối ưu",
    3: "Thuật toán k-NN",
    4: "CNN & Ảnh",
    5: "SVM & Logistic",
    6: "Cây quyết định",
    7: "NLP & GenAI",
    8: "K-means & Phân cụm",
    9: "PyTorch & Deploy",
    10: "Mở rộng Wiley",
  };

  const STORAGE_KEY = "ml_study_hub_v2";
  const ALL = [...(window.EXAM_QUESTIONS || []), ...(window.WILEY_QUESTIONS || [])];

  let saved = loadSaved();
  const state = {
    source: "all", // all | exam | wiley | calc | review
    topicId: 0,
    search: "",
    order: null,
    index: 0,
  };

  function loadSaved() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("ml_study_hub_v1");
      if (!raw) return { answers: {}, flagged: {}, theme: "paper" };
      const p = JSON.parse(raw);
      return {
        answers: p.answers || {},
        flagged: p.flagged || {},
        theme: p.theme || "paper",
      };
    } catch {
      return { answers: {}, flagged: {}, theme: "paper" };
    }
  }

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch {
      // ignore
    }
  }

  function norm(s) {
    return (s || "")
      .replace(/<[^>]+>/g, " ")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d");
  }

  function needsReview(q) {
    const pick = saved.answers[q.id];
    return Boolean((pick && pick !== q.answer) || saved.flagged[q.id]);
  }

  function getList() {
    let list = state.order
      ? state.order.map((id) => ALL.find((q) => q.id === id)).filter(Boolean)
      : ALL.slice();

    if (state.source === "exam") list = list.filter((q) => q.source === "exam");
    else if (state.source === "wiley") list = list.filter((q) => q.source === "wiley");
    else if (state.source === "calc") list = list.filter((q) => q.isCalc);
    else if (state.source === "review") list = list.filter(needsReview);

    if (state.topicId !== 0) list = list.filter((q) => q.topicId === state.topicId);

    if (state.search.trim()) {
      const kw = norm(state.search.trim());
      list = list.filter((q) =>
        norm([q.label, q.question, q.explain, q.memoryTip, ...(q.options || []).map((o) => o.text)].join(" ")).includes(kw)
      );
    }
    return list;
  }

  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    saved.theme = t;
    persist();
    document.querySelectorAll("[data-theme-set]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.themeSet === t);
    });
  }

  function openSheet(id) {
    closeSheets();
    document.getElementById("backdrop").hidden = false;
    document.getElementById(id).hidden = false;
  }

  function closeSheets() {
    document.getElementById("backdrop").hidden = true;
    document.getElementById("filterSheet").hidden = true;
    document.getElementById("cheatSheet").hidden = true;
  }

  function updateCounts() {
    let done = 0;
    let right = 0;
    let rev = 0;

    ALL.forEach((q) => {
      const p = saved.answers[q.id];
      if (p) {
        done++;
        if (p === q.answer) right++;
      }
      if (needsReview(q)) rev++;
    });

    document.getElementById("topScore").textContent = `Đúng ${right}/${done}`;
    document.getElementById("progressFill").style.width = `${ALL.length ? Math.round((done / ALL.length) * 100) : 0}%`;

    document.getElementById("cntAll").textContent = String(ALL.length);
    document.getElementById("cntExam").textContent = String(ALL.filter((q) => q.source === "exam").length);
    document.getElementById("cntWiley").textContent = String(ALL.filter((q) => q.source === "wiley").length);
    document.getElementById("cntCalc").textContent = String(ALL.filter((q) => q.isCalc).length);
    document.getElementById("cntReview").textContent = String(rev);

    const hasFilter = state.source !== "all" || state.topicId !== 0 || state.search.trim() !== "";
    document.getElementById("filterDot").hidden = !hasFilter;

    // Topic list in filter sheet
    const base = ALL.filter((q) => {
      if (state.source === "exam") return q.source === "exam";
      if (state.source === "wiley") return q.source === "wiley";
      if (state.source === "calc") return q.isCalc;
      if (state.source === "review") return needsReview(q);
      return true;
    });

    document.getElementById("topicList").innerHTML = TOPICS.map((t) => {
      const cnt = t.id === 0 ? base.length : base.filter((q) => q.topicId === t.id).length;
      return `
        <button type="button" class="topic-row${state.topicId === t.id ? " is-active" : ""}" data-topic="${t.id}">
          <span>${t.name}</span>
          <span class="topic-cnt">${cnt}</span>
        </button>
      `;
    }).join("");
  }

  function render() {
    updateCounts();

    const list = getList();
    const card = document.getElementById("questionCard");
    const empty = document.getElementById("emptyCard");
    const bottom = document.getElementById("bottomBar");
    const filterBar = document.getElementById("activeFilterBar");

    // Active filter summary strip
    const parts = [];
    if (state.source === "exam") parts.push("Đề thi");
    else if (state.source === "wiley") parts.push("Sách Wiley");
    else if (state.source === "calc") parts.push("Câu tính tay");
    else if (state.source === "review") parts.push("Câu cần ôn");
    if (state.topicId !== 0) parts.push(TOPIC_SHORT[state.topicId]);
    if (state.search.trim()) parts.push(`“${state.search.trim()}”`);

    if (parts.length) {
      filterBar.hidden = false;
      document.getElementById("activeFilterText").textContent = `Đang lọc: ${parts.join(" · ")} (${list.length} câu)`;
    } else {
      filterBar.hidden = true;
    }

    if (list.length === 0) {
      document.getElementById("topCounter").textContent = "0 / 0";
      card.hidden = true;
      bottom.hidden = true;
      empty.hidden = false;
      return;
    }

    card.hidden = false;
    bottom.hidden = false;
    empty.hidden = true;

    if (state.index >= list.length) state.index = 0;
    if (state.index < 0) state.index = list.length - 1;

    const q = list[state.index];
    const picked = saved.answers[q.id];
    const answered = Boolean(picked);
    const isRight = picked === q.answer;

    document.getElementById("topCounter").textContent = `${state.index + 1} / ${list.length}`;

    const srcTag = document.getElementById("qSourceTag");
    if (q.source === "exam") {
      srcTag.textContent = `Đề thi · ${q.label}`;
      srcTag.className = "src-tag";
    } else {
      srcTag.textContent = `Wiley · ${q.label.replace(/^Wiley\s*/i, "Câu ")}`;
      srcTag.className = "src-tag is-wiley";
    }

    document.getElementById("qTopicTag").textContent =
      (q.isCalc ? "Tính tay · " : "") + (TOPIC_SHORT[q.topicId] || "");

    document.getElementById("qText").innerHTML = q.question;

    const extraEl = document.getElementById("qExtra");
    if (q.extraHtml) {
      extraEl.innerHTML = q.extraHtml;
      extraEl.hidden = false;
    } else {
      extraEl.innerHTML = "";
      extraEl.hidden = true;
    }

    document.getElementById("qOptions").innerHTML = (q.options || [])
      .map((o) => {
        let cls = "opt";
        if (answered) {
          if (o.key === q.answer) cls += " is-right";
          else if (o.key === picked) cls += " is-wrong";
          else cls += " is-dim";
        }
        return `
          <button type="button" class="${cls}" data-opt="${o.key}">
            <span class="opt-key">${o.key}</span>
            <span>${o.text}</span>
          </button>
        `;
      })
      .join("");

    const fb = document.getElementById("qFeedback");
    if (answered) {
      const st = document.getElementById("fbStatus");
      st.className = `fb-status ${isRight ? "is-ok" : "is-bad"}`;
      st.textContent = isRight
        ? `✓ Chính xác! Đáp án ${q.answer}`
        : `✕ Chưa đúng — Đáp án đúng là ${q.answer}`;

      document.getElementById("fbExplain").innerHTML = q.explain;
      document.getElementById("fbMemory").innerHTML =
        `<span class="fb-memory-label">Chốt nhớ trong 3 giây</span>${q.memoryTip}`;

      const errEl = document.getElementById("fbErrata");
      if (q.bookAnswerNote) {
        errEl.innerHTML = `<b>Lưu ý sách Wiley:</b> ${q.bookAnswerNote}`;
        errEl.hidden = false;
      } else {
        errEl.hidden = true;
      }
      fb.hidden = false;
    } else {
      fb.hidden = true;
    }

    const flagBtn = document.getElementById("flagBtn");
    const flagged = Boolean(saved.flagged[q.id]);
    flagBtn.classList.toggle("is-flagged", flagged);
    flagBtn.textContent = flagged ? "★ Đã lưu" : "☆ Lưu ôn";

    document.getElementById("nextBtn").textContent =
      state.index === list.length - 1 ? "Về câu 1 ↻" : "Câu tiếp →";
  }

  function pickOption(optKey) {
    const list = getList();
    const q = list[state.index];
    if (!q) return;
    saved.answers[q.id] = optKey;
    persist();
    render();
    // Smooth scroll so feedback & memory tip are visible on small phone screens
    const fb = document.getElementById("qFeedback");
    if (fb && !fb.hidden) {
      setTimeout(() => fb.scrollIntoView({ behavior: "smooth", block: "nearest" }), 40);
    }
  }

  function go(delta) {
    const list = getList();
    if (!list.length) return;
    state.index = (state.index + delta + list.length) % list.length;
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetFilters() {
    state.source = "all";
    state.topicId = 0;
    state.search = "";
    state.index = 0;
    document.getElementById("searchInput").value = "";
    document.querySelectorAll("#sourceChips [data-source]").forEach((c) => {
      c.classList.toggle("is-active", c.dataset.source === "all");
    });
    render();
  }

  // Events
  document.getElementById("qOptions").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-opt]");
    if (btn) pickOption(btn.dataset.opt);
  });

  document.getElementById("prevBtn").addEventListener("click", () => go(-1));
  document.getElementById("nextBtn").addEventListener("click", () => go(1));

  document.getElementById("flagBtn").addEventListener("click", () => {
    const list = getList();
    const q = list[state.index];
    if (!q) return;
    if (saved.flagged[q.id]) delete saved.flagged[q.id];
    else saved.flagged[q.id] = true;
    persist();
    render();
  });

  document.getElementById("openFilterBtn").addEventListener("click", () => openSheet("filterSheet"));
  document.getElementById("openCheatBtn").addEventListener("click", () => openSheet("cheatSheet"));
  document.getElementById("backdrop").addEventListener("click", closeSheets);
  document.querySelectorAll("[data-close-sheet]").forEach((b) => b.addEventListener("click", closeSheets));

  document.getElementById("quickResetFilterBtn").addEventListener("click", resetFilters);
  document.getElementById("emptyResetBtn").addEventListener("click", resetFilters);

  document.getElementById("sourceChips").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-source]");
    if (!btn) return;
    state.source = btn.dataset.source;
    state.index = 0;
    document.querySelectorAll("#sourceChips [data-source]").forEach((c) => {
      c.classList.toggle("is-active", c.dataset.source === state.source);
    });
    render();
  });

  document.getElementById("topicList").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-topic]");
    if (!btn) return;
    state.topicId = Number(btn.dataset.topic);
    state.index = 0;
    render();
    closeSheets();
  });

  document.getElementById("searchInput").addEventListener("input", (e) => {
    state.search = e.target.value;
    state.index = 0;
    render();
  });

  document.querySelectorAll("[data-theme-set]").forEach((btn) => {
    btn.addEventListener("click", () => applyTheme(btn.dataset.themeSet));
  });

  document.getElementById("shuffleBtn").addEventListener("click", () => {
    const ids = ALL.map((q) => q.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    state.order = ids;
    state.index = 0;
    render();
    closeSheets();
  });

  document.getElementById("jumpUnansweredBtn").addEventListener("click", () => {
    const list = getList();
    const idx = list.findIndex((q) => !saved.answers[q.id]);
    if (idx !== -1) state.index = idx;
    render();
    closeSheets();
  });

  document.getElementById("resetBtn").addEventListener("click", () => {
    if (!window.confirm("Xóa toàn bộ đáp án đã làm để luyện lại từ đầu?")) return;
    saved = { answers: {}, flagged: {}, theme: saved.theme };
    state.order = null;
    state.index = 0;
    persist();
    render();
    closeSheets();
  });

  // Keyboard shortcuts on desktop + swipe on mobile
  document.addEventListener("keydown", (e) => {
    if (e.target && e.target.tagName === "INPUT") return;
    if (e.key === "Escape") closeSheets();
    else if (e.key === "ArrowRight") go(1);
    else if (e.key === "ArrowLeft") go(-1);
  });

  let touchStartX = 0;
  let touchStartY = 0;
  const stage = document.getElementById("studyStage");
  stage.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].clientX;
    touchStartY = e.changedTouches[0].clientY;
  }, { passive: true });

  stage.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.6) {
      if (dx < 0) go(1);
      else go(-1);
    }
  }, { passive: true });

  applyTheme(saved.theme || "paper");
  render();
})();
