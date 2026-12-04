/**
 * ============================================================================
 * CERODUDAS · ADAPTADOR DE NIVELES SUPERIORES (3.º ESO, 4.º ESO y 1.º BACH.)
 * ============================================================================
 * Registra los 9 módulos de window.SUPERIOR_DATA dentro de window.AULA_DATA
 * con 100 % de compatibilidad nativa con el motor de 16 mecánicas (js/engine.js),
 * el modal «📖 Apuntes del Tema», el Modo Infinito y la pantalla de
 * «📝 Modelo de Examen y Batería de Actividades».
 *
 * Compatible 100 % con file:// (sin fetch).
 */
(function () {
  "use strict";

  window.AULA_DATA = window.AULA_DATA || {};
  const superior = window.SUPERIOR_DATA || {};

  function cloneSafe(obj) {
    try {
      return JSON.parse(JSON.stringify(obj));
    } catch (_) {
      return {};
    }
  }

  function extractVocabPairs(mod) {
    const categories = [];
    (mod.notes || []).forEach((note, idx) => {
      const items = [];
      (note.sections || []).forEach((sec) => {
        if (sec.table && Array.isArray(sec.table.rows)) {
          sec.table.rows.forEach((row) => {
            if (row && row.length >= 2) {
              const term = String(row[0] || "").trim();
              const def = String(row[1] || "").trim();
              if (term && def && term.length <= 65 && def.length <= 160) {
                items.push({ en: term, es: def, icon: note.icon || "📘" });
              }
            }
          });
        }
      });

      if (items.length < 4) {
        const block = (mod.examBlocks || [])[idx];
        if (block && Array.isArray(block.items)) {
          block.items.slice(0, 6).forEach((it) => {
            const shortQ = String(it.q || "").replace(/\s+/g, " ").trim();
            const shortSol = String(it.sol || "").trim();
            if (shortQ && shortSol) {
              items.push({
                en: shortQ.length > 72 ? shortQ.slice(0, 69) + "…" : shortQ,
                es: shortSol.length > 90 ? shortSol.slice(0, 87) + "…" : shortSol,
                icon: note.icon || "📝"
              });
            }
          });
        }
      }

      if (items.length) {
        categories.push({
          id: `${mod.meta.key}-cat-${idx + 1}`,
          title: note.title.replace(/^\d+\.\s*/, ""),
          esTitle: `${mod.meta.courseLabel} · Bloque ${idx + 1}`,
          fromPdf: true,
          icon: note.icon || "📘",
          desc: note.summary,
          items: items.slice(0, 10)
        });
      }
    });
    return categories;
  }

  function buildTopicQuestions(mod, topicIdx) {
    const blocks = mod.examBlocks || [];
    const block = blocks[topicIdx] || blocks[0];
    if (!block || !block.items || !block.items.length) return [];

    const allSols = blocks
      .flatMap((b) => (b.items || []).map((it) => String(it.sol || "").trim()))
      .filter((s) => s.length > 0 && s.length <= 80);

    return block.items.slice(0, 6).map((it, i) => {
      const correctStr = String(it.check || it.sol || "").trim();
      const distractors = [];
      for (let j = 0; j < allSols.length && distractors.length < 3; j++) {
        const cand = allSols[(i * 3 + j + 1) % allSols.length];
        if (cand && cand !== correctStr && cand !== it.sol && !distractors.includes(cand)) {
          distractors.push(cand);
        }
      }
      while (distractors.length < 3) {
        distractors.push(`Opción alternativa ${distractors.length + 1}`);
      }
      return {
        sentence: it.q,
        keyword: block.title,
        options: [correctStr].concat(distractors.slice(0, 3)),
        correct: 0,
        base: correctStr,
        ruleTitle: block.title,
        explanation: `Solución: ${it.sol}. ${it.exp || ""}`
      };
    });
  }

  function buildEngineBanks(mod, baseDataset) {
    const banks = baseDataset && baseDataset.engineBanks ? cloneSafe(baseDataset.engineBanks) : {};
    const sprintItems = [];
    const builderItems = [];
    const halves = [];

    (mod.examBlocks || []).forEach((b) => {
      (b.items || []).forEach((it) => {
        if (it.check) {
          sprintItems.push({
            base: it.q.length > 90 ? it.q.slice(0, 87) + "…" : it.q,
            promptLabel: b.title,
            answer: String(it.check),
            note: `${it.sol}. ${it.exp || ""}`
          });
          builderItems.push({
            kindLabel: b.title,
            base: it.q.length > 90 ? it.q.slice(0, 87) + "…" : it.q,
            targetType: "Escribe la respuesta correcta",
            answer: String(it.check),
            note: `${it.sol}. ${it.exp || ""}`
          });
        }
        if (it.q.length <= 85 && it.sol.length <= 85) {
          halves.push({ left: it.q, right: it.sol });
        }
      });
    });

    if (mod.meta.subject !== "ingles") {
      if (sprintItems.length >= 4) banks.sprintItems = sprintItems.slice(0, 20);
      if (builderItems.length >= 4) banks.builderItems = builderItems.slice(0, 20);
      if (halves.length >= 6) {
        banks.halvesSets = banks.halvesSets || {};
        banks.halvesSets.default = halves.slice(0, 12);
      }
    }

    const customGaps = [];
    (mod.notes || []).forEach((note) => {
      if (Array.isArray(note.questions) && note.questions.length) {
        note.questions.forEach((q) => {
          const ans = Array.isArray(q.options) ? q.options[q.correct || 0] : q.base;
          if (q.sentence && ans) {
            customGaps.push({
              topicId: note.id,
              sentence: q.sentence,
              answer: ans,
              accepts: q.accepts || [],
              base: q.base || ans,
              keyword: q.keyword || note.title,
              rule: q.explanation || q.ruleTitle || ""
            });
          }
        });
      }
    });
    if (customGaps.length) {
      banks.gapFillItems = (Array.isArray(banks.gapFillItems) ? banks.gapFillItems : []).concat(customGaps);
    }

    return banks;
  }

  Object.keys(superior).forEach((key) => {
    const mod = superior[key];
    if (!mod || !mod.meta) return;

    const subject = mod.meta.subject;
    const baseKey = `2-eso-${subject}`;
    const baseDs = window.AULA_DATA[baseKey] || window.AULA_DATA["2-eso-ingles"];
    const baseLabels = baseDs && baseDs.meta && baseDs.meta.labels ? cloneSafe(baseDs.meta.labels) : {};
    if (subject === "ingles" && baseLabels.mechanics) {
      baseLabels.mechanics["comp-sup-builder"] = {
        label: "9. Grammar Builder",
        icon: "📏",
        desc: "Escribe la forma correcta"
      };
      baseLabels.mechanics["modal-scenarios"] = {
        label: "10. Context Scenarios",
        icon: "🚦",
        desc: "Elige según el contexto"
      };
    }

    const totalEx = (mod.examBlocks || []).reduce((acc, b) => acc + (b.items ? b.items.length : 0), 0);
    const totalNotes = (mod.notes || []).length;
    const blockNames = (mod.notes || []).map((n) => n.title.replace(/^\d+\.\s*/, "").slice(0, 24));

    const labels = Object.assign({}, baseLabels, {
      block1Name:
        subject === "matematicas"
          ? "Temas y Práctica Interactiva"
          : subject === "lengua"
          ? "Lengua, Sintaxis y Literatura"
          : "Grammar & Use of English",
      block1Sub: `${totalNotes} temas completos LOMLOE + 10 mecánicas interactivas`,
      block1Tags: blockNames.slice(0, 4),
      block1MenuTitle: `Temas de ${mod.meta.subjectLabel} (${mod.meta.courseLabel})`,
      block1MenuSub: `Repasa los ${totalNotes} bloques completos de apuntes LOMLOE Andalucía o entrena con las 10 mecánicas interactivas.`,
      block2Name:
        subject === "matematicas"
          ? "Arena de Fórmulas y Conceptos"
          : subject === "lengua"
          ? "Arena de Léxico y Literatura"
          : "Vocabulary & Expressions Arena",
      block2Sub: `Conceptos clave de ${mod.meta.courseLabel} en 6 minijuegos`,
      block2MenuTitle: `Arena de Conceptos — ${mod.meta.subjectLabel} (${mod.meta.courseLabel})`,
      block2MenuSub: `Practica las tablas y conceptos esenciales de ${mod.meta.courseLabel} con Memory 3D, Drag & Drop, Ahorcado y Audio.`,
      infiniteName: "Modo Infinito",
      infiniteSub: `Alterna los 16 juegos de ${mod.meta.subjectLabel} (${mod.meta.courseLabel}) sin repetir`
    });

    const grammarTopics = (mod.notes || []).map((note, idx) => ({
      id: note.id,
      title: note.title,
      shortDesc: note.summary,
      icon: note.icon || "📘",
      studyNotes: {
        summary: note.summary,
        sections: note.sections || [],
        tables: [],
        examAlerts: note.alerts || []
      },
      questions: Array.isArray(note.questions) && note.questions.length
        ? note.questions
        : buildTopicQuestions(mod, idx),
      timeExpressions: Array.isArray(note.timeExpressions) ? note.timeExpressions : []
    }));

    const vocabCats = extractVocabPairs(mod);

    window.AULA_DATA[key] = {
      meta: {
        key: mod.meta.key,
        course: mod.meta.course,
        courseLabel: mod.meta.courseLabel,
        subject: mod.meta.subject,
        subjectLabel: mod.meta.subjectLabel,
        langCode: mod.meta.langCode || (subject === "ingles" ? "en-GB" : "es-ES"),
        normativa: mod.meta.normativa,
        pdfApuntes: mod.meta.pdfApuntes,
        pdfExamen: mod.meta.pdfExamen,
        isSuperior: true,
        heroBadge: `${subject === "matematicas" ? "📐" : subject === "lengua" ? "🇪🇸" : "🇬🇧"} ${mod.meta.courseLabel.toUpperCase()} · ${mod.meta.subjectLabel.toUpperCase()} · ${totalEx} ACTIVIDADES LOMLOE`,
        heroTitle: `${mod.meta.subjectLabel} de ${mod.meta.courseLabel}: Apuntes completos y ${totalEx} retos`,
        heroDesc: `${mod.meta.subtitle} Incluye manual teórico íntegro, batería oficial de examen en bloques de 10 y sistema XP.`,
        labels
      },
      grammarTopics,
      examBlocks: mod.examBlocks || [],
      vocabularyCategories: vocabCats.length
        ? vocabCats
        : baseDs && baseDs.vocabularyCategories
        ? cloneSafe(baseDs.vocabularyCategories).slice(0, 3)
        : [],
      engineBanks: buildEngineBanks(mod, baseDs)
    };
  });
})();
