/**
 * ============================================================================
 * CERODUDAS · CONTROLADOR SPA (js/app.js)
 * ============================================================================
 * Coordina:
 *  - Selector dinámico de Curso (1.º ESO / 2.º ESO) y Asignatura (Inglés / Lengua).
 *  - Estado global persistido en localStorage + historial anti-repetición (Set).
 *  - Menús de temas, selector de mecánicas, Stage Unificado (16 juegos),
 *    Modo Infinito, Drag & Drop 6 parejas, Memory 3D 6 parejas y Resultados.
 *  - Modal «📖 Apuntes del Tema» con pestañas de tema, teoría, tablas de repaso
 *    y alertas de examen.
 */
(function () {
  "use strict";

  const Engine = window.AulaEngine;
  const STORAGE_KEY = "cerodudas_state_v1";
  const SEEN_STORAGE_KEY = "cerodudas_seen_v1";
  const LEGACY_STORAGE_KEY = "aula_quest_state_v1";
  const LEGACY_SEEN_STORAGE_KEY = "aula_quest_seen_v1";
  const VALID_COURSES = ["1-eso", "2-eso", "3-eso", "4-eso", "1-bach"];

  const appState = {
    activeCourse: "2-eso",     // "1-eso" | "2-eso" | "3-eso" | "4-eso" | "1-bach"
    activeSubject: "ingles",   // "ingles" | "lengua" | "matematicas"
    totalPoints: 0,
    streak: 0,
    bestStreak: 0,
    completedTopicsByKey: {},  // { "2-eso-ingles": ["present-simple-continuous", ...] }
    completedExamItems: {},    // { "3eso-mat-b1-0": true, ... }
    vocabRoundsWon: 0,
    soundEnabled: true,
    seenHashes: new Set(),

    selectedGrammarMech: "mix",
    selectedVocabMech: "memory-cards",
    lastOpenedTopicId: null,
    examActiveBlock: "all",
    examSearchQuery: "",
    examOnlyPending: false,
    examShowAllSols: false,

    // Sesión activa en Stage
    sessionMode: "grammar",    // "grammar" | "vocab" | "infinite"
    sessionTopic: null,
    sessionVocabCatId: "all",
    sessionQuestionsPerRound: 5,
    sessionStepIndex: 0,
    sessionCorrectCount: 0,
    sessionTotalAnswered: 0,
    sessionRoundXp: 0,
    currentChallenge: null,
    lastResultContext: null
  };

  /* ==========================================================================
     PERSISTENCIA Y DATASET ACTIVO
     ========================================================================== */
  function getActiveKey() {
    return `${appState.activeCourse}-${appState.activeSubject}`;
  }

  function getActiveDataset() {
    const all = window.AULA_DATA || {};
    return all[getActiveKey()] || all["2-eso-ingles"] || Object.values(all)[0];
  }

  function getCompletedListForActive() {
    const key = getActiveKey();
    if (!Array.isArray(appState.completedTopicsByKey[key])) {
      appState.completedTopicsByKey[key] = [];
    }
    return appState.completedTopicsByKey[key];
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (VALID_COURSES.includes(parsed.activeCourse)) appState.activeCourse = parsed.activeCourse;
        if (parsed.activeSubject === "ingles" || parsed.activeSubject === "lengua" || parsed.activeSubject === "matematicas") {
          appState.activeSubject = parsed.activeSubject;
        }
        appState.totalPoints = Number(parsed.totalPoints) || 0;
        appState.streak = Number(parsed.streak) || 0;
        appState.bestStreak = Number(parsed.bestStreak) || 0;
        appState.completedTopicsByKey = (parsed.completedTopicsByKey && typeof parsed.completedTopicsByKey === "object")
          ? parsed.completedTopicsByKey
          : {};
        appState.completedExamItems = (parsed.completedExamItems && typeof parsed.completedExamItems === "object")
          ? parsed.completedExamItems
          : {};
        appState.vocabRoundsWon = Number(parsed.vocabRoundsWon) || 0;
        if (typeof parsed.soundEnabled === "boolean") appState.soundEnabled = parsed.soundEnabled;
      }
      const seenRaw = localStorage.getItem(SEEN_STORAGE_KEY) || localStorage.getItem(LEGACY_SEEN_STORAGE_KEY);
      if (seenRaw) {
        const arr = JSON.parse(seenRaw);
        if (Array.isArray(arr)) appState.seenHashes = new Set(arr);
      }
    } catch (e) {
      /* En file:// con políticas estrictas continúa en memoria */
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        activeCourse: appState.activeCourse,
        activeSubject: appState.activeSubject,
        totalPoints: appState.totalPoints,
        streak: appState.streak,
        bestStreak: appState.bestStreak,
        completedTopicsByKey: appState.completedTopicsByKey,
        completedExamItems: appState.completedExamItems,
        vocabRoundsWon: appState.vocabRoundsWon,
        soundEnabled: appState.soundEnabled
      }));
      const seenArr = Array.from(appState.seenHashes).slice(-2500);
      localStorage.setItem(SEEN_STORAGE_KEY, JSON.stringify(seenArr));
    } catch (e) {
      /* Ignorar si localStorage no está disponible */
    }
  }

  function registerSeen(hash) {
    if (!hash) return;
    appState.seenHashes.add(hash);
    saveProgress();
  }

  /* ==========================================================================
     HUD, RANGO, TOAST Y NAVEGACIÓN ENTRE PANTALLAS
     ========================================================================== */
  function getRankName(pts) {
    if (pts >= 4500) return "Leyenda ESO 👑";
    if (pts >= 2800) return "Maestro/a 🏆";
    if (pts >= 1500) return "Experto/a ⚡";
    if (pts >= 600) return "Explorador/a 🧭";
    return "Novato/a 🌱";
  }

  function getSeenCountForActive() {
    const prefix = `${getActiveKey()}|`;
    let count = 0;
    appState.seenHashes.forEach((h) => {
      if (typeof h === "string" && h.startsWith(prefix)) count++;
    });
    return count;
  }

  function updateHUD() {
    const ds = getActiveDataset();
    const rank = getRankName(appState.totalPoints);
    const completed = getCompletedListForActive();
    const activeSeen = getSeenCountForActive();

    document.getElementById("hudBrandSubtitle").textContent = `${ds.meta.courseLabel} · ${ds.meta.subjectLabel} · 16 Mecánicas`;
    document.getElementById("hudPoints").textContent = String(appState.totalPoints);
    document.getElementById("hudStreak").textContent = String(appState.streak);
    document.getElementById("hudRank").textContent = rank;
    document.getElementById("btnSoundToggle").textContent = appState.soundEnabled ? "🔊" : "🔇";

    document.getElementById("homeHeroRank").textContent = `Rango: ${rank}`;
    document.getElementById("homeHeroSeen").textContent = `${activeSeen} retos únicos (${ds.meta.courseLabel} ${ds.meta.subjectLabel})`;
    document.getElementById("statTopicsDone").textContent = `${completed.length} / ${ds.grammarTopics.length}`;
    document.getElementById("statVocabWins").textContent = String(appState.vocabRoundsWon);
    document.getElementById("statBestStreak").textContent = `${appState.bestStreak} 🔥`;
    document.getElementById("statSeenCount").textContent = String(activeSeen);
  }

  function setTopProgress(visible, current, total) {
    const bar = document.getElementById("topProgressBar");
    const fill = document.getElementById("topProgressFill");
    const text = document.getElementById("topProgressText");
    if (!visible) {
      bar.style.display = "none";
      return;
    }
    bar.style.display = "flex";
    let pct = 0;
    if (total === Infinity) {
      pct = current === 0 ? 10 : (((current % 10) || 10) * 10);
    } else if (total > 0) {
      pct = Math.min(100, Math.round((current / total) * 100));
    }
    fill.style.width = pct + "%";
    text.textContent = total === Infinity ? `${current} ∞` : `${current} / ${total}`;
  }

  let toastTimer = null;
  function showXpToast(xp) {
    const toast = document.getElementById("xpToast");
    toast.textContent = `+${xp} XP`;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 1350);
  }

  let specialSprintTimer = null;
  function clearSpecialTimers() {
    if (specialSprintTimer) {
      clearInterval(specialSprintTimer);
      specialSprintTimer = null;
    }
  }

  function showScreen(screenId) {
    Engine.clearActiveTimers();
    clearSpecialTimers();
    try {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    } catch (e) { /* noop */ }

    document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
    const target = document.getElementById(screenId);
    if (target) target.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ==========================================================================
     SELECTORES DE CURSO Y ASIGNATURA (PORTADA DINÁMICA)
     ========================================================================== */
  function renderHomeForDataset() {
    const ds = getActiveDataset();
    const meta = ds.meta;
    const labels = meta.labels;

    // Estado activo de pastillas
    document.querySelectorAll("[data-course]").forEach((btn) => {
      btn.classList.toggle("active-course", btn.dataset.course === appState.activeCourse);
    });
    document.querySelectorAll("[data-subject]").forEach((btn) => {
      btn.classList.toggle("active-subject", btn.dataset.subject === appState.activeSubject);
    });

    // Hero temático según asignatura
    const heroCard = document.getElementById("homeHeroCard");
    heroCard.classList.toggle("subject-lengua", meta.subject === "lengua");
    heroCard.classList.toggle("subject-matematicas", meta.subject === "matematicas");
    document.getElementById("homeHeroBadge").textContent = meta.heroBadge;
    document.getElementById("homeHeroTitle").textContent = meta.heroTitle;
    document.getElementById("homeHeroDesc").textContent = meta.heroDesc;
    document.getElementById("homeMascotEmoji").textContent =
      meta.subject === "lengua" ? "🦉" : (meta.subject === "matematicas" ? "📐" : "🦊");

    // Tarjetas de modo principales
    document.getElementById("homeBlock1Title").textContent = labels.block1Name;
    document.getElementById("homeBlock1Sub").textContent = labels.block1Sub;
    document.getElementById("homeBlock1Tags").innerHTML = labels.block1Tags
      .map((t) => `<span class="tag">${Engine.escapeHtml(t)}</span>`).join("");

    document.getElementById("homeBlock2Title").textContent = labels.block2Name;
    document.getElementById("homeBlock2Sub").textContent = labels.block2Sub;
    document.getElementById("homeBlock2Tags").innerHTML = labels.block2Tags
      .map((t) => `<span class="tag">${Engine.escapeHtml(t)}</span>`).join("");

    // 3.ª Tarjeta destacada: Módulo Especial según asignatura (MEJORA 4)
    const specIcon = document.getElementById("homeSpecialIcon");
    const specBadge = document.getElementById("homeSpecialBadge");
    const specTitle = document.getElementById("homeSpecialTitle");
    const specSub = document.getElementById("homeSpecialSub");
    const specTags = document.getElementById("homeSpecialTags");
    const specBtn = document.getElementById("btnGoSpecial");

    if (meta.subject === "matematicas") {
      specIcon.textContent = "⚡";
      specBadge.textContent = `Mental Math · ${meta.courseLabel}`;
      specTitle.textContent = "⚡ Cálculo Rápido (Mental Math)";
      specSub.textContent = "Practica sumas, restas, multiplicaciones y divisiones exactas infinitas (normal o contrarreloj) con trucos de cálculo mental.";
      specTags.innerHTML = ["Sumas y Restas", "Multiplicaciones", "Divisiones Exactas", "Trucos Mentales 💡"]
        .map((t) => `<span class="tag">${Engine.escapeHtml(t)}</span>`).join("");
      specBtn.textContent = "⚡ Entrar a Cálculo Rápido →";
    } else if (meta.subject === "lengua") {
      specIcon.textContent = "🧩";
      specBadge.textContent = `Laboratorio NGLE · ${meta.courseLabel}`;
      specTitle.textContent = "🧩 Taller de Morfología y Sintaxis";
      specSub.textContent = `Entrena con dos pestañas dedicadas: Morfología (categorías, lexemas, verbos y formación) y Sintaxis NGLE (${meta.courseLabel}).`;
      specTags.innerHTML = ["🔬 Pestaña Morfología", "📐 Pestaña Sintaxis NGLE", "Lexemas y Tiempos", "Sujeto, CD, CI, CRV, CAg"]
        .map((t) => `<span class="tag">${Engine.escapeHtml(t)}</span>`).join("");
      specBtn.textContent = "🧩 Abrir Taller de Lengua →";
    } else {
      specIcon.textContent = "🔥";
      specBadge.textContent = `4 Columnas + Audio en-GB`;
      specTitle.textContent = "🔥 Entrenador de Verbos Irregulares";
      specSub.textContent = "Tabla interactiva con pronunciación británica (en-GB 🔊) y modo práctica ocultando 1, 2 o 3 columnas al azar.";
      specTags.innerHTML = ["Infinitive · Past · Participle", "Traducción ES", "Tabla + Audio en-GB 🔊", "Ocultar 1, 2 o 3 cols."]
        .map((t) => `<span class="tag">${Engine.escapeHtml(t)}</span>`).join("");
      specBtn.textContent = "🔥 Entrenar Verbos Irregulares →";
    }

    // Tarjeta de Modelo de Examen y Batería Oficial (3.º ESO, 4.º ESO y 1.º Bachillerato)
    const examCard = document.getElementById("homeExamBatteryCard");
    if (examCard) {
      const blocks = Array.isArray(ds.examBlocks) ? ds.examBlocks : [];
      if (blocks.length > 0) {
        const totalEx = blocks.reduce((acc, b) => acc + (b.items ? b.items.length : 0), 0);
        let doneEx = 0;
        blocks.forEach((b) => {
          (b.items || []).forEach((_, idx) => {
            if (appState.completedExamItems[`${b.id}-${idx}`]) doneEx++;
          });
        });
        examCard.style.display = "flex";
        document.getElementById("homeExamBatteryTitle").textContent =
          `Modelo de Examen y Batería Oficial (${totalEx} ejercicios)`;
        document.getElementById("homeExamBatteryBadge").textContent =
          `${doneEx}/${totalEx} hechos · LOMLOE Andalucía`;
        document.getElementById("homeExamBatterySub").textContent =
          `${blocks.length} bloques de 10 actividades de ${meta.subjectLabel} (${meta.courseLabel}) con autocorrección, soluciones paso a paso, XP y vista impresión.`;
        document.getElementById("homeExamBatteryTags").innerHTML = blocks
          .slice(0, 5)
          .map((b) => `<span class="tag">${Engine.escapeHtml(b.title.replace(/^Bloque \d+\.\s*|^Block \d+\.\s*/i, "").slice(0, 26))}</span>`)
          .join("");
        document.getElementById("btnGoExamBattery").textContent = `📝 Abrir Batería (${totalEx} ej.) →`;
      } else {
        examCard.style.display = "none";
      }
    }

    document.getElementById("homeInfiniteTitle").textContent = labels.infiniteName;
    document.getElementById("homeInfiniteSub").textContent = labels.infiniteSub;

    // Reiniciar tópico por defecto para los apuntes
    appState.lastOpenedTopicId = ds.grammarTopics[0] ? ds.grammarTopics[0].id : null;
    updateHUD();
  }

  function setCourse(course) {
    if (appState.activeCourse === course) return;
    appState.activeCourse = course;
    appState.sessionTopic = null;
    appState.currentChallenge = null;
    appState.sessionVocabCatId = "all";
    Engine.clearActiveTimers();
    setTopProgress(false);
    Engine.playTone("click", appState.soundEnabled);
    saveProgress();
    renderHomeForDataset();
  }

  function setSubject(subject) {
    if (appState.activeSubject === subject) return;
    appState.activeSubject = subject;
    appState.sessionTopic = null;
    appState.currentChallenge = null;
    appState.sessionVocabCatId = "all";
    Engine.clearActiveTimers();
    setTopProgress(false);
    Engine.playTone("click", appState.soundEnabled);
    saveProgress();
    renderHomeForDataset();
  }

  /* ==========================================================================
     MODALES: FEEDBACK DE ERROR Y «📖 APUNTES DEL TEMA»
     ========================================================================== */
  let activeModalCloseCallback = null;

  function openFeedbackModal(opts) {
    const overlay = document.getElementById("feedbackOverlay");
    const modal = document.getElementById("feedbackModal");
    modal.className = "feedback-modal " + (opts.type || "error");
    document.getElementById("fbIcon").textContent = opts.icon || "💡";
    document.getElementById("fbTitle").textContent = opts.title || "";
    document.getElementById("fbSubtitle").textContent = opts.subtitle || "";
    document.getElementById("fbBody").innerHTML = opts.bodyHtml || "";
    document.getElementById("fbCloseBtn").textContent = opts.buttonText || "Entendido";
    activeModalCloseCallback = opts.onClose || null;
    overlay.classList.add("open");
  }

  function closeFeedbackModal() {
    const overlay = document.getElementById("feedbackOverlay");
    overlay.classList.remove("open");
    if (typeof activeModalCloseCallback === "function") {
      const fn = activeModalCloseCallback;
      activeModalCloseCallback = null;
      fn();
    }
  }

  function buildTopicNotesHtml(dataset, topic) {
    const notes = topic.studyNotes || topic.notes || { summary: topic.shortDesc, tables: [], examAlerts: [] };

    const tabsHtml = `
      <div class="notes-topic-tabs" id="notesTopicTabs">
        ${dataset.grammarTopics.map((t) => `
          <button type="button" class="notes-tab-btn ${t.id === topic.id ? "active" : ""}" data-notes-topic="${Engine.escapeHtml(t.id)}">
            ${Engine.escapeHtml(t.icon)} ${Engine.escapeHtml(t.title)}
          </button>
        `).join("")}
      </div>
    `;

    const summaryHtml = `
      <div class="notes-summary-card">
        <div style="font-size:0.78rem; text-transform:uppercase; letter-spacing:0.05em; color:var(--blue-dark); font-weight:900; margin-bottom:4px;">
          📌 Resumen de teoría · ${Engine.escapeHtml(dataset.meta.courseLabel)} ${Engine.escapeHtml(dataset.meta.subjectLabel)}
        </div>
        ${dataset.meta.normativa ? `<div class="notes-normativa-tag">${Engine.escapeHtml(dataset.meta.normativa)}</div>` : ""}
        <div>${notes.summary}</div>
      </div>
    `;

    const sectionsHtml = (notes.sections || []).map((sec) => {
      const pHtml = (sec.paragraphs || []).map((p) => `<p class="notes-para">${Engine.escapeHtml(p)}</p>`).join("");
      const bHtml = (sec.bullets && sec.bullets.length)
        ? `<ul class="notes-bullet-list">${sec.bullets.map((b) => `<li>${Engine.escapeHtml(b)}</li>`).join("")}</ul>`
        : "";
      const tHtml = sec.table
        ? `<div class="notes-table-wrap">
            <table class="notes-table">
              <thead><tr>${sec.table.headers.map((h) => `<th>${Engine.escapeHtml(h)}</th>`).join("")}</tr></thead>
              <tbody>${sec.table.rows.map((row) => `<tr>${row.map((cell) => `<td>${Engine.escapeHtml(cell)}</td>`).join("")}</tr>`).join("")}</tbody>
            </table>
          </div>`
        : "";
      const cHtml = sec.callout ? `<div class="notes-callout">💡 ${Engine.escapeHtml(sec.callout)}</div>` : "";
      return `
        <div class="notes-section-block">
          <h4 class="notes-section-heading">${Engine.escapeHtml(sec.heading)}</h4>
          ${pHtml}${bHtml}${tHtml}${cHtml}
        </div>
      `;
    }).join("");

    const tablesHtml = (notes.tables || []).map((tbl) => `
      <div class="notes-table-wrap">
        <div class="notes-table-title">📋 ${Engine.escapeHtml(tbl.title)}</div>
        <table class="notes-table">
          <thead>
            <tr>${tbl.headers.map((h) => `<th>${Engine.escapeHtml(h)}</th>`).join("")}</tr>
          </thead>
          <tbody>
            ${tbl.rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`).join("")}
          </tbody>
        </table>
      </div>
    `).join("");

    const alertsHtml = (notes.examAlerts && notes.examAlerts.length)
      ? `
        <div class="exam-alerts-box">
          <div class="exam-alerts-title">⚠️ Alertas de Examen (¡No caigas en estas trampas!)</div>
          <ul class="exam-alerts-list">
            ${notes.examAlerts.map((a) => `<li>• ${Engine.escapeHtml(a)}</li>`).join("")}
          </ul>
        </div>
      `
      : "";

    return tabsHtml + summaryHtml + sectionsHtml + tablesHtml + alertsHtml;
  }

  function openTopicNotesModal(topicIdOpt, preserveCallback) {
    const ds = getActiveDataset();
    const targetId = topicIdOpt
      || (appState.currentChallenge && appState.currentChallenge.topicId)
      || (appState.sessionTopic && appState.sessionTopic.id)
      || appState.lastOpenedTopicId
      || (ds.grammarTopics[0] && ds.grammarTopics[0].id);

    const topic = ds.grammarTopics.find((t) => t.id === targetId) || ds.grammarTopics[0];
    if (!topic) return;
    appState.lastOpenedTopicId = topic.id;
    Engine.playTone("click", appState.soundEnabled);

    const savedCb = preserveCallback ? activeModalCloseCallback : null;

    openFeedbackModal({
      type: "info",
      icon: "📖",
      title: `Apuntes: ${topic.title}`,
      subtitle: `${ds.meta.courseLabel} · ${ds.meta.subjectLabel} · Teoría, tablas y alertas de examen`,
      bodyHtml: buildTopicNotesHtml(ds, topic),
      buttonText: savedCb ? "Cerrar apuntes y continuar →" : "Cerrar apuntes",
      onClose: savedCb
    });

    // Conectar pestañas de cambio de tema dentro del modal
    const tabsWrap = document.getElementById("notesTopicTabs");
    if (tabsWrap) {
      tabsWrap.querySelectorAll("[data-notes-topic]").forEach((btn) => {
        btn.addEventListener("click", () => {
          openTopicNotesModal(btn.dataset.notesTopic, Boolean(savedCb));
        });
      });
    }
  }

  function openFailureExplanation(opts) {
    const ds = getActiveDataset();
    const topicId = opts.topicId
      || (appState.currentChallenge && appState.currentChallenge.topicId)
      || (appState.sessionTopic && appState.sessionTopic.id)
      || (ds.grammarTopics[0] && ds.grammarTopics[0].id);
    const topicObj = ds.grammarTopics.find((t) => t.id === topicId) || ds.grammarTopics[0];
    const topicTitle = topicObj ? topicObj.title : ds.meta.subjectLabel;

    const userAnsText = opts.userAnswer != null && String(opts.userAnswer).trim() !== ""
      ? String(opts.userAnswer)
      : "Sin respuesta";
    const corrAnsText = opts.correctAnswer != null && String(opts.correctAnswer).trim() !== ""
      ? String(opts.correctAnswer)
      : "Ver explicación";
    const explHtml = Engine.escapeHtml(opts.explanation || "Revisa la regla del tema para afianzar este concepto.")
      .replace(/\n/g, "<br/>");

    const bodyHtml = `
      <div class="fb-compare-grid">
        <div class="fb-ans-box user-wrong">
          <span class="fb-ans-label">❌ Tu respuesta</span>
          <span class="fb-ans-value">${Engine.escapeHtml(userAnsText)}</span>
        </div>
        <div class="fb-ans-box correct-right">
          <span class="fb-ans-label">✅ Respuesta correcta</span>
          <span class="fb-ans-value">${Engine.escapeHtml(corrAnsText)}</span>
        </div>
      </div>
      <div class="fb-why-box">
        <strong style="display:block; margin-bottom:4px; color:var(--purple-dark);">💡 Por qué es así (Paso a paso):</strong>
        <div>${explHtml}</div>
      </div>
      <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px; margin-top:10px;">
        <button type="button" class="fb-notes-quick-btn" id="fbQuickNotesBtn">
          📖 Ver apuntes de este tema (${Engine.escapeHtml(topicTitle)})
        </button>
      </div>
    `;

    openFeedbackModal({
      type: "error",
      icon: "💡",
      title: opts.title || "¡Analicemos el fallo!",
      subtitle: "¡Sin resta de puntos! Compara tu respuesta y mira la explicación paso a paso.",
      bodyHtml,
      buttonText: opts.buttonText || (opts.advanceOnClose ? "Siguiente reto →" : "Seguir intentando →"),
      onClose: opts.onClose || null
    });

    const quickBtn = document.getElementById("fbQuickNotesBtn");
    if (quickBtn) {
      quickBtn.addEventListener("click", () => {
        openTopicNotesModal(topicId, true);
      });
    }
  }

  /* ==========================================================================
     MENÚ DE GRAMÁTICA / LENGUA (10 MECÁNICAS + TEMAS CON PLAY Y APUNTES)
     ========================================================================== */
  function openGrammarMenu() {
    const ds = getActiveDataset();
    const catalog = Engine.getActivityCatalog(ds);
    const completed = getCompletedListForActive();

    document.getElementById("grammarMenuTitle").textContent = ds.meta.labels.block1MenuTitle;
    document.getElementById("grammarMenuSub").textContent = ds.meta.labels.block1MenuSub;

    // 1. Selector de mecánicas (Mezcla + 10 juegos)
    const mechGrid = document.getElementById("grammarMechGrid");
    mechGrid.innerHTML = "";
    const mechOptions = [
      { id: "mix", label: "🎲 Mezcla Dinámica", icon: "✨", desc: "Alterna las 10 mecánicas" }
    ].concat(catalog.grammar);

    mechOptions.forEach((m) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mech-pill-btn" + (appState.selectedGrammarMech === m.id ? " selected" : "");
      btn.innerHTML = `<span style="font-size:1.3rem;">${Engine.escapeHtml(m.icon)}</span><div><strong>${Engine.escapeHtml(m.label)}</strong><span>${Engine.escapeHtml(m.desc)}</span></div>`;
      btn.addEventListener("click", () => {
        Engine.playTone("click", appState.soundEnabled);
        appState.selectedGrammarMech = m.id;
        mechGrid.querySelectorAll(".mech-pill-btn").forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");
      });
      mechGrid.appendChild(btn);
    });

    // 2. Tarjetas de temas (Play + 📖 Apuntes sin anidar botones)
    const grid = document.getElementById("grammarTopicsGrid");
    grid.innerHTML = "";

    ds.grammarTopics.forEach((topic, idx) => {
      const isDone = completed.includes(topic.id);
      const card = document.createElement("div");
      card.className = "topic-card";
      card.innerHTML = `
        <div>
          <div class="topic-top">
            <div class="topic-emoji">${Engine.escapeHtml(topic.icon)}</div>
            <span class="topic-badge ${isDone ? "done" : ""}">${isDone ? "✓ Superado" : "Tema " + (idx + 1)}</span>
          </div>
          <div class="topic-title" style="margin-top:10px;">${Engine.escapeHtml(topic.title)}</div>
          <div class="topic-sub">${Engine.escapeHtml(topic.shortDesc)}</div>
        </div>
        <div class="topic-footer">
          <button type="button" class="topic-notes-btn" data-open-notes="${Engine.escapeHtml(topic.id)}">📖 Apuntes</button>
          <button type="button" class="topic-play-btn" data-play-topic="${Engine.escapeHtml(topic.id)}">Practicar →</button>
        </div>
      `;
      card.querySelector("[data-open-notes]").addEventListener("click", () => openTopicNotesModal(topic.id));
      card.querySelector("[data-play-topic]").addEventListener("click", () => startGrammarSession(topic.id));
      grid.appendChild(card);
    });

    setTopProgress(false);
    showScreen("screen-grammar-menu");
  }

  /* ==========================================================================
     MENÚ DE VOCABULARIO / LÉXICO (6 MECÁNICAS + CATEGORÍAS)
     ========================================================================== */
  function openVocabMenu() {
    const ds = getActiveDataset();
    const catalog = Engine.getActivityCatalog(ds);

    document.getElementById("vocabMenuTitle").textContent = ds.meta.labels.block2MenuTitle;
    document.getElementById("vocabMenuSub").textContent = ds.meta.labels.block2MenuSub;

    // 1. Selector de las 6 mecánicas de vocabulario
    const mechGrid = document.getElementById("vocabMechGrid");
    mechGrid.innerHTML = "";
    catalog.vocab.forEach((m) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mech-pill-btn" + (appState.selectedVocabMech === m.id ? " selected" : "");
      btn.innerHTML = `<span style="font-size:1.3rem;">${Engine.escapeHtml(m.icon)}</span><div><strong>${Engine.escapeHtml(m.label)}</strong><span>${Engine.escapeHtml(m.desc)}</span></div>`;
      btn.addEventListener("click", () => {
        Engine.playTone("click", appState.soundEnabled);
        appState.selectedVocabMech = m.id;
        mechGrid.querySelectorAll(".mech-pill-btn").forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");
      });
      mechGrid.appendChild(btn);
    });

    // 2. Categorías (Todas + individuales)
    const grid = document.getElementById("vocabCategoryGrid");
    grid.innerHTML = "";
    const totalWords = Engine.getAllVocabItems(ds).length;

    const allCard = document.createElement("button");
    allCard.type = "button";
    allCard.className = "topic-card highlight-all";
    allCard.innerHTML = `
      <div>
        <div class="topic-top">
          <div class="topic-emoji">🎲</div>
          <span class="topic-badge pdf">${totalWords} términos</span>
        </div>
        <div class="topic-title" style="margin-top:10px;">Todas las categorías (Mezcla Total)</div>
        <div class="topic-sub">Combina todo el vocabulario de ${Engine.escapeHtml(ds.meta.courseLabel)} ${Engine.escapeHtml(ds.meta.subjectLabel)} sin repetir.</div>
      </div>
      <div class="topic-footer"><span>Jugar mezcla completa</span><span>→</span></div>
    `;
    allCard.addEventListener("click", () => launchVocabCategory("all"));
    grid.appendChild(allCard);

    ds.vocabularyCategories.forEach((cat) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "topic-card";
      card.innerHTML = `
        <div>
          <div class="topic-top">
            <div class="topic-emoji">${Engine.escapeHtml(cat.icon)}</div>
            <span class="topic-badge ${cat.fromPdf ? "pdf" : ""}">${cat.fromPdf ? "PDF · " : ""}${cat.items.length} ítems</span>
          </div>
          <div class="topic-title" style="margin-top:10px;">${Engine.escapeHtml(cat.title)}</div>
          <div class="topic-sub">${Engine.escapeHtml(cat.esTitle)} — ${Engine.escapeHtml(cat.desc)}</div>
        </div>
        <div class="topic-footer"><span>Empezar reto</span><span>→</span></div>
      `;
      card.addEventListener("click", () => launchVocabCategory(cat.id));
      grid.appendChild(card);
    });

    setTopProgress(false);
    showScreen("screen-vocab-menu");
  }

  /* ==========================================================================
     STAGE UNIFICADO (GRAMÁTICA, VOCABULARIO Y MODO INFINITO)
     ========================================================================== */
  function startGrammarSession(topicId) {
    const ds = getActiveDataset();
    const topic = ds.grammarTopics.find((t) => t.id === topicId) || ds.grammarTopics[0];
    appState.sessionMode = "grammar";
    appState.sessionTopic = topic;
    appState.lastOpenedTopicId = topic.id;
    appState.sessionQuestionsPerRound = 5;
    appState.sessionStepIndex = 0;
    appState.sessionCorrectCount = 0;
    appState.sessionTotalAnswered = 0;
    appState.sessionRoundXp = 0;

    showScreen("screen-activity-stage");
    loadNextStageChallenge();
  }

  function startInfiniteSession() {
    const ds = getActiveDataset();
    appState.sessionMode = "infinite";
    appState.sessionTopic = ds.grammarTopics[0] || null;
    appState.sessionVocabCatId = "all";
    appState.sessionQuestionsPerRound = Infinity;
    appState.sessionStepIndex = 0;
    appState.sessionCorrectCount = 0;
    appState.sessionTotalAnswered = 0;
    appState.sessionRoundXp = 0;

    showScreen("screen-activity-stage");
    loadNextStageChallenge();
  }

  function launchVocabCategory(catId) {
    Engine.playTone("click", appState.soundEnabled);
    appState.sessionVocabCatId = catId;
    if (appState.selectedVocabMech === "drag-drop") {
      startDedicatedDragDrop(catId);
      return;
    }
    if (appState.selectedVocabMech === "memory-cards") {
      startDedicatedMemory(catId);
      return;
    }
    appState.sessionMode = "vocab";
    appState.sessionTopic = null;
    appState.sessionQuestionsPerRound = 5;
    appState.sessionStepIndex = 0;
    appState.sessionCorrectCount = 0;
    appState.sessionTotalAnswered = 0;
    appState.sessionRoundXp = 0;
    showScreen("screen-activity-stage");
    loadNextStageChallenge();
  }

  function pickNextMechanicId() {
    if (appState.sessionMode === "infinite") {
      const all16 = Engine.GRAMMAR_IDS.concat(Engine.VOCAB_IDS);
      return Engine.pickRandom(all16);
    }
    if (appState.sessionMode === "vocab") {
      return appState.selectedVocabMech;
    }
    if (appState.selectedGrammarMech === "mix") {
      return Engine.pickRandom(Engine.GRAMMAR_IDS);
    }
    return appState.selectedGrammarMech;
  }

  function loadNextStageChallenge() {
    const ds = getActiveDataset();
    const banner = document.getElementById("stageSuccessBanner");
    banner.classList.remove("visible");

    const finishInfBtn = document.getElementById("btnStageFinishInfinite");
    finishInfBtn.style.display = appState.sessionMode === "infinite" ? "inline-flex" : "none";

    const mechId = pickNextMechanicId();
    const topicIdOpt = appState.sessionMode === "grammar" && appState.sessionTopic
      ? appState.sessionTopic.id
      : null;
    const ch = Engine.buildActivityChallenge(ds, mechId, topicIdOpt, appState.sessionVocabCatId, appState.seenHashes);
    appState.currentChallenge = ch;

    const mechMeta = Engine.getMechanicMeta(ds, mechId);
    let badgeText = "";
    if (appState.sessionMode === "infinite") {
      badgeText = `♾️ Infinito · ${ds.meta.courseLabel} ${ds.meta.subjectLabel}`;
    } else if (appState.sessionMode === "grammar" && appState.sessionTopic) {
      badgeText = `${appState.sessionTopic.icon} ${appState.sessionTopic.title}`;
    } else {
      const cat = ds.vocabularyCategories.find((c) => c.id === appState.sessionVocabCatId);
      badgeText = cat ? `${cat.icon} ${cat.title}` : "🎲 Mezcla de Vocabulario";
    }

    document.getElementById("stageTopicBadge").textContent = badgeText;
    document.getElementById("stageMechBadge").textContent = `${mechMeta.icon} ${mechMeta.label}`;
    document.getElementById("stageCounterBadge").textContent = appState.sessionMode === "infinite"
      ? `Reto #${appState.sessionStepIndex + 1}`
      : `Reto ${appState.sessionStepIndex + 1} / ${appState.sessionQuestionsPerRound}`;
    document.getElementById("stageAntiRepeatTag").textContent = `🧠 ${getSeenCountForActive()} únicos`;

    setTopProgress(true, appState.sessionStepIndex, appState.sessionQuestionsPerRound);

    const container = document.getElementById("stageDynamicContent");
    Engine.renderChallenge(container, ch, ds, {
      soundEnabled: () => appState.soundEnabled,
      onClickSound: () => Engine.playTone("click", appState.soundEnabled),
      onSuccess: (xp, title, detail) => {
        registerSeen(ch.hash);
        appState.totalPoints += xp;
        appState.sessionRoundXp += xp;
        appState.sessionCorrectCount++;
        appState.sessionTotalAnswered++;
        appState.streak++;
        if (appState.streak > appState.bestStreak) appState.bestStreak = appState.streak;
        saveProgress();
        updateHUD();
        Engine.playTone("correct", appState.soundEnabled);
        Engine.launchConfetti(18);
        showXpToast(xp);

        document.getElementById("stageSuccessTitle").textContent = title;
        document.getElementById("stageSuccessSub").textContent = detail;
        document.getElementById("btnStageNext").textContent =
          (appState.sessionMode !== "infinite" && appState.sessionStepIndex + 1 >= appState.sessionQuestionsPerRound)
            ? "Ver resultados 🏆"
            : "Siguiente reto →";
        banner.classList.add("visible");
      },
      onFailure: (failArg, explanationOpt, correctAnswerOpt, userAnswerOpt) => {
        const isObj = failArg && typeof failArg === "object";
        const title = isObj ? failArg.title : failArg;
        const explanation = isObj ? failArg.explanation : explanationOpt;
        const correctAnswer = isObj ? failArg.correctAnswer : correctAnswerOpt;
        const userAnswer = isObj ? failArg.userAnswer : userAnswerOpt;
        const advanceOnClose = isObj && typeof failArg.advanceOnClose === "boolean" ? failArg.advanceOnClose : true;

        if (advanceOnClose) {
          registerSeen(ch.hash);
          appState.sessionTotalAnswered++;
        }
        appState.streak = 0;
        saveProgress();
        updateHUD();
        Engine.playTone("wrong", appState.soundEnabled);

        openFailureExplanation({
          title,
          userAnswer,
          correctAnswer,
          explanation,
          topicId: ch.topicId,
          advanceOnClose,
          onClose: advanceOnClose ? () => advanceStageStep() : null
        });
      }
    });
  }

  function advanceStageStep() {
    appState.sessionStepIndex++;
    if (appState.sessionMode !== "infinite" && appState.sessionStepIndex >= appState.sessionQuestionsPerRound) {
      finishStageRound();
    } else {
      loadNextStageChallenge();
    }
  }

  function finishStageRound() {
    const ds = getActiveDataset();
    if (appState.sessionMode === "grammar" && appState.sessionTopic && appState.sessionCorrectCount >= 3) {
      const comp = getCompletedListForActive();
      if (!comp.includes(appState.sessionTopic.id)) comp.push(appState.sessionTopic.id);
    }
    if (appState.sessionMode === "vocab" && appState.sessionCorrectCount >= 3) {
      appState.vocabRoundsWon++;
    }
    saveProgress();
    updateHUD();
    Engine.playTone("win", appState.soundEnabled);
    Engine.launchConfetti(42);

    const total = Math.max(1, appState.sessionTotalAnswered);
    const acc = Math.round((appState.sessionCorrectCount / total) * 100);
    appState.lastResultContext = {
      mode: appState.sessionMode,
      topicId: appState.sessionTopic ? appState.sessionTopic.id : null,
      vocabCatId: appState.sessionVocabCatId
    };
    showResultsScreen({
      title: appState.sessionMode === "infinite" ? "¡Sesión Infinita completada!" : "¡Ronda completada!",
      subtitle: `${ds.meta.courseLabel} · ${ds.meta.subjectLabel} · ${appState.sessionCorrectCount} de ${total} aciertos.`,
      roundXp: appState.sessionRoundXp,
      accuracy: acc
    });
  }

  /* ==========================================================================
     MODOS DEDICADOS DE 6 PAREJAS: DRAG & DROP Y MEMORY 3D
     ========================================================================== */
  function pickSixVocabPairs(catId) {
    const ds = getActiveDataset();
    const all = Engine.getAllVocabItems(ds);
    const cat = ds.vocabularyCategories.find((c) => c.id === catId);
    const pool = cat ? cat.items : all;
    const picked = Engine.shuffleArray(pool).slice(0, Math.min(6, pool.length));
    return {
      title: cat ? `${cat.icon} ${cat.title}` : "🎲 Mezcla Completa",
      pairs: picked
    };
  }

  function startDedicatedDragDrop(catId) {
    const ds = getActiveDataset();
    const labels = ds.meta.labels;
    const { title, pairs } = pickSixVocabPairs(catId);
    let selectedItem = null;
    let matched = 0;
    let mistakes = 0;
    let roundXp = 0;

    const dndLabel = (labels.mechanics && labels.mechanics["drag-drop"] && labels.mechanics["drag-drop"].label) || "Drag & Drop";
    document.getElementById("dndCatTitle").textContent = `${title} · ${dndLabel.replace(/^\d+\.\s*/, "")}`;
    document.getElementById("dndPairsCount").textContent = `0 / ${pairs.length} parejas`;
    document.getElementById("dndLeftTitle").textContent = labels.pairLeftTitle;
    document.getElementById("dndRightTitle").textContent = labels.pairRightTitle;

    const leftList = document.getElementById("dndLeftList");
    const rightList = document.getElementById("dndRightList");
    leftList.innerHTML = "";
    rightList.innerHTML = "";

    const shuffledLeft = Engine.shuffleArray(pairs.map((p, i) => ({ idx: i, text: p.en, icon: p.icon })));
    const shuffledRight = Engine.shuffleArray(pairs.map((p, i) => ({ idx: i, text: p.es, icon: p.icon })));

    const checkPair = (itemObj, dropEl, targetIdx) => {
      if (!itemObj || dropEl.classList.contains("matched")) return;
      if (itemObj.idx === targetIdx) {
        itemObj.el.classList.remove("selected");
        itemObj.el.classList.add("matched");
        itemObj.el.draggable = false;
        dropEl.classList.add("matched");
        dropEl.querySelector(".drop-tag").textContent = "✓ " + itemObj.text;
        selectedItem = null;
        matched++;
        roundXp += 50;
        appState.totalPoints += 50;
        appState.streak++;
        if (appState.streak > appState.bestStreak) appState.bestStreak = appState.streak;
        registerSeen(`${ds.meta.key}|dnd6|${itemObj.text}`);
        updateHUD();
        Engine.playTone("correct", appState.soundEnabled);
        showXpToast(50);
        document.getElementById("dndPairsCount").textContent = `${matched} / ${pairs.length} parejas`;
        setTopProgress(true, matched, pairs.length);

        if (matched === pairs.length) {
          appState.vocabRoundsWon++;
          saveProgress();
          updateHUD();
          Engine.playTone("win", appState.soundEnabled);
          Engine.launchConfetti(42);
          appState.lastResultContext = { mode: "dnd6", vocabCatId: catId };
          setTimeout(() => {
            showResultsScreen({
              title: "¡Tablero Drag & Drop completado!",
              subtitle: `${title} · ${pairs.length} parejas emparejadas (${mistakes} fallos).`,
              roundXp,
              accuracy: Math.max(40, Math.round((pairs.length / (pairs.length + mistakes)) * 100))
            });
          }, 550);
        }
      } else {
        mistakes++;
        appState.streak = 0;
        updateHUD();
        Engine.playTone("wrong", appState.soundEnabled);
        dropEl.classList.add("wrong-flash");
        setTimeout(() => dropEl.classList.remove("wrong-flash"), 420);
        const correctEs = pairs[itemObj.idx] ? pairs[itemObj.idx].es : "";
        const clickedEs = pairs[targetIdx] ? pairs[targetIdx].es : "";
        openFailureExplanation({
          title: "¡Esa pareja no coincide!",
          userAnswer: `«${itemObj.text}» → «${clickedEs}»`,
          correctAnswer: `«${itemObj.text}» ↔ «${correctEs}»`,
          explanation: `El término o expresión «${itemObj.text}» corresponde a «${correctEs}» (mientras que «${clickedEs}» pertenece a «${pairs[targetIdx] ? pairs[targetIdx].en : "otro concepto"}»).`,
          advanceOnClose: false
        });
      }
    };

    shuffledLeft.forEach((it) => {
      const el = document.createElement("div");
      el.className = "drag-word";
      el.draggable = true;
      const spkBtn = ds.meta.subject === "ingles"
        ? `<button type="button" class="mini-speak-btn" title="Pronunciación ${Engine.escapeHtml(ds.meta.langCode)}" style="background:var(--blue-bg);color:var(--blue-dark);border-radius:8px;padding:3px 7px;font-size:0.8rem;font-weight:900;">🔊</button>`
        : `<span style="opacity:0.45;">⠿</span>`;
      el.innerHTML = `<span>${Engine.escapeHtml(it.icon)} ${Engine.escapeHtml(it.text)}</span>${spkBtn}`;
      const btnAudio = el.querySelector(".mini-speak-btn");
      if (btnAudio) {
        btnAudio.addEventListener("click", (ev) => {
          ev.stopPropagation();
          Engine.speakText(it.text, ds.meta.langCode || "en-GB", 0.94);
        });
      }
      el.addEventListener("click", () => {
        if (el.classList.contains("matched")) return;
        Engine.playTone("click", appState.soundEnabled);
        leftList.querySelectorAll(".drag-word").forEach((x) => x.classList.remove("selected"));
        el.classList.add("selected");
        selectedItem = { idx: it.idx, text: it.text, el };
      });
      el.addEventListener("dragstart", (e) => {
        if (el.classList.contains("matched")) return;
        selectedItem = { idx: it.idx, text: it.text, el };
        el.classList.add("dragging");
        if (e.dataTransfer) e.dataTransfer.setData("text/plain", String(it.idx));
      });
      el.addEventListener("dragend", () => el.classList.remove("dragging"));
      leftList.appendChild(el);
    });

    shuffledRight.forEach((z) => {
      const zone = document.createElement("div");
      zone.className = "drop-zone";
      zone.innerHTML = `<span>${Engine.escapeHtml(z.text)}</span><span class="drop-tag">Suelta aquí</span>`;
      zone.addEventListener("dragover", (e) => {
        e.preventDefault();
        if (!zone.classList.contains("matched")) zone.classList.add("drag-over");
      });
      zone.addEventListener("dragleave", () => zone.classList.remove("drag-over"));
      zone.addEventListener("drop", (e) => {
        e.preventDefault();
        zone.classList.remove("drag-over");
        checkPair(selectedItem, zone, z.idx);
      });
      zone.addEventListener("click", () => checkPair(selectedItem, zone, z.idx));
      rightList.appendChild(zone);
    });

    setTopProgress(true, 0, pairs.length);
    showScreen("screen-vocab-dnd");
  }

  function startDedicatedMemory(catId) {
    const ds = getActiveDataset();
    const labels = ds.meta.labels;
    const { title, pairs } = pickSixVocabPairs(catId);
    const cards = [];
    pairs.forEach((p, idx) => {
      cards.push({ pairId: idx, side: "en", text: p.en, icon: p.icon });
      cards.push({ pairId: idx, side: "es", text: p.es, icon: p.icon });
    });
    const deck = Engine.shuffleArray(cards);
    let first = null;
    let busy = false;
    let matched = 0;
    let moves = 0;
    let roundXp = 0;
    const failCountByPair = {};

    const memLabel = (labels.mechanics && labels.mechanics["memory-cards"] && labels.mechanics["memory-cards"].label) || "Memory Cards 3D";
    document.getElementById("memCatTitle").textContent = `${title} · ${memLabel.replace(/^\d+\.\s*/, "")}`;
    document.getElementById("memPairsCount").textContent = `0 / ${pairs.length} parejas`;
    document.getElementById("memMovesCount").textContent = "0 intentos";

    const grid = document.getElementById("memGrid");
    grid.innerHTML = "";

    deck.forEach((card) => {
      const el = document.createElement("div");
      el.className = "memory-card";
      el.innerHTML = `
        <div class="memory-inner">
          <div class="memory-face memory-back">?</div>
          <div class="memory-face memory-front">
            <span class="lang-pill ${card.side}">${Engine.escapeHtml(card.side === "en" ? labels.langTagA : labels.langTagB)}</span>
            <span>${card.icon ? Engine.escapeHtml(card.icon) + " " : ""}${Engine.escapeHtml(card.text)}</span>
          </div>
        </div>
      `;
      el.addEventListener("click", () => {
        if (busy || el.classList.contains("flipped") || el.classList.contains("matched")) return;
        Engine.playTone("click", appState.soundEnabled);
        el.classList.add("flipped");
        if (ds.meta.subject === "ingles" && card.side === "en" && appState.soundEnabled) {
          Engine.speakText(card.text, ds.meta.langCode || "en-GB", 0.94);
        }
        if (!first) {
          first = { card, el };
          return;
        }
        moves++;
        document.getElementById("memMovesCount").textContent = `${moves} intentos`;
        busy = true;

        if (first.card.pairId === card.pairId && first.card.side !== card.side) {
          first.el.classList.add("matched");
          el.classList.add("matched");
          first = null;
          busy = false;
          matched++;
          roundXp += 60;
          appState.totalPoints += 60;
          appState.streak++;
          if (appState.streak > appState.bestStreak) appState.bestStreak = appState.streak;
          registerSeen(`${ds.meta.key}|mem6|${pairs[card.pairId].en}`);
          updateHUD();
          Engine.playTone("correct", appState.soundEnabled);
          showXpToast(60);
          document.getElementById("memPairsCount").textContent = `${matched} / ${pairs.length} parejas`;
          setTopProgress(true, matched, pairs.length);

          if (matched === pairs.length) {
            appState.vocabRoundsWon++;
            saveProgress();
            updateHUD();
            Engine.playTone("win", appState.soundEnabled);
            Engine.launchConfetti(42);
            appState.lastResultContext = { mode: "mem6", vocabCatId: catId };
            setTimeout(() => {
              showResultsScreen({
                title: "¡Memory 3D superado!",
                subtitle: `${title} · Completado en ${moves} intentos.`,
                roundXp,
                accuracy: Math.min(100, Math.round((pairs.length / Math.max(1, moves)) * 100))
              });
            }, 550);
          }
        } else {
          first.el.classList.add("wrong");
          el.classList.add("wrong");
          appState.streak = 0;
          updateHUD();
          Engine.playTone("wrong", appState.soundEnabled);
          const p1 = first.card.pairId;
          const p2 = card.pairId;
          failCountByPair[p1] = (failCountByPair[p1] || 0) + 1;
          failCountByPair[p2] = (failCountByPair[p2] || 0) + 1;
          const firstCardCopy = first.card;
          const prev = first.el;
          first = null;
          setTimeout(() => {
            prev.classList.remove("flipped", "wrong");
            el.classList.remove("flipped", "wrong");
            busy = false;
            if (failCountByPair[p1] >= 2 || failCountByPair[p2] >= 2) {
              const focusIdx = failCountByPair[p1] >= 2 ? p1 : p2;
              failCountByPair[focusIdx] = 0;
              const targetPair = pairs[focusIdx];
              openFailureExplanation({
                title: "🃏 Pista de Memory (2 fallos en esta pareja)",
                userAnswer: `«${firstCardCopy.text}» con «${card.text}»`,
                correctAnswer: `«${targetPair.en}» ↔ «${targetPair.es}»`,
                explanation: `Recuerda esta pareja clave antes de seguir volteando cartas: «${targetPair.en}» se empareja con «${targetPair.es}».`,
                advanceOnClose: false
              });
            }
          }, 700);
        }
      });
      grid.appendChild(el);
    });

    setTopProgress(true, 0, pairs.length);
    showScreen("screen-vocab-memory");
  }

  /* ==========================================================================
     MÓDULOS ESPECIALES DEDICADOS POR ASIGNATURA (MEJORA 4)
     ========================================================================== */
  function openSpecialModule() {
    const ds = getActiveDataset();
    const subj = ds.meta.subject;
    setTopProgress(false);
    clearSpecialTimers();
    showScreen("screen-special-module");

    const titleEl = document.getElementById("specialModuleTitle");
    const subEl = document.getElementById("specialModuleSub");
    const root = document.getElementById("specialModuleContainer");

    if (subj === "matematicas") {
      titleEl.textContent = `⚡ Cálculo Rápido (Mental Math · ${ds.meta.courseLabel})`;
      subEl.textContent = "Practica sumas, restas, multiplicaciones y divisiones exactas infinitas (normal o contrarreloj) con trucos de cálculo mental.";
      renderMentalMathModule(root, ds);
    } else if (subj === "lengua") {
      titleEl.textContent = `🧩 Taller de Morfología y Sintaxis (${ds.meta.courseLabel} · NGLE)`;
      subEl.textContent = "Cambia libremente entre la pestaña de Morfología y la pestaña de Sintaxis NGLE con explicaciones paso a paso.";
      renderLenguaWorkshopModule(root, ds);
    } else {
      titleEl.textContent = `🔥 Entrenador de Verbos Irregulares (${ds.meta.courseLabel} · en-GB)`;
      subEl.textContent = "Consulta las 4 columnas con pronunciación británica (en-GB 🔊) o entrena ocultando 1, 2 o 3 columnas al azar.";
      renderIrregularVerbsModule(root, ds);
    }
  }

  // --- 1. MATEMÁTICAS: ⚡ CÁLCULO RÁPIDO (MENTAL MATH) ---
  function renderMentalMathModule(root, ds) {
    let opMode = "all";       // "all" | "add" | "sub" | "mul" | "div"
    let timedMode = false;    // false = Normal | true = Contrarreloj (12s)
    let sessionHits = 0;
    let sessionXp = 0;
    let currentQ = null;
    let locked = false;

    const opButtons = [
      { id: "all", label: "🎲 Mezcla (+ − × ÷)" },
      { id: "add", label: "➕ Sumas" },
      { id: "sub", label: "➖ Restas" },
      { id: "mul", label: "✖️ Multiplicaciones" },
      { id: "div", label: "➗ Divisiones exactas" }
    ];

    root.innerHTML = `
      <div class="special-shell">
        <div class="special-toolbar">
          <div class="special-tabs" id="mmOpTabs">
            ${opButtons.map((b) => `<button type="button" class="special-tab-btn ${b.id === opMode ? "active-green" : ""}" data-mm-op="${b.id}">${b.label}</button>`).join("")}
          </div>
          <div class="special-tabs">
            <button type="button" class="special-tab-btn active-blue" id="mmModeNormal">🧘 Modo Normal</button>
            <button type="button" class="special-tab-btn" id="mmModeTimed">⏱️ Contrarreloj (12s)</button>
          </div>
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
          <span class="stat-pill xp" id="mmSessionStats">✅ 0 aciertos · ⭐ +0 XP</span>
          <span class="quiz-counter" id="mmTimerLabel" style="display:none;">⏱️ 12.0 s</span>
        </div>
        <div class="sprint-timer-bar" id="mmTimerBar" style="display:none; margin-bottom:14px;">
          <div class="sprint-timer-fill" id="mmTimerFill" style="width:100%;"></div>
        </div>
        <div id="mmQuestionStage"></div>
      </div>
    `;

    const statsEl = root.querySelector("#mmSessionStats");
    const timerBar = root.querySelector("#mmTimerBar");
    const timerFill = root.querySelector("#mmTimerFill");
    const timerLbl = root.querySelector("#mmTimerLabel");
    const stageEl = root.querySelector("#mmQuestionStage");
    const btnNormal = root.querySelector("#mmModeNormal");
    const btnTimed = root.querySelector("#mmModeTimed");

    const updateSessionStats = () => {
      statsEl.textContent = `✅ ${sessionHits} aciertos · ⭐ +${sessionXp} XP`;
    };

    const loadNextMentalOp = () => {
      clearSpecialTimers();
      locked = false;
      currentQ = Engine.generateMentalMathQuestion(opMode, ds.meta.course);
      appState.lastOpenedTopicId = currentQ.topicId;

      stageEl.innerHTML = `
        <div class="mental-math-display">
          <span class="mental-op-tag">${Engine.escapeHtml(currentQ.opLabel)}</span>
          <div class="mental-big-expr">${Engine.escapeHtml(currentQ.expression)} = ?</div>
          <div style="font-size:0.86rem; color:var(--text-muted); font-weight:800;">Escribe el resultado o toca una opción rápida</div>
        </div>
        <div class="gap-input-row" style="margin-bottom:14px;">
          <input type="text" inputmode="numeric" class="text-input" id="mmInput" placeholder="Escribe el resultado..." autocomplete="off" spellcheck="false" />
          <button type="button" class="btn-3d btn-green" id="mmCheckBtn">Comprobar ⚡</button>
        </div>
        <div class="options-grid" id="mmOptsGrid"></div>
        <div class="inline-success-banner" id="mmSuccessBanner">
          <div class="success-msg">
            <strong id="mmSuccessTitle">¡Exacto!</strong>
            <span id="mmSuccessTrick"></span>
          </div>
          <button type="button" class="btn-3d btn-green" id="mmNextBtn">Siguiente operación →</button>
        </div>
      `;

      const inp = stageEl.querySelector("#mmInput");
      const chkBtn = stageEl.querySelector("#mmCheckBtn");
      const optsGrid = stageEl.querySelector("#mmOptsGrid");
      const banner = stageEl.querySelector("#mmSuccessBanner");
      const nextBtn = stageEl.querySelector("#mmNextBtn");

      const handleResult = (valStr) => {
        if (locked) return;
        locked = true;
        clearSpecialTimers();
        inp.disabled = true;
        chkBtn.disabled = true;
        optsGrid.querySelectorAll(".option-btn").forEach((b) => { b.disabled = true; });

        if (Engine.isEquivalentAnswer(valStr, currentQ.answer, "matematicas")) {
          const xp = timedMode ? 70 : 50;
          sessionHits++;
          sessionXp += xp;
          appState.totalPoints += xp;
          appState.streak++;
          if (appState.streak > appState.bestStreak) appState.bestStreak = appState.streak;
          registerSeen(`${ds.meta.key}|mm|${currentQ.expression}`);
          updateSessionStats();
          updateHUD();
          Engine.playTone("correct", appState.soundEnabled);
          showXpToast(xp);
          inp.classList.add("correct");
          stageEl.querySelector("#mmSuccessTitle").textContent = `¡Genial! ${currentQ.expression} = ${currentQ.answer} (+${xp} XP)`;
          stageEl.querySelector("#mmSuccessTrick").textContent = currentQ.trick;
          banner.classList.add("visible");
          nextBtn.focus();
        } else {
          appState.streak = 0;
          saveProgress();
          updateHUD();
          Engine.playTone("wrong", appState.soundEnabled);
          inp.classList.add("wrong");
          openFailureExplanation({
            title: `⚡ Truco de cálculo mental para ${currentQ.expression}`,
            userAnswer: valStr || "⏱️ Tiempo agotado",
            correctAnswer: `${currentQ.expression} = ${currentQ.answer}`,
            explanation: currentQ.trick,
            topicId: currentQ.topicId,
            buttonText: "Siguiente operación →",
            onClose: () => loadNextMentalOp()
          });
        }
      };

      chkBtn.addEventListener("click", () => {
        const v = inp.value.trim();
        if (v) handleResult(v);
      });
      inp.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          e.stopPropagation();
          const v = inp.value.trim();
          if (v) handleResult(v);
        }
      });
      nextBtn.addEventListener("click", () => loadNextMentalOp());

      const letters = ["A", "B", "C", "D"];
      currentQ.options.forEach((opt, idx) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "option-btn";
        b.innerHTML = `<span class="option-letter">${letters[idx]}</span><span>${Engine.escapeHtml(opt)}</span>`;
        b.addEventListener("click", () => {
          inp.value = opt;
          handleResult(opt);
        });
        optsGrid.appendChild(b);
      });

      if (timedMode) {
        timerBar.style.display = "block";
        timerLbl.style.display = "inline-flex";
        let timeLeft = 12.0;
        timerFill.style.width = "100%";
        timerFill.classList.remove("danger");
        timerLbl.textContent = "⏱️ 12.0 s";
        specialSprintTimer = setInterval(() => {
          timeLeft = Math.max(0, timeLeft - 0.1);
          timerFill.style.width = ((timeLeft / 12) * 100) + "%";
          timerLbl.textContent = `⏱️ ${timeLeft.toFixed(1)} s`;
          if (timeLeft <= 3.5) timerFill.classList.add("danger");
          if (timeLeft <= 0 && !locked) {
            handleResult("");
          }
        }, 100);
      } else {
        timerBar.style.display = "none";
        timerLbl.style.display = "none";
      }

      setTimeout(() => inp.focus(), 40);
    };

    root.querySelectorAll("[data-mm-op]").forEach((btn) => {
      btn.addEventListener("click", () => {
        Engine.playTone("click", appState.soundEnabled);
        opMode = btn.dataset.mmOp;
        root.querySelectorAll("[data-mm-op]").forEach((b) => b.classList.remove("active-green"));
        btn.classList.add("active-green");
        loadNextMentalOp();
      });
    });

    btnNormal.addEventListener("click", () => {
      Engine.playTone("click", appState.soundEnabled);
      timedMode = false;
      btnNormal.classList.add("active-blue");
      btnTimed.classList.remove("active-blue");
      loadNextMentalOp();
    });

    btnTimed.addEventListener("click", () => {
      Engine.playTone("click", appState.soundEnabled);
      timedMode = true;
      btnTimed.classList.add("active-blue");
      btnNormal.classList.remove("active-blue");
      loadNextMentalOp();
    });

    loadNextMentalOp();
  }

  // --- 2. LENGUA CASTELLANA: 🧩 TALLER DE MORFOLOGÍA Y SINTAXIS (NGLE) ---
  function renderLenguaWorkshopModule(root, ds) {
    let activeTab = "morfologia"; // "morfologia" | "sintaxis" | "mix"
    let subFilter = "all";
    let sessionHits = 0;
    let sessionXp = 0;
    let currentChallenge = null;
    let locked = false;

    const subOptionsByTab = {
      morfologia: [
        { id: "all", label: "✨ Todo Morfología" },
        { id: "categorias", label: "🏷️ Categorías gramaticales" },
        { id: "lexemas", label: "🧬 Lexemas y morfemas" },
        { id: "verbos", label: "⚡ Tiempos, perífrasis y «se»" },
        { id: "formacion", label: "🧱 Formación de palabras" }
      ],
      sintaxis: [
        { id: "all", label: "✨ Todo Sintaxis (NGLE)" },
        { id: "sujeto-predicado", label: "🏗️ Sujeto y Predicado" },
        { id: "cd-ci-atr", label: "🎯 Atributo, CD y CI" },
        { id: "crv-cc-cag", label: "🔬 CRV, CC y CAg" }
      ],
      mix: [
        { id: "all", label: "🎲 Mezcla Morfología + Sintaxis" }
      ]
    };

    root.innerHTML = `
      <div class="special-shell">
        <div class="special-toolbar">
          <div class="special-tabs" id="lwMainTabs">
            <button type="button" class="special-tab-btn active" data-lw-tab="morfologia">🔬 Morfología</button>
            <button type="button" class="special-tab-btn" data-lw-tab="sintaxis">📐 Sintaxis (NGLE)</button>
            <button type="button" class="special-tab-btn" data-lw-tab="mix">🎲 Mezcla Total</button>
          </div>
          <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
            <span class="stat-pill xp" id="lwSessionStats">✅ 0 aciertos · ⭐ +0 XP</span>
          </div>
        </div>
        <div class="special-subfilters" id="lwSubFilters"></div>
        <div id="lwStage"></div>
      </div>
    `;

    const statsEl = root.querySelector("#lwSessionStats");
    const subWrap = root.querySelector("#lwSubFilters");
    const stageEl = root.querySelector("#lwStage");

    const drawSubFilters = () => {
      const list = subOptionsByTab[activeTab] || subOptionsByTab.mix;
      if (!list.some((x) => x.id === subFilter)) subFilter = "all";
      subWrap.innerHTML = list.map((s) => `
        <button type="button" class="special-sub-pill ${s.id === subFilter ? "active" : ""}" data-lw-sub="${s.id}">${s.label}</button>
      `).join("");
      subWrap.querySelectorAll("[data-lw-sub]").forEach((btn) => {
        btn.addEventListener("click", () => {
          Engine.playTone("click", appState.soundEnabled);
          subFilter = btn.dataset.lwSub;
          drawSubFilters();
          loadNextWorkshopChallenge();
        });
      });
    };

    const loadNextWorkshopChallenge = () => {
      locked = false;
      currentChallenge = Engine.generateLenguaWorkshopChallenge(ds.meta.course, activeTab, subFilter);
      appState.lastOpenedTopicId = currentChallenge.topicId;

      const badgeLabel = currentChallenge.tab === "morfologia"
        ? `🔬 Morfología · ${ds.meta.courseLabel}`
        : `📐 Sintaxis NGLE · ${ds.meta.courseLabel}`;

      stageEl.innerHTML = `
        <div class="workshop-context-card">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:10px;">
            <span class="quiz-topic-badge">${Engine.escapeHtml(badgeLabel)}</span>
            <span class="workshop-highlight-pill">🔎 Elemento a analizar: ${Engine.escapeHtml(currentChallenge.highlight)}</span>
          </div>
          <div class="workshop-sentence-box">${Engine.escapeHtml(currentChallenge.context)}</div>
          <div style="font-size:0.95rem; font-weight:800; color:var(--text-muted);">${Engine.escapeHtml(currentChallenge.prompt)}</div>
        </div>
        <div class="options-grid" id="lwOptsGrid"></div>
        <div class="inline-success-banner" id="lwSuccessBanner">
          <div class="success-msg">
            <strong id="lwSuccessTitle">¡Análisis impecable!</strong>
            <span id="lwSuccessExp"></span>
          </div>
          <button type="button" class="btn-3d btn-green" id="lwNextBtn">Siguiente análisis →</button>
        </div>
      `;

      const optsGrid = stageEl.querySelector("#lwOptsGrid");
      const banner = stageEl.querySelector("#lwSuccessBanner");
      const nextBtn = stageEl.querySelector("#lwNextBtn");
      const letters = ["A", "B", "C", "D"];

      currentChallenge.options.forEach((opt, idx) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "option-btn";
        b.innerHTML = `<span class="option-letter">${letters[idx] || idx + 1}</span><span>${Engine.escapeHtml(opt)}</span>`;
        b.addEventListener("click", () => {
          if (locked) return;
          locked = true;
          optsGrid.querySelectorAll(".option-btn").forEach((x) => { x.disabled = true; });
          if (opt === currentChallenge.answer) {
            b.classList.add("correct");
            const xp = 90;
            sessionHits++;
            sessionXp += xp;
            appState.totalPoints += xp;
            appState.streak++;
            if (appState.streak > appState.bestStreak) appState.bestStreak = appState.streak;
            registerSeen(`${ds.meta.key}|lw|${currentChallenge.context}|${currentChallenge.highlight}`);
            statsEl.textContent = `✅ ${sessionHits} aciertos · ⭐ +${sessionXp} XP`;
            updateHUD();
            Engine.playTone("correct", appState.soundEnabled);
            showXpToast(xp);
            stageEl.querySelector("#lwSuccessTitle").textContent = `¡Correcto! +${xp} XP`;
            stageEl.querySelector("#lwSuccessExp").textContent = currentChallenge.explanation;
            banner.classList.add("visible");
          } else {
            b.classList.add("wrong");
            optsGrid.querySelectorAll(".option-btn").forEach((x) => {
              if (x.lastElementChild.textContent === currentChallenge.answer) x.classList.add("correct");
            });
            appState.streak = 0;
            saveProgress();
            updateHUD();
            Engine.playTone("wrong", appState.soundEnabled);
            openFailureExplanation({
              title: currentChallenge.tab === "morfologia" ? "Revisa el análisis morfológico" : "Revisa la función sintáctica (NGLE)",
              userAnswer: opt,
              correctAnswer: currentChallenge.answer,
              explanation: currentChallenge.explanation,
              topicId: currentChallenge.topicId,
              buttonText: "Siguiente análisis →",
              onClose: () => loadNextWorkshopChallenge()
            });
          }
        });
        optsGrid.appendChild(b);
      });

      nextBtn.addEventListener("click", () => loadNextWorkshopChallenge());
    };

    root.querySelectorAll("[data-lw-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        Engine.playTone("click", appState.soundEnabled);
        activeTab = btn.dataset.lwTab;
        subFilter = "all";
        root.querySelectorAll("[data-lw-tab]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        drawSubFilters();
        loadNextWorkshopChallenge();
      });
    });

    drawSubFilters();
    loadNextWorkshopChallenge();
  }

  // --- 3. INGLÉS: 🔥 ENTRENADOR DE VERBOS IRREGULARES (4 COLUMNAS + AUDIO en-GB) ---
  function renderIrregularVerbsModule(root, ds) {
    let viewMode = "practice"; // "practice" | "table"
    let hiddenCount = 1;       // 1 | 2 | 3 columnas ocultas al azar
    let answerMode = "write";  // "write" | "choice"
    let patternFilter = "all"; // "all" | "1-eso" | "AAA" | "ABB" | "ABC" | "ABA"
    let searchTerm = "";
    let sessionHits = 0;
    let sessionXp = 0;
    let currentDrill = null;
    let locked = false;

    const allVerbs = Engine.getIrregularVerbsList();

    root.innerHTML = `
      <div class="special-shell">
        <div class="special-toolbar">
          <div class="special-tabs">
            <button type="button" class="special-tab-btn active" id="irregTabPractice">🎯 Modo Práctica (4 Columnas)</button>
            <button type="button" class="special-tab-btn" id="irregTabTable">📋 Tabla de Consulta + Audio en-GB 🔊</button>
          </div>
          <span class="stat-pill xp" id="irregSessionStats">✅ 0 verbos · ⭐ +0 XP</span>
        </div>
        <div id="irregBody"></div>
      </div>
    `;

    const tabPractice = root.querySelector("#irregTabPractice");
    const tabTable = root.querySelector("#irregTabTable");
    const statsEl = root.querySelector("#irregSessionStats");
    const bodyEl = root.querySelector("#irregBody");

    const speakVerbTriple = (v) => {
      const cleanForm = (s) => (s === "was / were" ? "was, were" : String(s || "").split("/")[0].trim());
      Engine.speakText(`${v.inf}, ${cleanForm(v.past)}, ${cleanForm(v.part)}`, "en-GB", 0.9);
    };

    const renderTableView = () => {
      const filtered = allVerbs.filter((v) => {
        if (patternFilter === "1-eso" && v.level !== "1-eso") return false;
        if ((patternFilter === "AAA" || patternFilter === "ABB" || patternFilter === "ABC" || patternFilter === "ABA") && v.pattern !== patternFilter) return false;
        if (searchTerm.trim()) {
          const q = searchTerm.trim().toLowerCase();
          return v.inf.toLowerCase().includes(q)
            || v.past.toLowerCase().includes(q)
            || v.part.toLowerCase().includes(q)
            || v.es.toLowerCase().includes(q);
        }
        return true;
      });

      const patterns = [
        { id: "all", label: `Todos (${allVerbs.length})` },
        { id: "1-eso", label: "⭐ Esenciales 1.º ESO" },
        { id: "AAA", label: "Patrón AAA (cut-cut-cut)" },
        { id: "ABB", label: "Patrón ABB (buy-bought-bought)" },
        { id: "ABC", label: "Patrón ABC (go-went-gone)" },
        { id: "ABA", label: "Patrón ABA (come-came-come)" }
      ];

      bodyEl.innerHTML = `
        <div class="irreg-search-row">
          <input type="text" class="text-input" id="irregSearchInput" value="${Engine.escapeHtml(searchTerm)}" placeholder="🔍 Buscar verbo en inglés o español (ej. go, comprar, written)..." style="max-width:420px;" />
        </div>
        <div class="special-subfilters" id="irregPatternFilters">
          ${patterns.map((p) => `<button type="button" class="special-sub-pill ${p.id === patternFilter ? "active" : ""}" data-pat="${p.id}">${p.label}</button>`).join("")}
        </div>
        <div class="irreg-table-wrap">
          <table class="irreg-table">
            <thead>
              <tr>
                <th>Audio (en-GB)</th>
                <th>1.ª · Infinitive</th>
                <th>2.ª · Past Simple</th>
                <th>3.ª · Past Participle</th>
                <th>4.ª · Traducción (ES)</th>
                <th>Patrón</th>
              </tr>
            </thead>
            <tbody id="irregTableRows"></tbody>
          </table>
        </div>
      `;

      const tbody = bodyEl.querySelector("#irregTableRows");
      if (!filtered.length) {
        tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; color:var(--text-muted); padding:24px;">No hay verbos que coincidan con «${Engine.escapeHtml(searchTerm)}».</td></tr>`;
      } else {
        filtered.forEach((v) => {
          const tr = document.createElement("tr");
          tr.innerHTML = `
            <td><button type="button" class="hud-btn" style="padding:5px 10px; font-size:0.82rem;">🔊 Escuchar</button></td>
            <td style="color:var(--purple-dark);">${Engine.escapeHtml(v.inf)}</td>
            <td>${Engine.escapeHtml(v.past)}</td>
            <td>${Engine.escapeHtml(v.part)}</td>
            <td style="color:var(--text-muted);">${Engine.escapeHtml(v.es)}</td>
            <td><span class="irreg-pattern-badge">${Engine.escapeHtml(v.pattern)}</span></td>
          `;
          tr.querySelector("button").addEventListener("click", () => speakVerbTriple(v));
          tbody.appendChild(tr);
        });
      }

      const searchInp = bodyEl.querySelector("#irregSearchInput");
      searchInp.addEventListener("input", (e) => {
        searchTerm = e.target.value;
        renderTableView();
        const freshInp = bodyEl.querySelector("#irregSearchInput");
        if (freshInp) {
          freshInp.focus();
          freshInp.setSelectionRange(freshInp.value.length, freshInp.value.length);
        }
      });

      bodyEl.querySelectorAll("[data-pat]").forEach((btn) => {
        btn.addEventListener("click", () => {
          Engine.playTone("click", appState.soundEnabled);
          patternFilter = btn.dataset.pat;
          renderTableView();
        });
      });
    };

    const renderPracticeView = () => {
      locked = false;
      currentDrill = Engine.buildIrregularVerbDrill(ds.meta.course, hiddenCount, patternFilter);
      appState.lastOpenedTopicId = currentDrill.topicId;
      const v = currentDrill.verb;
      const selectedByCol = {};

      bodyEl.innerHTML = `
        <div style="display:flex; flex-wrap:wrap; justify-content:space-between; gap:12px; margin-bottom:14px;">
          <div class="special-subfilters" style="margin-bottom:0;">
            <button type="button" class="special-sub-pill ${hiddenCount === 1 ? "active" : ""}" data-hide="1">Ocultar 1 columna</button>
            <button type="button" class="special-sub-pill ${hiddenCount === 2 ? "active" : ""}" data-hide="2">Ocultar 2 columnas</button>
            <button type="button" class="special-sub-pill ${hiddenCount === 3 ? "active" : ""}" data-hide="3">Ocultar 3 columnas</button>
          </div>
          <div class="special-subfilters" style="margin-bottom:0;">
            <button type="button" class="special-sub-pill ${answerMode === "write" ? "active" : ""}" data-amode="write">✍️ Escribir</button>
            <button type="button" class="special-sub-pill ${answerMode === "choice" ? "active" : ""}" data-amode="choice">🎯 Elegir (Test)</button>
            <button type="button" class="hud-btn" id="irregSpeakHintBtn" style="padding:6px 12px; font-size:0.82rem;">🔊 Escuchar (en-GB)</button>
          </div>
        </div>

        <div class="irreg-drill-grid" id="irregDrillGrid"></div>

        <div style="display:flex; justify-content:center; gap:12px; flex-wrap:wrap; margin-top:10px;">
          <button type="button" class="btn-3d btn-purple" id="irregCheckBtn">Comprobar columnas ✅</button>
        </div>

        <div class="inline-success-banner" id="irregSuccessBanner">
          <div class="success-msg">
            <strong id="irregSuccessTitle">¡Verbo dominado!</strong>
            <span id="irregSuccessTip"></span>
          </div>
          <button type="button" class="btn-3d btn-green" id="irregNextBtn">Siguiente verbo →</button>
        </div>
      `;

      const grid = bodyEl.querySelector("#irregDrillGrid");
      const checkBtn = bodyEl.querySelector("#irregCheckBtn");
      const banner = bodyEl.querySelector("#irregSuccessBanner");
      const nextBtn = bodyEl.querySelector("#irregNextBtn");

      bodyEl.querySelector("#irregSpeakHintBtn").addEventListener("click", () => {
        // Pronuncia solo las columnas visibles en inglés para no desvelar las ocultas
        const visibleEn = [0, 1, 2]
          .filter((i) => !currentDrill.hiddenCols.includes(i))
          .map((i) => v[currentDrill.colKeys[i]]);
        if (visibleEn.length) {
          Engine.speakText(visibleEn.join(", "), "en-GB", 0.9);
        } else {
          Engine.speakText(v.es, "es-ES", 0.95);
        }
      });

      [0, 1, 2, 3].forEach((colIdx) => {
        const key = currentDrill.colKeys[colIdx];
        const label = currentDrill.colLabels[colIdx];
        const isHidden = currentDrill.hiddenCols.includes(colIdx);
        const card = document.createElement("div");
        card.className = "irreg-col-card " + (isHidden ? "target" : "given");

        if (!isHidden) {
          card.innerHTML = `
            <span class="irreg-col-label">${Engine.escapeHtml(label)}</span>
            <div class="irreg-col-value">${Engine.escapeHtml(v[key])}</div>
          `;
        } else if (answerMode === "write") {
          card.innerHTML = `
            <span class="irreg-col-label">❓ ${Engine.escapeHtml(label)}</span>
            <input type="text" class="text-input" data-col-input="${colIdx}" placeholder="Escribe esta columna..." autocomplete="off" spellcheck="false" style="padding:10px 12px; font-size:0.96rem;" />
          `;
        } else {
          card.innerHTML = `
            <span class="irreg-col-label">❓ ${Engine.escapeHtml(label)}</span>
            <div class="irreg-mini-opts" data-col-opts="${colIdx}"></div>
          `;
          const optsBox = card.querySelector("[data-col-opts]");
          (currentDrill.optionsByCol[colIdx] || []).forEach((optVal) => {
            const ob = document.createElement("button");
            ob.type = "button";
            ob.className = "irreg-mini-opt";
            ob.textContent = optVal;
            ob.addEventListener("click", () => {
              if (locked) return;
              Engine.playTone("click", appState.soundEnabled);
              selectedByCol[colIdx] = optVal;
              optsBox.querySelectorAll(".irreg-mini-opt").forEach((x) => x.classList.remove("selected"));
              ob.classList.add("selected");
            });
            optsBox.appendChild(ob);
          });
        }
        grid.appendChild(card);
      });

      const verifyDrill = () => {
        if (locked) return;
        const userParts = [];
        let allCorrect = true;
        let hasEmpty = false;

        currentDrill.hiddenCols.forEach((colIdx) => {
          const key = currentDrill.colKeys[colIdx];
          let val = "";
          if (answerMode === "write") {
            const inp = grid.querySelector(`[data-col-input="${colIdx}"]`);
            val = inp ? inp.value.trim() : "";
          } else {
            val = selectedByCol[colIdx] || "";
          }
          if (!val) hasEmpty = true;
          const ok = Engine.isEquivalentAnswer(val, v[key], "ingles", currentDrill.acceptsByCol[colIdx]);
          userParts.push(`${currentDrill.colLabels[colIdx].split("·")[1].trim()}: ${val || "—"}`);
          if (!ok) allCorrect = false;
        });

        if (hasEmpty) {
          Engine.playTone("click", appState.soundEnabled);
          return;
        }

        locked = true;
        checkBtn.disabled = true;
        grid.querySelectorAll("input, button").forEach((el) => { el.disabled = true; });

        const fullCorrectStr = `${v.inf} — ${v.past} — ${v.part} (${v.es})`;

        if (allCorrect) {
          const xp = 80 + hiddenCount * 30;
          sessionHits++;
          sessionXp += xp;
          appState.totalPoints += xp;
          appState.streak++;
          if (appState.streak > appState.bestStreak) appState.bestStreak = appState.streak;
          registerSeen(`${ds.meta.key}|irreg|${v.inf}|${hiddenCount}`);
          statsEl.textContent = `✅ ${sessionHits} verbos · ⭐ +${sessionXp} XP`;
          updateHUD();
          Engine.playTone("correct", appState.soundEnabled);
          showXpToast(xp);
          if (appState.soundEnabled) speakVerbTriple(v);
          bodyEl.querySelector("#irregSuccessTitle").textContent = `¡Perfecto! ${fullCorrectStr} (+${xp} XP)`;
          bodyEl.querySelector("#irregSuccessTip").textContent = v.tip;
          banner.classList.add("visible");
        } else {
          appState.streak = 0;
          saveProgress();
          updateHUD();
          Engine.playTone("wrong", appState.soundEnabled);
          if (appState.soundEnabled) speakVerbTriple(v);
          openFailureExplanation({
            title: `Revisa las 4 columnas de «${v.inf}»`,
            userAnswer: userParts.join(" · "),
            correctAnswer: fullCorrectStr,
            explanation: `${v.tip} (Patrón ${v.pattern}: Infinitive «${v.inf}» → Past Simple «${v.past}» → Past Participle «${v.part}» = «${v.es}»).`,
            topicId: currentDrill.topicId,
            buttonText: "Siguiente verbo →",
            onClose: () => renderPracticeView()
          });
        }
      };

      checkBtn.addEventListener("click", verifyDrill);
      grid.querySelectorAll("input[data-col-input]").forEach((inp) => {
        inp.addEventListener("keydown", (e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            e.stopPropagation();
            verifyDrill();
          }
        });
      });
      nextBtn.addEventListener("click", () => renderPracticeView());

      bodyEl.querySelectorAll("[data-hide]").forEach((btn) => {
        btn.addEventListener("click", () => {
          Engine.playTone("click", appState.soundEnabled);
          hiddenCount = Number(btn.dataset.hide);
          renderPracticeView();
        });
      });
      bodyEl.querySelectorAll("[data-amode]").forEach((btn) => {
        btn.addEventListener("click", () => {
          Engine.playTone("click", appState.soundEnabled);
          answerMode = btn.dataset.amode;
          renderPracticeView();
        });
      });

      const firstInput = grid.querySelector("input[data-col-input]");
      if (firstInput) setTimeout(() => firstInput.focus(), 40);
    };

    tabPractice.addEventListener("click", () => {
      Engine.playTone("click", appState.soundEnabled);
      viewMode = "practice";
      tabPractice.classList.add("active");
      tabTable.classList.remove("active");
      renderPracticeView();
    });

    tabTable.addEventListener("click", () => {
      Engine.playTone("click", appState.soundEnabled);
      viewMode = "table";
      tabTable.classList.add("active");
      tabPractice.classList.remove("active");
      renderTableView();
    });

    renderPracticeView();
  }

  /* ==========================================================================
     PANTALLA DE RESULTADOS
     ========================================================================== */
  function showResultsScreen(opts) {
    const stars = opts.accuracy >= 85 ? "⭐⭐⭐" : opts.accuracy >= 55 ? "⭐⭐☆" : "⭐☆☆";
    document.getElementById("resultsTrophy").textContent = opts.accuracy >= 85 ? "🏆" : opts.accuracy >= 55 ? "🎉" : "💪";
    document.getElementById("resultsStars").textContent = stars;
    document.getElementById("resultsTitle").textContent = opts.title;
    document.getElementById("resultsSubtitle").textContent = opts.subtitle;
    document.getElementById("resRoundXp").textContent = `+${opts.roundXp} XP`;
    document.getElementById("resAccuracy").textContent = `${opts.accuracy}%`;
    document.getElementById("resBestStreak").textContent = `${appState.bestStreak} 🔥`;

    setTopProgress(false);
    showScreen("screen-results");
  }

  /* ==========================================================================
     INICIALIZACIÓN Y EVENTOS GLOBALES
     ========================================================================== */
  function bindEvents() {
    // Selectores de curso y asignatura
    document.querySelectorAll("[data-course]").forEach((btn) => {
      btn.addEventListener("click", () => setCourse(btn.dataset.course));
    });
    document.querySelectorAll("[data-subject]").forEach((btn) => {
      btn.addEventListener("click", () => setSubject(btn.dataset.subject));
    });

    // HUD y navegación principal
    document.getElementById("brandHomeBtn").addEventListener("click", () => {
      setTopProgress(false);
      renderHomeForDataset();
      showScreen("screen-home");
    });

    document.getElementById("btnTopicNotesHud").addEventListener("click", () => openTopicNotesModal());
    document.getElementById("btnStageTopicNotes").addEventListener("click", () => openTopicNotesModal());
    document.getElementById("btnSpecialTopicNotes").addEventListener("click", () => openTopicNotesModal());

    document.getElementById("btnSoundToggle").addEventListener("click", () => {
      appState.soundEnabled = !appState.soundEnabled;
      saveProgress();
      updateHUD();
      if (appState.soundEnabled) Engine.playTone("click", true);
    });

    document.getElementById("btnGoGrammar").addEventListener("click", () => {
      Engine.playTone("click", appState.soundEnabled);
      openGrammarMenu();
    });
    document.getElementById("btnGoVocab").addEventListener("click", () => {
      Engine.playTone("click", appState.soundEnabled);
      openVocabMenu();
    });
    document.getElementById("btnGoSpecial").addEventListener("click", () => {
      Engine.playTone("click", appState.soundEnabled);
      openSpecialModule();
    });
    const btnGoExam = document.getElementById("btnGoExamBattery");
    if (btnGoExam) {
      btnGoExam.addEventListener("click", () => {
        Engine.playTone("click", appState.soundEnabled);
        openExamBatteryScreen();
      });
    }
    const btnHomeFullNotes = document.getElementById("btnHomeFullNotes");
    if (btnHomeFullNotes) {
      btnHomeFullNotes.addEventListener("click", () => openTopicNotesModal());
    }
    const btnBackFromExam = document.getElementById("btnBackHomeFromExam");
    if (btnBackFromExam) {
      btnBackFromExam.addEventListener("click", () => {
        setTopProgress(false);
        renderHomeForDataset();
        showScreen("screen-home");
      });
    }
    const btnExamNotes = document.getElementById("btnExamTopicNotes");
    if (btnExamNotes) {
      btnExamNotes.addEventListener("click", () => openTopicNotesModal());
    }
    const btnPrintExam = document.getElementById("btnPrintExamBattery");
    if (btnPrintExam) {
      btnPrintExam.addEventListener("click", () => window.print());
    }
    const examSearchEl = document.getElementById("examBatterySearch");
    if (examSearchEl) {
      examSearchEl.addEventListener("input", (e) => {
        appState.examSearchQuery = e.target.value || "";
        renderExamBatteryContent();
      });
    }
    const examPendingEl = document.getElementById("examBatteryOnlyPending");
    if (examPendingEl) {
      examPendingEl.addEventListener("change", (e) => {
        appState.examOnlyPending = Boolean(e.target.checked);
        renderExamBatteryContent();
      });
    }
    const btnToggleAllSols = document.getElementById("btnExamToggleAllSols");
    if (btnToggleAllSols) {
      btnToggleAllSols.addEventListener("click", () => {
        appState.examShowAllSols = !appState.examShowAllSols;
        renderExamBatteryContent();
      });
    }
    document.getElementById("btnStartInfinite").addEventListener("click", () => {
      Engine.playTone("click", appState.soundEnabled);
      startInfiniteSession();
    });

    document.getElementById("btnBackHomeFromGrammar").addEventListener("click", () => {
      setTopProgress(false);
      showScreen("screen-home");
    });
    document.getElementById("btnBackHomeFromVocab").addEventListener("click", () => {
      setTopProgress(false);
      showScreen("screen-home");
    });
    document.getElementById("btnBackHomeFromSpecial").addEventListener("click", () => {
      setTopProgress(false);
      renderHomeForDataset();
      showScreen("screen-home");
    });
    document.getElementById("btnBackFromStage").addEventListener("click", () => {
      setTopProgress(false);
      if (appState.sessionMode === "grammar") openGrammarMenu();
      else if (appState.sessionMode === "vocab") openVocabMenu();
      else showScreen("screen-home");
    });
    document.getElementById("btnBackFromDnd").addEventListener("click", () => openVocabMenu());
    document.getElementById("btnBackFromMemory").addEventListener("click", () => openVocabMenu());

    document.getElementById("btnStageNext").addEventListener("click", () => advanceStageStep());
    document.getElementById("btnStageFinishInfinite").addEventListener("click", () => finishStageRound());

    // Resultados
    document.getElementById("btnReplayRound").addEventListener("click", () => {
      const ctx = appState.lastResultContext;
      if (!ctx) return showScreen("screen-home");
      if (ctx.mode === "grammar") startGrammarSession(ctx.topicId);
      else if (ctx.mode === "infinite") startInfiniteSession();
      else if (ctx.mode === "dnd6") startDedicatedDragDrop(ctx.vocabCatId);
      else if (ctx.mode === "mem6") startDedicatedMemory(ctx.vocabCatId);
      else launchVocabCategory(ctx.vocabCatId);
    });
    document.getElementById("btnChangeTopic").addEventListener("click", () => {
      const ctx = appState.lastResultContext;
      if (ctx && (ctx.mode === "vocab" || ctx.mode === "dnd6" || ctx.mode === "mem6")) {
        openVocabMenu();
      } else {
        openGrammarMenu();
      }
    });
    document.getElementById("btnResultsHome").addEventListener("click", () => {
      renderHomeForDataset();
      showScreen("screen-home");
    });

    // Reset de progreso
    document.getElementById("btnResetProgress").addEventListener("click", () => {
      const ok = window.confirm("¿Seguro que quieres reiniciar tus puntos XP, rachas e historial anti-repetición?");
      if (!ok) return;
      appState.totalPoints = 0;
      appState.streak = 0;
      appState.bestStreak = 0;
      appState.completedTopicsByKey = {};
      appState.completedExamItems = {};
      appState.vocabRoundsWon = 0;
      appState.seenHashes.clear();
      saveProgress();
      renderHomeForDataset();
    });

    // Modal overlay
    document.getElementById("fbCloseBtn").addEventListener("click", closeFeedbackModal);
    document.getElementById("feedbackOverlay").addEventListener("click", (e) => {
      if (e.target && e.target.id === "feedbackOverlay") closeFeedbackModal();
    });

    // Atajos de teclado seguros
    document.addEventListener("keydown", (e) => {
      const overlay = document.getElementById("feedbackOverlay");
      if (e.key === "Escape" && overlay.classList.contains("open")) {
        closeFeedbackModal();
        return;
      }
      if (e.key === "Enter") {
        if (e.target && e.target.tagName === "INPUT") return;
        if (overlay.classList.contains("open")) return;
        const banner = document.getElementById("stageSuccessBanner");
        if (banner && banner.classList.contains("visible")) {
          e.preventDefault();
          advanceStageStep();
        }
      }
    });
  }

  /* ==========================================================================
     PANTALLA DE MODELO DE EXAMEN Y BATERÍA OFICIAL (3.º ESO, 4.º ESO, 1.º BACH)
     ========================================================================== */
  function normalizeExamInput(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[−–—]/g, "-")
      .replace(/[’‘`]/g, "'")
      .replace(/[·×]/g, "*")
      .replace(/\s+/g, " ")
      .replace(/\s*([=+\-*/(),.;:?!])\s*/g, "$1")
      .replace(/\.$/, "")
      .trim();
  }

  function isExamAnswerCorrect(userRaw, checkVal, fullSol, subject) {
    if (Engine.isEquivalentAnswer && Engine.isEquivalentAnswer(userRaw, checkVal, subject)) {
      return true;
    }
    const u = normalizeExamInput(userRaw);
    if (!u) return false;
    const candidates = new Set();
    [checkVal, fullSol].forEach((src) => {
      if (!src) return;
      candidates.add(normalizeExamInput(src));
      String(src)
        .split(/\s*\/\s*|\s*\|\s*|\s+o\s+/i)
        .forEach((p) => {
          const clean = normalizeExamInput(p.replace(/\(.*?\)/g, ""));
          if (clean) candidates.add(clean);
        });
    });
    return candidates.has(u);
  }

  function awardExamXp(exId, block, xpAmount) {
    const wasDone = Boolean(appState.completedExamItems[exId]);
    appState.completedExamItems[exId] = true;
    if (!wasDone) {
      appState.totalPoints += xpAmount;
      appState.streak += 1;
      if (appState.streak > appState.bestStreak) appState.bestStreak = appState.streak;
      showXpToast(xpAmount);
      Engine.playTone("correct", appState.soundEnabled);

      const blockDone = (block.items || []).every((_, i) => Boolean(appState.completedExamItems[`${block.id}-${i}`]));
      if (blockDone) {
        appState.totalPoints += 200;
        Engine.playTone("win", appState.soundEnabled);
        Engine.launchConfetti(32);
        setTimeout(() => showXpToast(200), 650);
      }
    }
    saveProgress();
    updateHUD();
  }

  function openExamBatteryScreen() {
    appState.examActiveBlock = "all";
    appState.examSearchQuery = "";
    appState.examOnlyPending = false;
    appState.examShowAllSols = false;
    const sEl = document.getElementById("examBatterySearch");
    if (sEl) sEl.value = "";
    const pEl = document.getElementById("examBatteryOnlyPending");
    if (pEl) pEl.checked = false;

    renderExamBatteryContent();
    showScreen("screen-exam-battery");
  }

  function renderExamBatteryContent() {
    const ds = getActiveDataset();
    const blocks = Array.isArray(ds.examBlocks) ? ds.examBlocks : [];
    const totalEx = blocks.reduce((acc, b) => acc + (b.items ? b.items.length : 0), 0);
    let doneEx = 0;
    blocks.forEach((b) => {
      (b.items || []).forEach((_, i) => {
        if (appState.completedExamItems[`${b.id}-${i}`]) doneEx++;
      });
    });

    document.getElementById("examBatteryTitle").textContent =
      `Modelo de Examen — ${ds.meta.subjectLabel} (${ds.meta.courseLabel})`;
    document.getElementById("examBatterySub").textContent =
      `${blocks.length} bloques de 10 actividades (${totalEx} ejercicios) · ${ds.meta.normativa || "Currículo LOMLOE Andalucía"}`;
    document.getElementById("examSheetBannerTitle").textContent =
      `Modelo de Examen y Batería de Actividades · ${ds.meta.subjectLabel} (${ds.meta.courseLabel})`;
    document.getElementById("examSheetBannerProgress").textContent = `${doneEx} / ${totalEx} completados`;
    document.getElementById("examSheetBannerCourse").textContent = ds.meta.courseLabel;
    setTopProgress(true, doneEx, totalEx);

    const pillsWrap = document.getElementById("examBatteryBlockPills");
    pillsWrap.innerHTML =
      `<button type="button" class="exam-pill-btn ${appState.examActiveBlock === "all" ? "active" : ""}" data-exam-block="all">Todos (${totalEx})</button>` +
      blocks.map((b, idx) => `
        <button type="button" class="exam-pill-btn ${appState.examActiveBlock === b.id ? "active" : ""}" data-exam-block="${Engine.escapeHtml(b.id)}">
          B${idx + 1}: ${Engine.escapeHtml(b.title.replace(/^Bloque \d+\.\s*|^Block \d+\.\s*/i, "").slice(0, 26))}
        </button>
      `).join("");

    pillsWrap.querySelectorAll("[data-exam-block]").forEach((btn) => {
      btn.addEventListener("click", () => {
        Engine.playTone("click", appState.soundEnabled);
        appState.examActiveBlock = btn.dataset.examBlock;
        renderExamBatteryContent();
      });
    });

    const toggleAllBtn = document.getElementById("btnExamToggleAllSols");
    if (toggleAllBtn) {
      toggleAllBtn.textContent = appState.examShowAllSols
        ? "🙈 Ocultar todas las soluciones"
        : "👁️ Mostrar todas las soluciones";
    }

    const qFilter = appState.examSearchQuery.trim().toLowerCase();
    const isEnglish = ds.meta.subject === "ingles";
    const container = document.getElementById("examBatteryContainer");
    container.innerHTML = "";

    let renderedCount = 0;
    blocks
      .filter((b) => appState.examActiveBlock === "all" || b.id === appState.examActiveBlock)
      .forEach((block) => {
        const matched = (block.items || [])
          .map((item, idx) => ({ item, idx, exId: `${block.id}-${idx}` }))
          .filter(({ item, exId }) => {
            if (appState.examOnlyPending && appState.completedExamItems[exId]) return false;
            if (!qFilter) return true;
            return `${item.q} ${item.sol} ${item.exp || ""}`.toLowerCase().includes(qFilter);
          });

        if (!matched.length) return;
        renderedCount += matched.length;

        const blockDoneCount = (block.items || []).filter((_, i) => appState.completedExamItems[`${block.id}-${i}`]).length;
        const sec = document.createElement("section");
        sec.className = "exam-block-card";
        sec.innerHTML = `
          <div class="exam-block-header">
            <div>
              <h3>${Engine.escapeHtml(block.title)}</h3>
              <p>${Engine.escapeHtml(block.instructions || "")}</p>
            </div>
            <span class="topic-badge ${blockDoneCount === block.items.length ? "done" : ""}">${blockDoneCount} / ${block.items.length} hechos</span>
          </div>
          <div class="exam-items-list"></div>
        `;

        const listEl = sec.querySelector(".exam-items-list");
        matched.forEach(({ item, idx, exId }) => {
          const isDone = Boolean(appState.completedExamItems[exId]);
          const card = document.createElement("div");
          card.className = "exam-item-card" + (isDone ? " is-done" : "");
          card.innerHTML = `
            <div class="exam-item-top">
              <span class="exam-item-num">${idx + 1}</span>
              <p class="exam-item-q">${Engine.escapeHtml(item.q)}</p>
            </div>
            <div class="exam-item-actions no-print">
              ${item.check ? `
                <form class="exam-check-form">
                  <input type="text" class="exam-check-input" placeholder="Escribe tu respuesta…" aria-label="Respuesta ejercicio ${idx + 1}" />
                  <button type="submit" class="btn-3d btn-green" style="padding:6px 12px; font-size:0.82rem;">Comprobar</button>
                  <span class="exam-check-fb" style="display:none;"></span>
                </form>
              ` : ""}
              ${isEnglish ? `<button type="button" class="hud-btn exam-speak-btn" title="Escuchar en inglés (en-GB)">🔊</button>` : ""}
              <button type="button" class="hud-btn exam-sol-btn">${appState.examShowAllSols ? "🙈 Ocultar solución" : "👁️ Ver solución"}</button>
              <label class="exam-done-label">
                <input type="checkbox" class="exam-done-cb" ${isDone ? "checked" : ""} />
                <span>Hecho</span>
              </label>
            </div>
            <div class="exam-sol-box ${appState.examShowAllSols ? "" : "hidden"}">
              <div class="exam-sol-ans">✅ Solución: ${Engine.escapeHtml(item.sol)}</div>
              ${item.exp ? `<div class="exam-sol-exp">💡 <strong>Paso a paso:</strong> ${Engine.escapeHtml(item.exp)}</div>` : ""}
            </div>
          `;

          const solBtn = card.querySelector(".exam-sol-btn");
          const solBox = card.querySelector(".exam-sol-box");
          solBtn.addEventListener("click", () => {
            const hidden = solBox.classList.toggle("hidden");
            solBtn.textContent = hidden ? "👁️ Ver solución" : "🙈 Ocultar solución";
          });

          const speakBtn = card.querySelector(".exam-speak-btn");
          if (speakBtn) {
            speakBtn.addEventListener("click", () => {
              const clean = String(item.q).replace(/_{2,}/g, " blank ").replace(/→.*$/, "").trim();
              Engine.speakText(clean, "en-GB", 0.94);
            });
          }

          const doneCb = card.querySelector(".exam-done-cb");
          doneCb.addEventListener("change", () => {
            if (doneCb.checked) {
              awardExamXp(exId, block, 25);
              card.classList.add("is-done");
            } else {
              delete appState.completedExamItems[exId];
              saveProgress();
              card.classList.remove("is-done");
              updateHUD();
            }
            renderExamBatteryContent();
          });

          const checkForm = card.querySelector(".exam-check-form");
          if (checkForm) {
            checkForm.addEventListener("submit", (e) => {
              e.preventDefault();
              const inp = checkForm.querySelector(".exam-check-input");
              const fb = checkForm.querySelector(".exam-check-fb");
              const ok = isExamAnswerCorrect(inp.value, item.check, item.sol, ds.meta.subject);
              fb.style.display = "inline-block";
              if (ok) {
                fb.className = "exam-check-fb ok";
                fb.textContent = "✓ ¡Correcto! +50 XP";
                awardExamXp(exId, block, 50);
                card.classList.add("is-done");
                doneCb.checked = true;
              } else {
                fb.className = "exam-check-fb ko";
                fb.textContent = "✗ Revisa o pulsa «Ver solución»";
                appState.streak = 0;
                Engine.playTone("wrong", appState.soundEnabled);
                saveProgress();
                updateHUD();
              }
            });
          }

          listEl.appendChild(card);
        });

        container.appendChild(sec);
      });

    if (!renderedCount) {
      container.innerHTML = `<div class="quiz-card" style="text-align:center; color:var(--text-muted);">No hay ejercicios que coincidan con el filtro actual. Prueba a limpiar el buscador o desactivar «Solo pendientes».</div>`;
    }
  }

  function init() {
    loadProgress();
    bindEvents();
    renderHomeForDataset();
    setTopProgress(false);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
