/**
 * ============================================================================
 * CERODUDAS · MOTOR COMÚN DE LOS 16 MINIJUEGOS (js/engine.js)
 * ============================================================================
 * Motor unificado y adaptable para 1.º ESO y 2.º ESO en Inglés y Lengua
 * Castellana. Gestiona:
 *  - Generación dinámica + sistema anti-repetición por hash (dataset + reto).
 *  - Audio sintetizado (Web Audio API), locución (Web Speech API) y confeti.
 *  - Renderizado interactivo de las 16 mecánicas jugables (10 de gramática/lengua
 *    + 6 de vocabulario/léxico).
 */
(function () {
  "use strict";

  const GRAMMAR_IDS = [
    "gap-fill",
    "multiple-choice",
    "sentence-scramble",
    "spot-mistake",
    "true-false",
    "match-halves",
    "verb-sprint",
    "time-expression",
    "comp-sup-builder",
    "modal-scenarios"
  ];

  const VOCAB_IDS = [
    "memory-cards",
    "drag-drop",
    "odd-one-out",
    "hangman",
    "word-scramble",
    "listening-challenge"
  ];

  let audioCtx = null;
  let activeSprintTimer = null;

  /* ==========================================================================
     UTILIDADES GENERALES
     ========================================================================== */
  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function pickRandom(arr) {
    if (!arr || !arr.length) return null;
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function stripAccents(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function normalizeAnswer(str, preservePunctuation) {
    let out = String(str || "")
      .toLowerCase()
      .trim()
      .replace(/[’\x60]/g, "'")
      .replace(/\s+/g, " ");
    if (!preservePunctuation) {
      out = out.replace(/[¡!¿?.,;:]/g, "");
    }
    return out;
  }

  function normalizeMath(str) {
    let s = String(str || "")
      .toLowerCase()
      .trim()
      .replace(/[−–—]/g, "-")
      .replace(/,/g, ".")
      .replace(/±|\+\/-/g, "±")
      .replace(/⁻/g, "^-")
      .replace(/⁰/g, "^0")
      .replace(/¹/g, "^1")
      .replace(/²/g, "^2")
      .replace(/³/g, "^3")
      .replace(/⁴/g, "^4")
      .replace(/⁵/g, "^5")
      .replace(/⁶/g, "^6")
      .replace(/⁷/g, "^7")
      .replace(/⁸/g, "^8")
      .replace(/⁹/g, "^9")
      .replace(/\^\^/g, "^")
      .replace(/[×·]/g, "*")
      .replace(/÷/g, "/")
      .replace(/(\d)\s*x\s*(10\b)/g, "$1*$2")
      .replace(/\s+/g, "");

    // Quitar prefijo opcional "x=", "y=", "Δ=" si solo se pide el valor
    s = s.replace(/^(?:x|y|a|b|h|k|Δ|delta)=/i, "");
    return s;
  }

  function isEquivalentAnswer(userRaw, expectedRaw, subject, accepts, forcePunct) {
    const candidates = Array.isArray(accepts) && accepts.length
      ? [expectedRaw].concat(accepts)
      : [expectedRaw];

    for (let i = 0; i < candidates.length; i++) {
      const exp = String(candidates[i] || "");
      const preservePunct = Boolean(forcePunct) || /[,;:]$/.test(exp.trim());
      const a = normalizeAnswer(userRaw, preservePunct);
      const b = normalizeAnswer(exp, preservePunct);
      if (!a || !b) continue;
      if (a === b) return true;

      if (subject === "matematicas") {
        const ma = normalizeMath(userRaw);
        const mb = normalizeMath(exp);
        if (ma && mb) {
          if (ma === mb) return true;
          if (ma.replace(/^\+/, "") === mb.replace(/^\+/, "")) return true;
        }
      }

      // En Inglés aceptamos equivalencias de contracciones estándar
      if (subject === "ingles") {
        const expand = (s) => s
          .replace(/\bdon't\b/g, "do not")
          .replace(/\bdoesn't\b/g, "does not")
          .replace(/\bdidn't\b/g, "did not")
          .replace(/\bwon't\b/g, "will not")
          .replace(/\bcan't\b/g, "cannot")
          .replace(/\bcouldn't\b/g, "could not")
          .replace(/\bmustn't\b/g, "must not")
          .replace(/\bshouldn't\b/g, "should not")
          .replace(/\bisn't\b/g, "is not")
          .replace(/\baren't\b/g, "are not")
          .replace(/\bwasn't\b/g, "was not")
          .replace(/\bweren't\b/g, "were not")
          .replace(/\bhaven't\b/g, "have not")
          .replace(/\bhasn't\b/g, "has not")
          .replace(/\bi'm\b/g, "i am")
          .replace(/'ll\b/g, " will");
        if (expand(a) === expand(b)) return true;
      }
    }

    // En Lengua Castellana respetamos tildes y signos de puntuación cuando forman parte de la corrección
    return false;
  }

  function getActivityCatalog(dataset) {
    const map = (dataset && dataset.meta && dataset.meta.labels && dataset.meta.labels.mechanics) || {};
    const buildList = (ids) => ids.map((id, idx) => {
      const custom = map[id] || {};
      return {
        id,
        label: custom.label || `${idx + 1}. ${id}`,
        icon: custom.icon || "🎮",
        desc: custom.desc || ""
      };
    });
    return {
      grammar: buildList(GRAMMAR_IDS),
      vocab: buildList(VOCAB_IDS)
    };
  }

  function getMechanicMeta(dataset, mechanicId) {
    const cat = getActivityCatalog(dataset);
    return cat.grammar.concat(cat.vocab).find((m) => m.id === mechanicId) || {
      id: mechanicId,
      label: mechanicId,
      icon: "🎮",
      desc: ""
    };
  }

  function getAllVocabItems(dataset) {
    const list = [];
    (dataset.vocabularyCategories || []).forEach((cat) => {
      (cat.items || []).forEach((item) => {
        list.push({
          en: item.en,
          es: item.es,
          icon: item.icon,
          categoryId: cat.id,
          categoryTitle: cat.title
        });
      });
    });
    return list;
  }

  /* ==========================================================================
     AUDIO SINTETIZADO (WEB AUDIO API), VOZ (SPEECH API) Y CONFETI
     ========================================================================== */
  function playTone(type, soundEnabled) {
    if (!soundEnabled) return;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      if (!audioCtx) audioCtx = new AudioContextClass();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const now = audioCtx.currentTime;

      const makeNote = (freq, start, duration, wave, gainVal) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = wave || "sine";
        osc.frequency.setValueAtTime(freq, now + start);
        gain.gain.setValueAtTime(0.001, now + start);
        gain.gain.exponentialRampToValueAtTime(gainVal || 0.12, now + start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + start + duration);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + start);
        osc.stop(now + start + duration + 0.02);
      };

      if (type === "correct") {
        makeNote(523.25, 0, 0.12, "triangle", 0.14);
        makeNote(659.25, 0.09, 0.14, "triangle", 0.14);
        makeNote(783.99, 0.18, 0.22, "triangle", 0.15);
      } else if (type === "wrong") {
        makeNote(220, 0, 0.16, "sawtooth", 0.09);
        makeNote(175, 0.14, 0.24, "sawtooth", 0.09);
      } else if (type === "win") {
        makeNote(523.25, 0, 0.12, "triangle", 0.14);
        makeNote(659.25, 0.1, 0.12, "triangle", 0.14);
        makeNote(783.99, 0.2, 0.14, "triangle", 0.14);
        makeNote(1046.5, 0.32, 0.35, "triangle", 0.16);
      } else if (type === "click") {
        makeNote(420, 0, 0.05, "sine", 0.06);
      }
    } catch (e) {
      /* Silencioso en entornos sin Web Audio */
    }
  }

  function speakText(text, langCode, rate) {
    try {
      if (!("speechSynthesis" in window)) return false;
      window.speechSynthesis.cancel();
      const targetLang = langCode || "en-GB";
      const prefix = targetLang.slice(0, 2).toLowerCase();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = targetLang;
      utter.rate = rate || 0.94;
      utter.pitch = 1.0;

      const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
      const preferred =
        voices.find((v) => v.lang && v.lang.toLowerCase() === targetLang.toLowerCase()) ||
        voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(prefix));
      if (preferred) utter.voice = preferred;

      window.speechSynthesis.speak(utter);
      return true;
    } catch (e) {
      return false;
    }
  }

  function launchConfetti(count) {
    const colors = ["#58cc02", "#1cb0f6", "#ff9600", "#7c3aed", "#ff4b4b", "#facc15"];
    const total = count || 28;
    for (let i = 0; i < total; i++) {
      const piece = document.createElement("div");
      piece.className = "confetti-piece";
      piece.style.left = (Math.random() * 96 + 2) + "vw";
      piece.style.background = colors[i % colors.length];
      piece.style.setProperty("--dx", (Math.random() * 180 - 90).toFixed(0) + "px");
      piece.style.setProperty("--dur", (0.9 + Math.random() * 0.85).toFixed(2) + "s");
      document.body.appendChild(piece);
      setTimeout(() => piece.remove(), 1900);
    }
  }

  function clearActiveTimers() {
    if (activeSprintTimer) {
      clearInterval(activeSprintTimer);
      activeSprintTimer = null;
    }
  }

  /* ==========================================================================
     GENERADORES DINÁMICOS DE GRAMÁTICA (INGLÉS 1.º/2.º ESO Y LENGUA)
     ========================================================================== */
  function generateEnglishDynamicFrame(dataset, topicId) {
    const banks = dataset.engineBanks || {};
    const subj = pickRandom(banks.subjects);
    const verb = pickRandom(banks.verbs);
    const chosenTopic = topicId || pickRandom(dataset.grammarTopics).id;

    // 1.º ESO específicos (Unit 1: To be, Have got y There is / There are)
    if (chosenTopic === "unit1-tobe-havegot-thereis" || chosenTopic === "to-be-have-got") {
      const roll = Math.random();
      if (roll < 0.34) {
        const ans = subj.is3s ? "has got" : "have got";
        const wrong = subj.is3s ? "have got" : "has got";
        return {
          topicId: chosenTopic,
          sentence: `${subj.text} ___ a new blue backpack.`,
          fullSentence: `${subj.text} ${ans} a new blue backpack.`,
          answer: ans,
          base: "have got",
          keyword: "posesión",
          options: [ans, wrong, `${subj.bePres} got`, "got"],
          wrongSample: `${subj.text} ${wrong} a new blue backpack.`,
          badToken: wrong.split(" ")[0],
          badIndex: subj.text.split(" ").length,
          fixToken: ans.split(" ")[0],
          rule: `Con '${subj.text}' usamos '${ans}' para expresar posesión.`
        };
      }
      if (roll < 0.67) {
        const ages = ["12 years old", "13 years old", "very happy", "from Spain", "in 1º ESO"];
        const comp = pickRandom(ages);
        const ans = subj.bePres;
        const wrong = ans === "is" ? "are" : "is";
        return {
          topicId: chosenTopic,
          sentence: `${subj.text} ___ ${comp}.`,
          fullSentence: `${subj.text} ${ans} ${comp}.`,
          answer: ans,
          base: "be",
          keyword: "verbo to be",
          options: [ans, wrong, "has", "do"],
          wrongSample: `${subj.text} ${wrong} ${comp}.`,
          badToken: wrong,
          badIndex: subj.text.split(" ").length,
          fixToken: ans,
          rule: `Con '${subj.text}' el presente de 'to be' es '${ans}'.`
        };
      }
      const nObj = pickRandom(banks.quantifierNouns);
      const isNeg = Math.random() < 0.5;
      if (isNeg) {
        const beNeg = nObj.countable ? "aren't" : "isn't";
        return {
          topicId: chosenTopic,
          sentence: `There ${beNeg} ___ ${nObj.noun} in the kitchen.`,
          fullSentence: `There ${beNeg} any ${nObj.noun} in the kitchen.`,
          answer: "any",
          base: "some / any",
          keyword: "negativa",
          options: ["any", "some", "a", "an"],
          wrongSample: `There ${beNeg} some ${nObj.noun} in the kitchen.`,
          badToken: "some",
          badIndex: 2,
          fixToken: "any",
          rule: "En oraciones negativas usamos 'any', nunca 'some'."
        };
      }
      const bePos = nObj.countable ? "are" : "is";
      return {
        topicId: chosenTopic,
        sentence: `There ${bePos} ___ ${nObj.noun} on the table.`,
        fullSentence: `There ${bePos} some ${nObj.noun} on the table.`,
        answer: "some",
        base: "some / any",
        keyword: "afirmativa",
        options: ["some", "any", "a", "an"],
        wrongSample: `There ${bePos} any ${nObj.noun} on the table.`,
        badToken: "any",
        badIndex: 2,
        fixToken: "some",
        rule: "En afirmativa con plural o incontables usamos 'some'."
      };
    }

    // Present Simple / Continuous (1.º y 2.º ESO)
    if (
      chosenTopic === "present-simple-continuous" ||
      chosenTopic === "unit2-present-simple-continuous" ||
      chosenTopic === "present-simple-1eso" ||
      chosenTopic === "present-continuous-1eso"
    ) {
      const forceCont = chosenTopic === "present-continuous-1eso";
      const forceSimp = chosenTopic === "present-simple-1eso";
      const isCont = forceCont ? true : (forceSimp ? false : Math.random() < 0.5);
      if (isCont) {
        const marker = pickRandom(banks.pcMarkers);
        const ans = `${subj.bePres} ${verb.ing}`;
        const wrongVerb = subj.is3s ? verb.third : verb.base;
        return {
          topicId: chosenTopic,
          sentence: `Look! ${subj.text} ___ ${verb.obj} ${marker}.`,
          fullSentence: `Look! ${subj.text} ${ans} ${verb.obj} ${marker}.`,
          answer: ans,
          base: verb.base,
          keyword: `Look! / ${marker}`,
          options: [ans, wrongVerb, `${subj.bePast} ${verb.ing}`, verb.ing],
          wrongSample: `Look! ${subj.text} ${wrongVerb} ${verb.obj} ${marker}.`,
          badToken: wrongVerb,
          badIndex: 1 + subj.text.split(" ").length,
          fixToken: ans,
          rule: `'Look!' y '${marker}' piden Present Continuous (${subj.bePres} + ${verb.ing}).`
        };
      }
      const marker = pickRandom(banks.psMarkers);
      const ans = subj.is3s ? verb.third : verb.base;
      const wrong = subj.is3s ? verb.base : verb.third;
      const sentence = marker === "every weekend" || marker === "every day" || marker === "on Mondays"
        ? `${subj.text} ___ ${verb.obj} ${marker}.`
        : `${subj.text} ${marker} ___ ${verb.obj}.`;
      const fullSentence = sentence.replace("___", ans);
      const wrongSample = sentence.replace("___", wrong);
      const beforeGap = sentence.split("___")[0].trim();
      const badIdx = beforeGap ? beforeGap.split(/\s+/).length : 0;
      return {
        topicId: chosenTopic,
        sentence,
        fullSentence,
        answer: ans,
        base: verb.base,
        keyword: `${marker} (rutina)`,
        options: [ans, `${subj.bePres} ${verb.ing}`, wrong, verb.past],
        wrongSample,
        badToken: wrong,
        badIndex: badIdx,
        fixToken: ans,
        rule: `'${marker}' indica rutina -> Present Simple. Con '${subj.text}' va '${ans}'.`
      };
    }

    // Past Simple / Continuous
    if (
      chosenTopic === "past-simple-continuous" ||
      chosenTopic === "unit4-past-simple-vocab" ||
      chosenTopic === "past-simple-1eso"
    ) {
      const isContinuous = chosenTopic === "past-simple-continuous" && Math.random() < 0.5;
      if (isContinuous) {
        const inter = pickRandom(banks.interruptions);
        const ans = `${subj.bePast} ${verb.ing}`;
        const wrongBe = subj.bePast === "was" ? "were" : "was";
        return {
          topicId: chosenTopic,
          sentence: `${subj.text} ___ ${verb.obj} ${inter}.`,
          fullSentence: `${subj.text} ${ans} ${verb.obj} ${inter}.`,
          answer: ans,
          base: verb.base,
          keyword: "acción en progreso + when",
          options: [ans, verb.past, `${wrongBe} ${verb.ing}`, `${subj.bePres} ${verb.ing}`],
          wrongSample: `${subj.text} ${wrongBe} ${verb.ing} ${verb.obj} ${inter}.`,
          badToken: wrongBe,
          badIndex: subj.text.split(" ").length,
          fixToken: subj.bePast,
          rule: `Acción larga en pasado antes de 'when' -> Past Continuous (${subj.bePast} ${verb.ing}).`
        };
      }
      const marker = pickRandom(banks.pastMarkers);
      const isNeg = Math.random() < 0.4;
      if (isNeg) {
        const ans = `didn't ${verb.base}`;
        return {
          topicId: chosenTopic,
          sentence: `${subj.text} ___ ${verb.obj} ${marker}.`,
          fullSentence: `${subj.text} ${ans} ${verb.obj} ${marker}.`,
          answer: ans,
          base: `not ${verb.base}`,
          keyword: `${marker} (negativa)`,
          options: [ans, `didn't ${verb.past}`, `${subj.negDo} ${verb.base}`, `${subj.bePast}n't ${verb.ing}`],
          wrongSample: `${subj.text} didn't ${verb.past} ${verb.obj} ${marker}.`,
          badToken: verb.past,
          badIndex: subj.text.split(" ").length + 1,
          fixToken: verb.base,
          rule: `Tras 'didn't', el verbo SIEMPRE vuelve al infinitivo: didn't ${verb.base}.`
        };
      }
      const ans = verb.past;
      const wrongBase = verb.base === verb.past ? `${verb.base}ed` : verb.base;
      return {
        topicId: chosenTopic,
        sentence: `${subj.text} ___ ${verb.obj} ${marker}.`,
        fullSentence: `${subj.text} ${ans} ${verb.obj} ${marker}.`,
        answer: ans,
        base: verb.base,
        keyword: `${marker} (pasado)`,
        options: [ans, wrongBase, `${subj.bePast} ${verb.ing}`, verb.ing],
        wrongSample: `${subj.text} ${wrongBase} ${verb.obj} ${marker}.`,
        badToken: wrongBase,
        badIndex: subj.text.split(" ").length,
        fixToken: ans,
        rule: `'${marker}' indica pasado terminado -> Past Simple: ${ans}.`
      };
    }

    if (chosenTopic === "future-will-going-to") {
      const isPlan = Math.random() < 0.5;
      if (isPlan) {
        const ans = `${subj.bePres} going to ${verb.base}`;
        return {
          topicId: chosenTopic,
          sentence: `It's all planned! ${subj.text} ___ ${verb.obj} tomorrow.`,
          fullSentence: `It's all planned! ${subj.text} ${ans} ${verb.obj} tomorrow.`,
          answer: ans,
          base: verb.base,
          keyword: "plan ya decidido",
          options: [ans, `will ${verb.base}`, `going to ${verb.base}`, `${subj.bePres} ${verb.base}`],
          wrongSample: `It's all planned! ${subj.text} going to ${verb.base} ${verb.obj} tomorrow.`,
          badToken: "going",
          badIndex: 3 + subj.text.split(" ").length,
          fixToken: `${subj.bePres} going`,
          rule: `Para planes decididos usamos 'am/is/are + going to + verbo base': ${ans}.`
        };
      }
      const ans = `will ${verb.base}`;
      return {
        topicId: chosenTopic,
        sentence: `I think ${subj.text === "I" ? "we" : subj.text} ___ ${verb.obj} next year.`,
        fullSentence: `I think ${subj.text === "I" ? "we" : subj.text} ${ans} ${verb.obj} next year.`,
        answer: ans,
        base: verb.base,
        keyword: "I think (predicción)",
        options: [ans, `will ${verb.ing}`, `will to ${verb.base}`, verb.past],
        wrongSample: `I think ${subj.text === "I" ? "we" : subj.text} will ${verb.ing} ${verb.obj} next year.`,
        badToken: verb.ing,
        badIndex: 2 + (subj.text === "I" ? 1 : subj.text.split(" ").length) + 1,
        fixToken: verb.base,
        rule: `Con 'I think' usamos 'will + infinitivo sin to': ${ans}.`
      };
    }

    if (chosenTopic === "present-perfect") {
      const mode = Math.random();
      if (mode < 0.5) {
        const ans = `${subj.have} already ${verb.part}`;
        const wrongAux = subj.have === "has" ? "have" : "has";
        return {
          topicId: chosenTopic,
          sentence: `${subj.text} ___ ${verb.obj}. (already)`,
          fullSentence: `${subj.text} ${ans} ${verb.obj}.`,
          answer: ans,
          base: verb.base,
          keyword: "Present Perfect + already",
          options: [ans, `${wrongAux} already ${verb.part}`, `${subj.have} already ${verb.base}`, verb.past],
          wrongSample: `${subj.text} ${wrongAux} already ${verb.part} ${verb.obj}.`,
          badToken: wrongAux,
          badIndex: subj.text.split(" ").length,
          fixToken: subj.have,
          rule: `En Present Perfect con '${subj.text}' usamos '${subj.have}' + already + participio (${verb.part}).`
        };
      }
      const isSince = Math.random() < 0.5;
      const timeStr = isSince ? pickRandom(["2019", "Monday", "last summer"]) : pickRandom(["three years", "two weeks", "ten minutes"]);
      const ans = isSince ? "since" : "for";
      const wrong = isSince ? "for" : "since";
      return {
        topicId: chosenTopic,
        sentence: `${subj.text} ${subj.have} lived in this town ___ ${timeStr}.`,
        fullSentence: `${subj.text} ${subj.have} lived in this town ${ans} ${timeStr}.`,
        answer: ans,
        base: "for / since",
        keyword: isSince ? "inicio exacto" : "duración",
        options: [ans, wrong, "yet", "ever"],
        wrongSample: `${subj.text} ${subj.have} lived in this town ${wrong} ${timeStr}.`,
        badToken: wrong,
        badIndex: subj.text.split(" ").length + 5,
        fixToken: ans,
        rule: isSince ? `'Since' se usa con el punto de inicio (${timeStr}).` : `'For' indica duración total (${timeStr}).`
      };
    }

    if (chosenTopic === "comparatives-superlatives") {
      const adj = pickRandom(banks.compSupAdj);
      const isSup = Math.random() < 0.5;
      if (isSup) {
        const ans = adj.sup;
        const wrong = `most ${adj.base}`;
        return {
          topicId: chosenTopic,
          sentence: `That is ___ film of the whole year!`,
          fullSentence: `That is ${ans} film of the whole year!`,
          answer: ans,
          base: adj.base,
          keyword: "Superlativo",
          options: [ans, adj.comp, wrong, `the ${adj.base}er`],
          wrongSample: `That is the most ${adj.base}est film of the whole year!`,
          badToken: `${adj.base}est`,
          badIndex: 4,
          fixToken: ans.replace(/^the\s+/, ""),
          rule: adj.note
        };
      }
      const ans = adj.comp;
      return {
        topicId: chosenTopic,
        sentence: `This game is much ___ than the old one.`,
        fullSentence: `This game is much ${ans} than the old one.`,
        answer: ans,
        base: adj.base,
        keyword: "Comparativo + than",
        options: [ans, adj.sup, `more ${adj.base}er`, adj.base],
        wrongSample: `This game is much more ${adj.base}er than the old one.`,
        badToken: `${adj.base}er`,
        badIndex: 5,
        fixToken: ans,
        rule: adj.note
      };
    }

    if (chosenTopic === "quantifiers" || (chosenTopic === "unit3-quantifiers-can-prepositions" && Math.random() < 0.5)) {
      const nObj = pickRandom(banks.quantifierNouns);
      const ans = nObj.countable ? "many" : "much";
      const wrong = nObj.countable ? "much" : "many";
      return {
        topicId: chosenTopic,
        sentence: `How ___ ${nObj.noun} have you got?`,
        fullSentence: `How ${ans} ${nObj.noun} have you got?`,
        answer: ans,
        base: "much / many",
        keyword: nObj.countable ? "contable plural" : "incontable",
        options: [ans, wrong, "some", "a lot"],
        wrongSample: `How ${wrong} ${nObj.noun} have you got?`,
        badToken: wrong,
        badIndex: 1,
        fixToken: ans,
        rule: nObj.countable
          ? `'${nObj.noun}' es contable en plural -> How many.`
          : `'${nObj.noun}' es incontable -> How much.`
      };
    }

    if (chosenTopic === "modal-verbs" || chosenTopic === "can-must-1eso" || chosenTopic === "unit3-quantifiers-can-prepositions") {
      const sc = pickRandom(banks.modalScenarios);
      const ans = sc.options[sc.correct];
      const wrong = sc.options[1];
      return {
        topicId: chosenTopic,
        sentence: sc.sentence,
        fullSentence: sc.sentence.replace("___", ans),
        answer: ans,
        base: "modal verb",
        keyword: sc.situation,
        options: sc.options.slice(),
        wrongSample: sc.sentence.replace("___", wrong),
        badToken: wrong,
        badIndex: sc.sentence.split("___")[0].trim().split(/\s+/).filter(Boolean).length,
        fixToken: ans,
        rule: sc.rule
      };
    }

    // First Conditional por defecto
    const ans = `will ${verb.base}`;
    return {
      topicId: "first-conditional",
      sentence: `If ${subj.text} ${subj.is3s ? "finishes" : "finish"} early, ${subj.text} ___ ${verb.obj}.`,
      fullSentence: `If ${subj.text} ${subj.is3s ? "finishes" : "finish"} early, ${subj.text} ${ans} ${verb.obj}.`,
      answer: ans,
      base: verb.base,
      keyword: "If + Present Simple, will",
      options: [ans, verb.past, `would ${verb.base}`, `will ${verb.ing}`],
      wrongSample: `If ${subj.text} will finish early, ${subj.text} ${ans} ${verb.obj}.`,
      badToken: "will",
      badIndex: 1 + subj.text.split(" ").length,
      fixToken: subj.is3s ? "finishes" : "finish",
      rule: "First Conditional: If + Present Simple (sin 'will'), resultado con 'will + infinitivo'."
    };
  }

  /* ==========================================================================
     GENERADOR PROCEDURAL DE MATEMÁTICAS (1.º ESO Y 2.º ESO)
     ========================================================================== */
  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function gcd(a, b) {
    let x = Math.abs(a);
    let y = Math.abs(b);
    while (y) {
      const t = y;
      y = x % y;
      x = t;
    }
    return x || 1;
  }

  function generateMathDynamicFrame(dataset, topicId) {
    const is2Eso = dataset.meta.course === "2-eso";
    const chosenTopic = topicId || pickRandom(dataset.grammarTopics).id;

    // 1.º ESO TEMA 1: Enteros, jerarquía y divisibilidad
    if (chosenTopic === "enteros-jerarquia-divisibilidad-1eso") {
      const kind = randInt(1, 3);
      if (kind === 1) {
        const a = randInt(3, 15);
        const b = randInt(2, 9);
        const c = randInt(2, 8);
        const mult = b * c;
        const ans = a + mult;
        const wrong = (a + b) * c;
        return {
          topicId: chosenTopic,
          sentence: `Calcula respetando la jerarquía: ${a} + ${b} × ${c} = ___`,
          fullSentence: `${a} + ${b} × ${c} = ${ans}`,
          answer: String(ans),
          base: "jerarquía de operaciones",
          keyword: "1.º multiplicación, 2.º suma",
          options: [String(ans), String(wrong), String(a + b + c), String(ans + b)],
          wrongSample: `${a} + ${b} × ${c} = ${wrong}`,
          badIndex: 6,
          fixToken: String(ans),
          rule: `Paso 1: Por jerarquía de operaciones, multiplicamos primero: ${b} × ${c} = ${mult}. Paso 2: Sumamos ${a} + ${mult} = ${ans} (error frecuente: sumar ${a} + ${b} antes de multiplicar).`
        };
      }
      if (kind === 2) {
        const a = randInt(2, 9);
        const b = randInt(2, 9);
        const ans = a * b;
        return {
          topicId: chosenTopic,
          sentence: `Calcula con signos enteros: (−${a}) × (−${b}) = ___`,
          fullSentence: `(−${a}) × (−${b}) = +${ans}`,
          answer: String(ans),
          accepts: [`+${ans}`],
          base: "regla de los signos",
          keyword: "(−) × (−) = (+)",
          options: [`+${ans}`, `−${ans}`, `−${a + b}`, `+${a + b}`],
          wrongSample: `(−${a}) × (−${b}) = −${ans}`,
          badIndex: 4,
          fixToken: `+${ans}`,
          rule: `Paso 1: Aplicamos la regla de los signos: menos por menos da más (+). Paso 2: Multiplicamos valores absolutos: ${a} × ${b} = +${ans}.`
        };
      }
      const k = randInt(2, 6);
      const pairs = [[2, 3], [3, 4], [2, 5], [3, 5]];
      const p = pickRandom(pairs);
      const n1 = k * p[0];
      const n2 = k * p[1];
      const askLcm = Math.random() < 0.5;
      const ans = askLcm ? (k * p[0] * p[1]) : k;
      const wrong = askLcm ? k : (k * p[0] * p[1]);
      const label = askLcm ? "m.c.m." : "m.c.d.";
      return {
        topicId: chosenTopic,
        sentence: `Calcula el ${label}(${n1}, ${n2}) = ___`,
        fullSentence: `El ${label}(${n1}, ${n2}) es ${ans}`,
        answer: String(ans),
        base: label,
        keyword: askLcm ? "menor múltiplo común" : "mayor divisor común",
        options: [String(ans), String(wrong), String(n1 * n2), String(n1 + n2)],
        wrongSample: `El ${label}(${n1}, ${n2}) es ${wrong}`,
        badIndex: 3,
        fixToken: String(ans),
        rule: askLcm
          ? `Paso 1: Buscamos el menor múltiplo común de ${n1} y ${n2}. Paso 2: ${n1} × ${p[1]} = ${ans} y ${n2} × ${p[0]} = ${ans} → m.c.m.(${n1}, ${n2}) = ${ans}.`
          : `Paso 1: ${n1} = ${k} × ${p[0]} y ${n2} = ${k} × ${p[1]}. Paso 2: El mayor divisor común que divide a ambos es m.c.d.(${n1}, ${n2}) = ${ans}.`
      };
    }

    // 1.º ESO TEMA 2: Fracciones y decimales
    if (chosenTopic === "fracciones-decimales-1eso") {
      const kind = randInt(1, 3);
      if (kind === 1) {
        const den = randInt(3, 8);
        const num = randInt(1, den - 1);
        const mult = randInt(3, 12);
        const total = den * mult;
        const ans = num * mult;
        return {
          topicId: chosenTopic,
          sentence: `Calcula la fracción de una cantidad: ${num}/${den} de ${total} = ___`,
          fullSentence: `${num}/${den} de ${total} = ${ans}`,
          answer: String(ans),
          base: `${num}/${den} de ${total}`,
          keyword: "(cantidad ÷ denominador) × numerador",
          options: [String(ans), String(mult), String(total - ans), String(ans + den)],
          wrongTokens: [`${num}/${den}`, "de", String(total), "es", String(mult)],
          wrongSample: `${num}/${den} de ${total} es ${mult}`,
          badIndex: 4,
          fixToken: String(ans),
          rule: `Paso 1: Dividimos la cantidad total entre el denominador: ${total} ÷ ${den} = ${mult}. Paso 2: Multiplicamos por el numerador: ${mult} × ${num} = ${ans}.`
        };
      }
      if (kind === 2) {
        const pairs = [[2, 3], [2, 5], [3, 4], [3, 5], [2, 7]];
        const p = pickRandom(pairs);
        const d1 = p[0];
        const d2 = p[1];
        const mcm = d1 * d2;
        const numSum = d2 + d1;
        const g = gcd(numSum, mcm);
        const ans = `${numSum / g}/${mcm / g}`;
        const wrong = `2/${d1 + d2}`;
        return {
          topicId: chosenTopic,
          sentence: `Suma las fracciones reduciendo a común denominador: 1/${d1} + 1/${d2} = ___`,
          fullSentence: `1/${d1} + 1/${d2} = ${ans}`,
          answer: ans,
          base: `m.c.m.(${d1}, ${d2}) = ${mcm}`,
          keyword: "común denominador",
          options: [ans, wrong, `1/${mcm}`, `${d1 + d2}/${d1 + d2}`],
          wrongTokens: [`1/${d1}`, "+", `1/${d2}`, "=", wrong],
          wrongSample: `1/${d1} + 1/${d2} = ${wrong}`,
          badIndex: 4,
          fixToken: ans,
          rule: `Paso 1: Reducimos a común denominador con m.c.m.(${d1}, ${d2}) = ${mcm}: ${d2}/${mcm} + ${d1}/${mcm}. Paso 2: Sumamos los numeradores (${d2} + ${d1} = ${numSum}) y dejamos el denominador ${mcm} → ${ans}.`
        };
      }
      const k = randInt(2, 7);
      const pairs = [[1, 2], [2, 3], [3, 4], [3, 5], [4, 5]];
      const fr = pickRandom(pairs);
      const bigN = fr[0] * k;
      const bigD = fr[1] * k;
      const ans = `${fr[0]}/${fr[1]}`;
      const wrong = `${fr[1]}/${fr[0]}`;
      return {
        topicId: chosenTopic,
        sentence: `Simplifica ${bigN}/${bigD} hasta su fracción irreducible: ___`,
        fullSentence: `La fracción irreducible de ${bigN}/${bigD} es ${ans}`,
        answer: ans,
        base: "simplificación",
        keyword: `divide numerador y denominador entre ${k}`,
        options: [ans, wrong, `${bigN}/${fr[1]}`, `${fr[0]}/${bigD}`],
        wrongTokens: ["La", "irreducible", "de", `${bigN}/${bigD}`, "es", wrong],
        wrongSample: `La irreducible de ${bigN}/${bigD} es ${wrong}`,
        badIndex: 5,
        fixToken: ans,
        rule: `Paso 1: El m.c.d. de ${bigN} y ${bigD} es ${k}. Paso 2: Dividimos arriba y abajo entre ${k}: (${bigN}÷${k}) / (${bigD}÷${k}) = ${ans}.`
      };
    }

    // 1.º ESO TEMA 3: Potencias, raíces y proporcionalidad
    if (chosenTopic === "potencias-raices-proporcionalidad-1eso") {
      const kind = randInt(1, 4);
      if (kind === 1) {
        const pcts = [10, 20, 25, 50];
        const p = pickRandom(pcts);
        const mult = randInt(2, 9);
        const c = (100 / gcd(100, p)) * mult * 2;
        const ans = (p * c) / 100;
        const wrong = ans + 10;
        return {
          topicId: chosenTopic,
          sentence: `Calcula el ${p}% de ${c} = ___`,
          fullSentence: `El ${p}% de ${c} es ${ans}`,
          answer: String(ans),
          base: `(${p} × ${c}) ÷ 100`,
          keyword: "porcentaje",
          options: [String(ans), String(wrong), String(Math.max(1, ans - 5)), String(p + c)],
          wrongTokens: ["El", `${p}%`, "de", String(c), "es", String(wrong)],
          wrongSample: `El ${p}% de ${c} es ${wrong}`,
          badIndex: 5,
          fixToken: String(ans),
          rule: `Paso 1: Multiplicamos porcentaje por cantidad: ${p} × ${c} = ${p * c}. Paso 2: Dividimos entre 100: ${p * c} ÷ 100 = ${ans}.`
        };
      }
      if (kind === 2) {
        const r = randInt(4, 15);
        const sq = r * r;
        return {
          topicId: chosenTopic,
          sentence: `Calcula la raíz cuadrada exacta: √${sq} = ___`,
          fullSentence: `√${sq} = ${r}`,
          answer: String(r),
          base: "raíz cuadrada",
          keyword: `busca qué número al cuadrado da ${sq}`,
          options: [String(r), String(sq / 2), String(r + 2), String(r - 1)],
          wrongTokens: [`√${sq}`, "=", String(sq / 2)],
          wrongSample: `√${sq} = ${sq / 2}`,
          badIndex: 2,
          fixToken: String(r),
          rule: `Paso 1: Hacer la raíz cuadrada NO es dividir entre 2. Paso 2: Buscamos b tal que b² = ${sq} → como ${r} × ${r} = ${sq}, entonces √${sq} = ${r}.`
        };
      }
      if (kind === 3) {
        const base = randInt(2, 7);
        const e1 = randInt(2, 5);
        const e2 = randInt(2, 4);
        const sumE = e1 + e2;
        const mulE = e1 * e2;
        const ans = `${base}^${sumE}`;
        const wrong = `${base}^${mulE}`;
        return {
          topicId: chosenTopic,
          sentence: `Reduce a una sola potencia (escribe base^exponente, ej. ${base}^${sumE}): ${base}^${e1} × ${base}^${e2} = ___`,
          fullSentence: `${base}^${e1} × ${base}^${e2} = ${ans}`,
          answer: ans,
          accepts: [`${sumE}`],
          base: "producto de potencias de igual base",
          keyword: "se mantiene la base y se suman exponentes",
          options: [ans, wrong, `${base * base}^${sumE}`, `${base}^${Math.abs(e1 - e2)}`],
          wrongTokens: [`${base}^${e1}`, "×", `${base}^${e2}`, "=", wrong],
          wrongSample: `${base}^${e1} × ${base}^${e2} = ${wrong}`,
          badIndex: 4,
          fixToken: ans,
          rule: `Paso 1: En el producto de potencias con la misma base (${base}), se deja la base igual. Paso 2: Sumamos los exponentes (${e1} + ${e2} = ${sumE}) → ${ans}.`
        };
      }
      const n1 = randInt(2, 5);
      const unitPrice = randInt(2, 8);
      const cost1 = n1 * unitPrice;
      const n2 = n1 + randInt(2, 5);
      const ans = n2 * unitPrice;
      return {
        topicId: chosenTopic,
        sentence: `Si ${n1} cuadernos cuestan ${cost1} €, ¿cuánto cuestan ${n2} cuadernos? ___ €`,
        fullSentence: `${n2} cuadernos cuestan ${ans} €`,
        answer: String(ans),
        accepts: [`${ans} €`, `${ans}€`],
        base: "proporcionalidad directa",
        keyword: `1 cuaderno = ${cost1} ÷ ${n1} €`,
        options: [`${ans}`, `${ans + unitPrice}`, `${cost1 + n2}`, `${ans - unitPrice}`],
        wrongTokens: [String(n2), "cuadernos", "cuestan", String(cost1 + n2), "€"],
        wrongSample: `${n2} cuadernos cuestan ${cost1 + n2} €`,
        badIndex: 3,
        fixToken: `${ans}`,
        rule: `Paso 1: Reducimos a la unidad: 1 cuaderno cuesta ${cost1} ÷ ${n1} = ${unitPrice} €. Paso 2: Multiplicamos por ${n2} cuadernos: ${n2} × ${unitPrice} = ${ans} €.`
      };
    }

    // 1.º ESO TEMA 4: Álgebra básica y geometría plana
    if (chosenTopic === "algebra-geometria-plana-1eso" && !is2Eso) {
      const kind = randInt(1, 2);
      if (kind === 1) {
        const a = randInt(2, 7);
        const xSol = randInt(2, 11);
        const b = randInt(2, 15);
        const c = a * xSol + b;
        const wrong = c + b;
        return {
          topicId: chosenTopic,
          sentence: `Resuelve la ecuación de 1.º grado: ${a}x + ${b} = ${c} → x = ___`,
          fullSentence: `En ${a}x + ${b} = ${c}, x = ${xSol}`,
          answer: String(xSol),
          accepts: [`x = ${xSol}`, `x=${xSol}`],
          base: `${a}x = ${c} − ${b}`,
          keyword: "despeja x paso a paso",
          options: [String(xSol), String(xSol + 2), String(a * xSol), String(wrong)],
          wrongSample: `En ${a}x + ${b} = ${c}, x = ${a * xSol}`,
          badIndex: 4,
          fixToken: `x = ${xSol}`,
          rule: `Paso 1: Pasamos el +${b} restando al otro miembro: ${a}x = ${c} − ${b} = ${a * xSol}. Paso 2: Pasamos el ${a} dividiendo: x = ${a * xSol} ÷ ${a} = ${xSol}.`
        };
      }
      const base = randInt(4, 14) * 2;
      const h = randInt(3, 12);
      const ans = (base * h) / 2;
      const wrong = base * h;
      return {
        topicId: chosenTopic,
        sentence: `Calcula el área de un triángulo de base ${base} cm y altura ${h} cm = ___ cm²`,
        fullSentence: `El área del triángulo es ${ans} cm²`,
        answer: String(ans),
        accepts: [`${ans} cm²`, `${ans} cm2`],
        base: "(b × h) ÷ 2",
        keyword: "no olvides dividir entre 2",
        options: [String(ans), String(wrong), String(base + h), String((base + h) * 2)],
        wrongSample: `El área del triángulo es ${wrong}`,
        badIndex: 5,
        fixToken: String(ans),
        rule: `Paso 1: Multiplicamos base por altura: ${base} × ${h} = ${wrong}. Paso 2: Dividimos entre 2 por ser un triángulo: ${wrong} ÷ 2 = ${ans} cm².`
      };
    }

    // 2.º ESO TEMA 1: Potencias negativas y notación científica
    if (chosenTopic === "potencias-notacion-cientifica-2eso") {
      const kind = randInt(1, 2);
      if (kind === 1) {
        const b = randInt(2, 6);
        const exp = randInt(2, 3);
        const powVal = Math.pow(b, exp);
        const ans = `1/${powVal}`;
        const wrong = `−${powVal}`;
        const sup = exp === 2 ? "⁻²" : "⁻³";
        return {
          topicId: chosenTopic,
          sentence: `Calcula como fracción la potencia negativa: ${b}${sup} = ___`,
          fullSentence: `${b}${sup} = ${ans}`,
          answer: ans,
          base: `1 / ${b}^${exp}`,
          keyword: "exponente negativo invierte la base",
          options: [ans, wrong, `−${b * exp}`, `1/${b * exp}`],
          wrongSample: `${b}${sup} = ${wrong}`,
          badIndex: 2,
          fixToken: ans,
          rule: `Paso 1: El exponente negativo invierte la base (NO pone signo menos): ${b}${sup} = 1 / ${b}^${exp}. Paso 2: Calculamos ${b}^${exp} = ${powVal} → resultado: ${ans}.`
        };
      }
      const d1 = randInt(2, 9);
      const d2 = randInt(1, 9);
      const zeros = randInt(3, 5);
      const numStr = String(d1) + String(d2) + "0".repeat(zeros);
      const exp = zeros + 1;
      const ans = `${d1},${d2} × 10^${exp}`;
      const wrong = `${d1}${d2} × 10^${zeros}`;
      return {
        topicId: chosenTopic,
        sentence: `Escribe ${numStr} en notación científica (usa * y ^, ej. 3,2 * 10^4): ___`,
        fullSentence: `${numStr} = ${ans}`,
        answer: ans,
        accepts: [`${d1},${d2}*10^${exp}`, `${d1}.${d2}*10^${exp}`, `${d1},${d2} x 10^${exp}`],
        base: "a × 10ⁿ (1 ≤ a < 10)",
        keyword: `la coma salta ${exp} posiciones`,
        options: [ans, wrong, `${d1},${d2} × 10^-${exp}`, `0,${d1}${d2} × 10^${exp + 1}`],
        wrongSample: `Notación de ${numStr}: ${wrong}`,
        badIndex: 3,
        fixToken: ans,
        rule: `Paso 1: La parte entera debe tener una sola cifra entre 1 y 9 (${d1},${d2}). Paso 2: Desde el final de ${numStr} hasta detrás del ${d1} hay ${exp} cifras → ${ans}.`
      };
    }

    // 2.º ESO TEMA 2: Proporcionalidad inversa y porcentajes
    if (chosenTopic === "proporcionalidad-porcentajes-2eso") {
      const kind = randInt(1, 2);
      if (kind === 1) {
        const sets = [
          { a: 3, b: 8, c: 6 },
          { a: 4, b: 9, c: 6 },
          { a: 2, b: 10, c: 5 },
          { a: 6, b: 8, c: 12 },
          { a: 5, b: 12, c: 10 }
        ];
        const s = pickRandom(sets);
        const totalWork = s.a * s.b;
        const ans = totalWork / s.c;
        const wrong = Math.round((s.b * s.c) / s.a);
        return {
          topicId: chosenTopic,
          sentence: `Si ${s.a} obreros tardan ${s.b} días en una obra, ¿cuántos días tardarán ${s.c} obreros? ___`,
          fullSentence: `${s.c} obreros tardarán ${ans} días`,
          answer: String(ans),
          accepts: [`${ans} días`],
          base: `(${s.a} × ${s.b}) ÷ ${s.c}`,
          keyword: "proporcionalidad inversa",
          options: [String(ans), String(wrong), String(ans + 2), String(s.b + s.c)],
          wrongSample: `Con ${s.c} obreros tardan ${wrong}`,
          badIndex: 4,
          fixToken: String(ans),
          rule: `Paso 1: Es proporcionalidad INVERSA (a más obreros, menos días): el producto es constante (${s.a} × ${s.b} = ${totalWork}). Paso 2: Dividimos entre ${s.c} obreros: ${totalWork} ÷ ${s.c} = ${ans} días.`
        };
      }
      const price = randInt(3, 12) * 10;
      const pct = pickRandom([10, 20, 25, 30]);
      const discount = (price * pct) / 100;
      const ans = price - discount;
      return {
        topicId: chosenTopic,
        sentence: `Un artículo de ${price} € tiene un ${pct}% de descuento. Su precio final es = ___ €`,
        fullSentence: `El precio final es ${ans} €`,
        answer: String(ans),
        accepts: [`${ans} €`, `${ans}€`],
        base: `${price} × ${(100 - pct) / 100}`,
        keyword: `rebaja de ${discount} €`,
        options: [String(ans), String(discount), String(price - pct), String(price + discount)],
        wrongSample: `El precio final es ${price - pct}`,
        badIndex: 4,
        fixToken: String(ans),
        rule: `Paso 1: Calculamos el descuento (${pct}% de ${price} = ${discount} €) o multiplicamos por el índice 0,${100 - pct}. Paso 2: Restamos ${price} − ${discount} = ${ans} €.`
      };
    }

    // 2.º ESO TEMA 3: Polinomios, identidades notables y ecuaciones
    if (chosenTopic === "polinomios-identidades-ecuaciones-2eso") {
      const kind = randInt(1, 4);
      if (kind === 1) {
        const k = randInt(2, 9);
        const twoK = 2 * k;
        const kSq = k * k;
        const ans = `x² + ${twoK}x + ${kSq}`;
        const wrong = `x² + ${kSq}`;
        return {
          topicId: chosenTopic,
          sentence: `Desarrolla el cuadrado de la suma: (x + ${k})² = ___`,
          fullSentence: `(x + ${k})² = ${ans}`,
          answer: ans,
          accepts: [`x^2+${twoK}x+${kSq}`],
          base: "a² + 2ab + b²",
          keyword: `no olvides el doble producto 2·x·${k}`,
          options: [ans, wrong, `x² + ${k}x + ${kSq}`, `x² − ${twoK}x + ${kSq}`],
          wrongTokens: [`(x + ${k})²`, "=", wrong],
          wrongSample: `(x + ${k})² = ${wrong}`,
          badIndex: 2,
          fixToken: ans,
          rule: `Paso 1: Aplicamos (a + b)² = a² + 2ab + b². Paso 2: a² = x², el doble producto es 2·x·${k} = ${twoK}x, y b² = ${k}² = ${kSq} → ${ans}.`
        };
      }
      if (kind === 2) {
        const k = randInt(2, 11);
        const kSq = k * k;
        const ans = `±${k}`;
        return {
          topicId: chosenTopic,
          sentence: `Halla las soluciones de la ecuación incompleta: x² − ${kSq} = 0 → x = ___`,
          fullSentence: `En x² − ${kSq} = 0, x = ${ans}`,
          answer: ans,
          accepts: [`+-${k}`, `${k} y -${k}`, `+${k} y -${k}`, `-${k} y ${k}`],
          base: `x = ±√${kSq}`,
          keyword: "dos soluciones opuestas (±)",
          options: [ans, String(k), String(kSq), "sin solución"],
          wrongTokens: ["En", `x² = ${kSq}`, "la", "única", "solución", "es", String(k)],
          wrongSample: `En x² = ${kSq} la única solución es ${k}`,
          badIndex: 6,
          fixToken: ans,
          rule: `Paso 1: Despejamos x² = ${kSq}. Paso 2: Hacemos la raíz cuadrada con ambos signos: x = ±√${kSq} = ±${k} (tanto +${k} como −${k} al cuadrado dan ${kSq}).`
        };
      }
      if (kind === 3) {
        const rootPairs = [[1, 2], [1, 3], [2, 3], [1, 4], [2, 4], [2, 5], [3, 4], [3, 5]];
        const rp = pickRandom(rootPairs);
        const r1 = rp[0];
        const r2 = rp[1];
        const bCoef = r1 + r2;
        const cCoef = r1 * r2;
        const disc = bCoef * bCoef - 4 * cCoef;
        const sqDisc = Math.round(Math.sqrt(disc));
        const ans = `${r1} y ${r2}`;
        const wrong = `−${r1} y −${r2}`;
        return {
          topicId: chosenTopic,
          sentence: `Halla las soluciones de la ecuación de 2.º grado: x² − ${bCoef}x + ${cCoef} = 0 → x = ___`,
          fullSentence: `En x² − ${bCoef}x + ${cCoef} = 0, las soluciones son ${ans}`,
          answer: ans,
          accepts: [`${r2} y ${r1}`, `x = ${r1} y x = ${r2}`, `${r1}, ${r2}`, `${r2}, ${r1}`],
          base: "x = [−b ± √(b² − 4ac)] ÷ 2a",
          keyword: `suma = ${bCoef}, producto = ${cCoef}`,
          options: [ans, wrong, `1 y ${cCoef}`, `${r1} y −${r2}`],
          wrongTokens: ["Las", "raíces", "de", `x² − ${bCoef}x + ${cCoef} = 0`, "son", wrong],
          wrongSample: `Las raíces de x² − ${bCoef}x + ${cCoef} = 0 son ${wrong}`,
          badIndex: 5,
          fixToken: ans,
          rule: `Paso 1: Calculamos el discriminante Δ = (−${bCoef})² − 4·1·${cCoef} = ${bCoef * bCoef} − ${4 * cCoef} = ${disc}. Paso 2: Aplicamos la fórmula x = (${bCoef} ± √${disc}) / 2 = (${bCoef} ± ${sqDisc}) / 2 → x₁ = ${r1} y x₂ = ${r2}.`
        };
      }
      const a = randInt(2, 5);
      const b = randInt(1, 6);
      const xSol = randInt(3, 10);
      const c = a * (xSol - b);
      return {
        topicId: chosenTopic,
        sentence: `Resuelve la ecuación con paréntesis: ${a}(x − ${b}) = ${c} → x = ___`,
        fullSentence: `En ${a}(x − ${b}) = ${c}, x = ${xSol}`,
        answer: String(xSol),
        accepts: [`x = ${xSol}`, `x=${xSol}`],
        base: `${a}x − ${a * b} = ${c}`,
        keyword: `multiplica el paréntesis por ${a}`,
        options: [String(xSol), String(xSol - b), String((c + b) / a), String(xSol + 2)],
        wrongTokens: ["En", `${a}(x − ${b}) = ${c}`, "→", `${a}x − ${b} = ${c}`],
        wrongSample: `En ${a}(x − ${b}) = ${c} → ${a}x − ${b} = ${c}`,
        badIndex: 3,
        fixToken: `${a}x − ${a * b} = ${c}`,
        rule: `Paso 1: Quitamos paréntesis multiplicando por ${a}: ${a}x − ${a * b} = ${c}. Paso 2: Pasamos +${a * b} sumando: ${a}x = ${c + a * b} → x = ${c + a * b} ÷ ${a} = ${xSol}.`
      };
    }

    // 2.º ESO TEMA 4 (por defecto en 2.º ESO): Pitágoras, semejanza y volúmenes
    const triples = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]];
    const tr = pickRandom(triples);
    const askHyp = Math.random() < 0.5;
    if (askHyp) {
      const a = tr[0];
      const b = tr[1];
      const h = tr[2];
      return {
        topicId: "pitagoras-semejanza-volumenes-2eso",
        sentence: `Calcula la hipotenusa de un triángulo rectángulo de catetos ${a} cm y ${b} cm = ___ cm`,
        fullSentence: `La hipotenusa mide ${h} cm`,
        answer: String(h),
        accepts: [`${h} cm`],
        base: `√(${a}² + ${b}²)`,
        keyword: "Pitágoras (hipotenusa -> suma)",
        options: [String(h), String(a + b), String(h + 2), String(Math.abs(b - a))],
        wrongSample: `La hipotenusa mide ${a + b}`,
        badIndex: 3,
        fixToken: String(h),
        rule: `Paso 1: Por Pitágoras, h² = ${a}² + ${b}² = ${a * a} + ${b * b} = ${h * h}. Paso 2: Hacemos la raíz cuadrada: h = √${h * h} = ${h} cm.`
      };
    }
    const a = tr[0];
    const b = tr[1];
    const h = tr[2];
    return {
      topicId: "pitagoras-semejanza-volumenes-2eso",
      sentence: `En un triángulo rectángulo la hipotenusa mide ${h} cm y un cateto ${a} cm. El otro cateto mide = ___ cm`,
      fullSentence: `El otro cateto mide ${b} cm`,
      answer: String(b),
      accepts: [`${b} cm`],
      base: `√(${h}² − ${a}²)`,
      keyword: "Pitágoras (cateto -> resta)",
      options: [String(b), String(h - a), String(h + a), String(b + 2)],
      wrongSample: `El cateto mide ${h - a}`,
      badIndex: 3,
      fixToken: String(b),
      rule: `Paso 1: Para hallar un cateto RESTAMOS cuadrados: b² = ${h}² − ${a}² = ${h * h} − ${a * a} = ${b * b}. Paso 2: Hacemos la raíz cuadrada: b = √${b * b} = ${b} cm.`
    };
  }

  /* ==========================================================================
     GENERADOR COMBINATORIO DE LENGUA CASTELLANA (1.º ESO Y 2.º ESO)
     ========================================================================== */
  const LENGUA_DYNAMIC_POOLS = {
    acentuacion: [
      { wrong: "brujula", right: "brújula", type: "esdrújula", sil: "brú-ju-la", reason: "las palabras esdrújulas llevan tilde siempre" },
      { wrong: "pajaro", right: "pájaro", type: "esdrújula", sil: "pá-ja-ro", reason: "las palabras esdrújulas llevan tilde siempre" },
      { wrong: "musica", right: "música", type: "esdrújula", sil: "mú-si-ca", reason: "las palabras esdrújulas llevan tilde siempre" },
      { wrong: "relampago", right: "relámpago", type: "esdrújula", sil: "re-lám-pa-go", reason: "las palabras esdrújulas llevan tilde siempre" },
      { wrong: "murcielago", right: "murciélago", type: "esdrújula", sil: "mur-cié-la-go", reason: "las palabras esdrújulas llevan tilde siempre" },
      { wrong: "arbol", right: "árbol", type: "llana", sil: "ár-bol", reason: "es llana y termina en consonante -l (distinta de -n o -s)" },
      { wrong: "lapiz", right: "lápiz", type: "llana", sil: "lá-piz", reason: "es llana y termina en consonante -z (distinta de -n o -s)" },
      { wrong: "cesped", right: "césped", type: "llana", sil: "cés-ped", reason: "es llana y termina en consonante -d (distinta de -n o -s)" },
      { wrong: "azucar", right: "azúcar", type: "llana", sil: "a-zú-car", reason: "es llana y termina en consonante -r (distinta de -n o -s)" },
      { wrong: "camion", right: "camión", type: "aguda", sil: "ca-mión", reason: "es aguda y termina en -n" },
      { wrong: "compas", right: "compás", type: "aguda", sil: "com-pás", reason: "es aguda y termina en -s" },
      { wrong: "sofa", right: "sofá", type: "aguda", sil: "so-fá", reason: "es aguda y termina en vocal" },
      { wrong: "pais", right: "país", type: "hiato de cerrada tónica", sil: "pa-ís", reason: "contiene un hiato de vocal abierta + cerrada tónica (í)" },
      { wrong: "baul", right: "baúl", type: "hiato de cerrada tónica", sil: "ba-úl", reason: "contiene un hiato de vocal abierta + cerrada tónica (ú)" },
      { wrong: "buho", right: "búho", type: "hiato de cerrada tónica", sil: "bú-ho", reason: "la h intercalada no impide el hiato y la cerrada tónica ú lleva tilde siempre" },
      { wrong: "maiz", right: "maíz", type: "hiato de cerrada tónica", sil: "ma-íz", reason: "contiene un hiato de vocal abierta + cerrada tónica (í)" }
    ],
    sintaxis2Eso: [
      {
        subj: "La profesora",
        verb: "entregó",
        cd: "los diplomas",
        cdPron: "los",
        ci: "a los ganadores",
        ciPron: "les",
        cc: "en el salón de actos",
        ccType: "CCL (Complemento Circunstancial de Lugar)"
      },
      {
        subj: "Mi hermano mayor",
        verb: "compró",
        cd: "una guitarra eléctrica",
        cdPron: "la",
        ci: "a su mejor amigo",
        ciPron: "le",
        cc: "ayer por la tarde",
        ccType: "CCT (Complemento Circunstancial de Tiempo)"
      },
      {
        subj: "Los entrenadores",
        verb: "explicaron",
        cd: "la táctica del partido",
        cdPron: "la",
        ci: "a las jugadoras",
        ciPron: "les",
        cc: "con mucha claridad",
        ccType: "CCM (Complemento Circunstancial de Modo)"
      },
      {
        subj: "El director del museo",
        verb: "mostró",
        cd: "el cuadro restaurado",
        cdPron: "lo",
        ci: "a los visitantes",
        ciPron: "les",
        cc: "esta mañana",
        ccType: "CCT (Complemento Circunstancial de Tiempo)"
      }
    ],
    crv2Eso: [
      { subj: "Nosotros", verb: "confiamos plenamente", prep: "en", term: "tus posibilidades" },
      { subj: "La entrenadora", verb: "habló ayer", prep: "de", term: "la nueva estrategia" },
      { subj: "Mis abuelos", verb: "se acordaron", prep: "de", term: "aquella excursión" },
      { subj: "El resultado final", verb: "depende", prep: "de", term: "vuestro esfuerzo" }
    ],
    morfologia1Eso: [
      { word: "rebaño", cat: "sustantivo colectivo", wrong: "sustantivo abstracto", reason: "en singular designa un conjunto de ovejas" },
      { word: "enjambre", cat: "sustantivo colectivo", wrong: "sustantivo individual", reason: "en singular designa un conjunto de abejas" },
      { word: "jauría", cat: "sustantivo colectivo", wrong: "adjetivo calificativo", reason: "en singular designa un conjunto de perros" },
      { word: "mediante", cat: "preposición", wrong: "conjunción", reason: "pertenece a la lista oficial de preposiciones invariables" },
      { word: "sacapuntas", cat: "palabra compuesta", wrong: "palabra derivada", reason: "une dos lexemas independientes (saca + puntas)" },
      { word: "abrelatas", cat: "palabra compuesta", wrong: "palabra simple", reason: "une dos lexemas independientes (abre + latas)" },
      { word: "submarino", cat: "palabra derivada", wrong: "palabra compuesta", reason: "añade el prefijo sub- y el sufijo -ino a la raíz mar-" }
    ],
    morfologia2Eso: [
      { word: "aterrizar", proc: "parasíntesis", wrong: "composición", reason: "añade simultáneamente el prefijo a- y el sufijo -izar (no existen *aterri ni *terrizar)" },
      { word: "envejecer", proc: "parasíntesis", wrong: "prefijación", reason: "añade simultáneamente en- y -ecer sin que exista *vejecer" },
      { word: "enloquecer", proc: "parasíntesis", wrong: "derivación", reason: "añade simultáneamente en- y -ecer a la raíz de loco" },
      { word: "engordar", proc: "parasíntesis", wrong: "composición", reason: "añade simultáneamente en- y -ar a la raíz de gordo" }
    ]
  };

  function generateLenguaDynamicFrame(dataset, topicId) {
    const is2Eso = dataset.meta.course === "2-eso";
    const chosenTopic = topicId || pickRandom(dataset.grammarTopics).id;

    // Acentuación e hiatos (1.º y 2.º ESO)
    if (chosenTopic === "acentuacion-diacritica-1eso" || chosenTopic === "ortografia-normativa-2eso") {
      const w = pickRandom(LENGUA_DYNAMIC_POOLS.acentuacion);
      const templates = [
        `Escribe con la acentuación correcta la palabra entre paréntesis: «Vimos un (${w.wrong}) ___ en el cuento».`,
        `Acentúa correctamente la palabra destacada: «Apunté la palabra (${w.wrong}) ___ en mi cuaderno».`,
        `Completa sin faltas de ortografía: «En el examen apareció el término (${w.wrong}) ___».`
      ];
      const sent = pickRandom(templates);
      return {
        topicId: chosenTopic,
        sentence: sent,
        fullSentence: sent.replace("___", w.right),
        answer: w.right,
        base: w.wrong,
        keyword: `${w.type} (${w.sil})`,
        options: [w.right, w.wrong, `${w.wrong}s`, "no lleva tilde"],
        wrongTokens: ["En", "clase", "escribimos", w.wrong, "en", "la", "pizarra."],
        wrongSample: `En clase escribimos ${w.wrong} en la pizarra.`,
        badIndex: 3,
        fixToken: w.right,
        rule: `Paso 1: Separamos en sílabas: «${w.sil}» (${w.type}). Paso 2: Lleva tilde porque ${w.reason} → se escribe «${w.right}».`
      };
    }

    // Morfología 1.º ESO
    if (chosenTopic === "morfologia-categorias-1eso") {
      const m = pickRandom(LENGUA_DYNAMIC_POOLS.morfologia1Eso);
      return {
        topicId: chosenTopic,
        sentence: `Clasifica morfológicamente el término «${m.word}»: es un/una ___`,
        fullSentence: `«${m.word}» es ${m.cat}`,
        answer: m.cat,
        base: m.word,
        keyword: "morfología y formación",
        options: [m.cat, m.wrong, "verbo copulativo", "pronombre personal"],
        wrongTokens: ["El", "término", `«${m.word}»`, "es", m.wrong],
        wrongSample: `El término «${m.word}» es ${m.wrong}`,
        badIndex: 4,
        fixToken: m.cat,
        rule: `Paso 1: Analizamos la estructura y significado de «${m.word}». Paso 2: Como ${m.reason}, se clasifica como ${m.cat}.`
      };
    }

    // Morfología avanzada 2.º ESO
    if (chosenTopic === "morfologia-avanzada-2eso") {
      const m = pickRandom(LENGUA_DYNAMIC_POOLS.morfologia2Eso);
      return {
        topicId: chosenTopic,
        sentence: `¿Por qué procedimiento se ha formado el verbo «${m.word}»? ___`,
        fullSentence: `«${m.word}» se ha formado por ${m.proc}`,
        answer: m.proc,
        base: m.word,
        keyword: "prefijo + lexema + sufijo simultáneos",
        options: [m.proc, m.wrong, "acronimia", "sinapsia"],
        wrongTokens: ["El", "verbo", `«${m.word}»`, "se", "forma", "por", m.wrong],
        wrongSample: `El verbo «${m.word}» se forma por ${m.wrong}`,
        badIndex: 6,
        fixToken: m.proc,
        rule: `Paso 1: Comprobamos si existen por separado prefijo+raíz o raíz+sufijo. Paso 2: Como ${m.reason}, es un caso de ${m.proc}.`
      };
    }

    // Sintaxis básica 1.º ESO
    if (chosenTopic === "sintaxis-basica-1eso") {
      const items = [
        { sent: "Me encantan las novelas de misterio", subj: "las novelas de misterio", wrong: "yo", verb: "encantan" },
        { sent: "A mi hermano le gustan los deportes acuáticos", subj: "los deportes acuáticos", wrong: "A mi hermano", verb: "gustan" },
        { sent: "Nos fascinan las películas de ciencia ficción", subj: "las películas de ciencia ficción", wrong: "nosotros", verb: "fascinan" }
      ];
      const it = pickRandom(items);
      return {
        topicId: chosenTopic,
        sentence: `Aplicando la prueba de concordancia, ¿cuál es el sujeto de «${it.sent}»? ___`,
        fullSentence: `El sujeto es «${it.subj}»`,
        answer: it.subj,
        base: `concuerda en plural con «${it.verb}»`,
        keyword: "el sujeto nunca lleva preposición",
        options: [it.subj, it.wrong, "me / nos", "impersonal"],
        wrongTokens: ["El", "sujeto", "de", `«${it.sent}»`, "es", it.wrong],
        wrongSample: `El sujeto de «${it.sent}» es ${it.wrong}`,
        badIndex: 5,
        fixToken: it.subj,
        rule: `Paso 1: Cambiamos el verbo «${it.verb}» a singular: comprobamos que obliga a cambiar «${it.subj}» a singular. Paso 2: Además, un sujeto jamás empieza por preposición («a») → el sujeto es «${it.subj}».`
      };
    }

    // Sintaxis NGLE (2.º ESO)
    if (is2Eso || chosenTopic === "sintaxis-ngle-2eso") {
      if (Math.random() < 0.35) {
        const c = pickRandom(LENGUA_DYNAMIC_POOLS.crv2Eso);
        const sint = `${c.prep} ${c.term}`;
        return {
          topicId: chosenTopic,
          sentence: `En «${c.subj} ${c.verb} ${sint}», ¿qué función sintáctica desempeña «${sint}»? ___`,
          fullSentence: `«${sint}» funciona como CRV`,
          answer: "CRV",
          accepts: ["Complemento de Régimen Verbal", "Complemento de Régimen"],
          base: `preposición «${c.prep}» exigida por el verbo`,
          keyword: "sustituible por «" + c.prep + " ello»",
          options: ["CRV", "CD", "CCL", "Atributo"],
          wrongTokens: ["En", "esa", "oración,", `«${sint}»`, "es", "CD"],
          wrongSample: `En esa oración, «${sint}» es CD`,
          badIndex: 5,
          fixToken: "CRV",
          rule: `Paso 1: El verbo exige obligatoriamente la preposición «${c.prep}». Paso 2: Si sustituimos el término por un pronombre tónico se conserva la preposición («${c.prep} ello») → es Complemento de Régimen Verbal (CRV).`
        };
      }
      const s = pickRandom(LENGUA_DYNAMIC_POOLS.sintaxis2Eso);
      const roll = is2Eso ? randInt(1, 3) : 1;
      const fullSent = `${s.subj} ${s.verb} ${s.cd} ${s.ci} ${s.cc}.`;
      if (roll === 1) {
        return {
          topicId: chosenTopic,
          sentence: `En «${fullSent}», ¿qué función cumple «${s.cd}»? ___`,
          fullSentence: `«${s.cd}» es el Complemento Directo (CD)`,
          answer: "CD",
          accepts: ["Complemento Directo", "Complemento Directo (CD)"],
          base: `se sustituye por «${s.cdPron}»`,
          keyword: "función sintáctica",
          options: ["CD", "CI", "Atributo", "CRV"],
          wrongTokens: ["En", "esa", "oración,", `«${s.cd}»`, "funciona", "como", "CI"],
          wrongSample: `En esa oración, «${s.cd}» funciona como CI`,
          badIndex: 6,
          fixToken: "CD",
          rule: `Paso 1: Aplicamos la prueba de sustitución pronominal: «${s.subj} ${s.cdPron} ${s.verb} ${s.ci}». Paso 2: Al sustituirse por «${s.cdPron}» y pasar a Sujeto Paciente en pasiva, «${s.cd}» es Complemento Directo (CD).`
        };
      }
      if (roll === 2) {
        return {
          topicId: chosenTopic,
          sentence: `En «${fullSent}», ¿qué función cumple «${s.ci}»? ___`,
          fullSentence: `«${s.ci}» es el Complemento Indirecto (CI)`,
          answer: "CI",
          accepts: ["Complemento Indirecto", "Complemento Indirecto (CI)"],
          base: `se sustituye por «${s.ciPron}»`,
          keyword: "destinatario de la acción",
          options: ["CI", "CD", "CC", "CAg"],
          wrongTokens: ["El", "grupo", `«${s.ci}»`, "funciona", "como", "CD"],
          wrongSample: `El grupo «${s.ci}» funciona como CD`,
          badIndex: 5,
          fixToken: "CI",
          rule: `Paso 1: «${s.ci}» indica el destinatario de la acción verbal. Paso 2: Se sustituye por el pronombre «${s.ciPron}» («${s.subj} ${s.ciPron} ${s.verb} ${s.cd}») → es Complemento Indirecto (CI).`
        };
      }
      const subjWords = s.subj.split(" ");
      return {
        topicId: chosenTopic,
        sentence: `Sustituye el CD «${s.cd}» por su pronombre átono en «${s.subj} ${s.verb} ${s.cd}»: «${s.subj} ___ ${s.verb}».`,
        fullSentence: `${s.subj} ${s.cdPron} ${s.verb}.`,
        answer: s.cdPron,
        base: "sustitución pronominal de CD",
        keyword: "lo, la, los, las",
        options: [s.cdPron, s.ciPron, "se", "ello"],
        wrongTokens: subjWords.concat([s.ciPron, s.verb, "ayer."]),
        wrongSample: `${s.subj} ${s.ciPron} ${s.verb} ayer.`,
        badIndex: subjWords.length,
        fixToken: s.cdPron,
        rule: `Paso 1: Identificamos el género y número del CD «${s.cd}». Paso 2: Para evitar el leísmo/laísmo, el CD se sustituye siempre por lo, la, los o las → «${s.cdPron}».`
      };
    }

    return generateCuratedFrame(dataset, topicId);
  }

  function generateCuratedFrame(dataset, topicId) {
    const topic = dataset.grammarTopics.find((t) => t.id === topicId) || pickRandom(dataset.grammarTopics);
    const q = pickRandom(topic.questions);
    const ans = q.options[q.correct];
    return {
      topicId: topic.id,
      sentence: q.sentence,
      fullSentence: q.sentence.replace("___", ans),
      answer: ans,
      base: q.base || ans,
      keyword: q.keyword || topic.title,
      options: q.options.slice(),
      rule: q.explanation,
      ruleTitle: q.ruleTitle || topic.title
    };
  }

  /* ==========================================================================
     CONSTRUCTOR UNIFICADO DE RETOS CON ANTI-REPETICIÓN
     ========================================================================== */
  function buildChallengeOnce(dataset, mechanicId, topicIdOpt, vocabCatIdOpt) {
    const isLengua = dataset.meta.subject === "lengua" || dataset.meta.subject === "matematicas";
    const banks = dataset.engineBanks || {};
    const prefix = dataset.meta.key;
    const allVocab = getAllVocabItems(dataset);
    const vocabPool = vocabCatIdOpt && vocabCatIdOpt !== "all"
      ? ((dataset.vocabularyCategories.find((c) => c.id === vocabCatIdOpt) || {}).items || allVocab)
      : allVocab;

    const getDynamicFrame = () => {
      if (dataset.meta.subject === "matematicas") return generateMathDynamicFrame(dataset, topicIdOpt);
      if (dataset.meta.subject === "lengua") return generateLenguaDynamicFrame(dataset, topicIdOpt);
      return generateEnglishDynamicFrame(dataset, topicIdOpt);
    };

    const activeTopicObj = topicIdOpt
      ? dataset.grammarTopics.find((t) => t.id === topicIdOpt) || null
      : null;

    const isSuperiorCuratedTopic = Boolean(
      dataset.meta &&
      dataset.meta.isSuperior &&
      activeTopicObj &&
      Array.isArray(activeTopicObj.questions) &&
      activeTopicObj.questions.length > 0
    );

    const fillSentenceSlots = (sentenceStr, answerStr) => {
      const s = String(sentenceStr || "");
      const a = String(answerStr || "").trim();
      const blankCount = (s.match(/___/g) || []).length;
      if (blankCount >= 2 && a.includes("...")) {
        const parts = a.split(/\s*\.\.\.\s*/);
        let idx = 0;
        return s.replace(/___/g, () => (parts[idx++] || parts[0] || a)).replace(/\s+([.,?!])/g, "$1").trim();
      }
      return s.replace(/___/g, a).replace(/\s+([.,?!])/g, "$1").trim();
    };

    const pickSuperiorCuratedFrame = () => {
      const f = generateCuratedFrame(dataset, topicIdOpt);
      const wrongOpt = (f.options || []).find((o) => o && o !== f.answer) || "";
      const fullSentence = fillSentenceSlots(f.sentence, f.answer);
      const wrongSentence = wrongOpt ? fillSentenceSlots(f.sentence, wrongOpt) : "";
      return Object.assign({}, f, { fullSentence, wrongSentence, wrongOpt });
    };

    const getFrame = () => {
      if (isSuperiorCuratedTopic || Math.random() < 0.45) return generateCuratedFrame(dataset, topicIdOpt);
      return getDynamicFrame();
    };

    // 1. GAP-FILL
    if (mechanicId === "gap-fill") {
      if (banks.gapFillItems && banks.gapFillItems.length && (isSuperiorCuratedTopic || Math.random() < 0.55)) {
        const filtered = topicIdOpt ? banks.gapFillItems.filter((g) => g.topicId === topicIdOpt) : [];
        if (filtered.length || !isSuperiorCuratedTopic) {
          const pool = filtered.length ? filtered : banks.gapFillItems;
          const g = pickRandom(pool);
          return {
            mechanicId,
            topicId: g.topicId || topicIdOpt || dataset.grammarTopics[0].id,
            hash: `${prefix}|gap|${g.sentence}|${g.answer}`,
            sentence: g.sentence,
            answer: g.answer,
            accepts: g.accepts || [],
            base: g.base || "escribe la forma correcta",
            keyword: g.keyword || "Pista",
            rule: g.rule
          };
        }
      }
      // Generador procedural / dinámico (Matemáticas, Lengua o Inglés)
      let f = isSuperiorCuratedTopic ? generateCuratedFrame(dataset, topicIdOpt) : getDynamicFrame();
      if (!isSuperiorCuratedTopic) {
        for (let i = 0; i < 6 && f.answer.includes("/"); i++) f = getDynamicFrame();
      }
      return {
        mechanicId,
        topicId: f.topicId,
        hash: `${prefix}|gap|${f.sentence}|${f.answer}`,
        sentence: f.sentence,
        answer: f.answer,
        accepts: f.accepts || [],
        base: f.base,
        keyword: f.keyword,
        rule: f.rule
      };
    }

    // 2. MULTIPLE CHOICE
    if (mechanicId === "multiple-choice") {
      const f = getFrame();
      return {
        mechanicId,
        topicId: f.topicId,
        hash: `${prefix}|mc|${f.sentence}|${f.answer}`,
        sentence: f.sentence,
        answer: f.answer,
        options: shuffleArray(Array.from(new Set(f.options))),
        keyword: f.keyword,
        rule: f.rule
      };
    }

    // 3. SENTENCE SCRAMBLE
    if (mechanicId === "sentence-scramble") {
      if (isSuperiorCuratedTopic) {
        const f = pickSuperiorCuratedFrame();
        const cleanFull = f.fullSentence.replace(/\s+\./g, ".").trim();
        return {
          mechanicId,
          topicId: f.topicId,
          hash: `${prefix}|ss|sup|${cleanFull}`,
          full: cleanFull,
          words: cleanFull.split(/\s+/),
          rule: f.rule
        };
      }
      if (banks.scrambleSentences && banks.scrambleSentences.length && (isLengua || Math.random() < 0.5)) {
        const sc = pickRandom(banks.scrambleSentences);
        return {
          mechanicId,
          topicId: topicIdOpt || dataset.grammarTopics[0].id,
          hash: `${prefix}|ss|${sc.full}`,
          full: sc.full,
          words: sc.words.slice(),
          rule: sc.rule
        };
      }
      const f = getDynamicFrame();
      const cleanFull = (f.fullSentence || f.sentence.replace("___", f.answer)).replace(/\s+\./g, ".").trim();
      const words = cleanFull.split(/\s+/);
      return {
        mechanicId,
        topicId: f.topicId,
        hash: `${prefix}|ss|${cleanFull}`,
        full: cleanFull,
        words,
        rule: f.rule
      };
    }

    // 4. SPOT THE MISTAKE
    if (mechanicId === "spot-mistake") {
      if (isSuperiorCuratedTopic) {
        const singleBlankQs = activeTopicObj.questions.filter((q) => (String(q.sentence || "").match(/___/g) || []).length === 1);
        const q = pickRandom(singleBlankQs.length ? singleBlankQs : activeTopicObj.questions);
        const ans = q.options[q.correct || 0];
        const badOpt = (q.options || []).find((o) => o && o !== ans && !o.includes("...")) || "wrong";
        const parts = String(q.sentence || "").split("___");
        const before = (parts[0] || "").trim().split(/\s+/).filter(Boolean);
        const after = (parts.slice(1).join(" ")).trim().split(/\s+/).filter(Boolean);
        const tokens = before.concat([badOpt], after);
        return {
          mechanicId,
          topicId: activeTopicObj.id,
          hash: `${prefix}|sm|sup|${tokens.join(" ")}`,
          tokens,
          badIndex: before.length,
          fix: ans,
          accepts: q.accepts || [],
          rule: q.explanation || q.ruleTitle || ""
        };
      }
      if (banks.curatedMistakes && banks.curatedMistakes.length && Math.random() < 0.62) {
        const filtered = topicIdOpt ? banks.curatedMistakes.filter((m) => m.topicId === topicIdOpt) : [];
        const pool = filtered.length ? filtered : banks.curatedMistakes;
        const m = pickRandom(pool);
        return {
          mechanicId,
          topicId: m.topicId || topicIdOpt || dataset.grammarTopics[0].id,
          hash: `${prefix}|sm|${m.tokens.join(" ")}`,
          tokens: m.tokens.slice(),
          badIndex: m.badIndex,
          fix: m.fix,
          accepts: m.accepts || [],
          rule: m.rule
        };
      }
      const f = getDynamicFrame();
      if (f.wrongTokens && f.wrongTokens.length) {
        const safeIdx = Math.min(Math.max(0, f.badIndex || 0), f.wrongTokens.length - 1);
        return {
          mechanicId,
          topicId: f.topicId,
          hash: `${prefix}|sm|${f.wrongTokens.join(" ")}`,
          tokens: f.wrongTokens.slice(),
          badIndex: safeIdx,
          fix: f.fixToken || f.answer,
          accepts: f.accepts || [],
          rule: f.rule
        };
      }
      if (f.wrongSample) {
        const tokens = f.wrongSample.split(/\s+/);
        const safeIdx = Math.min(Math.max(0, f.badIndex || 0), tokens.length - 1);
        return {
          mechanicId,
          topicId: f.topicId,
          hash: `${prefix}|sm|${f.wrongSample}`,
          tokens,
          badIndex: safeIdx,
          fix: f.fixToken || f.answer,
          accepts: f.accepts || [],
          rule: f.rule
        };
      }
      if (banks.curatedMistakes && banks.curatedMistakes.length) {
        const m = pickRandom(banks.curatedMistakes);
        return {
          mechanicId,
          topicId: m.topicId || topicIdOpt || dataset.grammarTopics[0].id,
          hash: `${prefix}|sm|${m.tokens.join(" ")}`,
          tokens: m.tokens.slice(),
          badIndex: m.badIndex,
          fix: m.fix,
          accepts: m.accepts || [],
          rule: m.rule
        };
      }
      // Fallback seguro desde opciones curadas
      const badOpt = f.options && f.options[1] ? f.options[1] : "error";
      const parts = f.sentence.split("___");
      const before = (parts[0] || "").trim().split(/\s+/).filter(Boolean);
      const after = (parts[1] || "").trim().split(/\s+/).filter(Boolean);
      const fbTokens = before.concat([badOpt], after);
      return {
        mechanicId,
        topicId: f.topicId,
        hash: `${prefix}|sm|fb|${fbTokens.join(" ")}`,
        tokens: fbTokens,
        badIndex: before.length,
        fix: f.answer,
        accepts: f.accepts || [],
        rule: f.rule
      };
    }

    // 5. TRUE OR FALSE
    if (mechanicId === "true-false") {
      if (isSuperiorCuratedTopic) {
        const f = pickSuperiorCuratedFrame();
        const showCorrect = Math.random() < 0.5 || !f.wrongSentence;
        const shown = showCorrect ? f.fullSentence : f.wrongSentence;
        return {
          mechanicId,
          topicId: f.topicId,
          hash: `${prefix}|tf|sup|${shown}`,
          sentence: shown,
          isCorrect: showCorrect,
          rule: showCorrect ? `¡Correcta! ${f.rule}` : `Tiene un error -> Forma correcta: «${f.fullSentence}». ${f.rule}`
        };
      }
      if (banks.trueFalseItems && banks.trueFalseItems.length && (isLengua || Math.random() < 0.5)) {
        const tf = pickRandom(banks.trueFalseItems);
        return {
          mechanicId,
          topicId: topicIdOpt || dataset.grammarTopics[0].id,
          hash: `${prefix}|tf|${tf.sentence}`,
          sentence: tf.sentence,
          isCorrect: tf.isCorrect,
          rule: tf.rule
        };
      }
      const f = getDynamicFrame();
      const showCorrect = Math.random() < 0.5 || !f.wrongSample;
      const shown = showCorrect ? f.fullSentence : f.wrongSample;
      return {
        mechanicId,
        topicId: f.topicId,
        hash: `${prefix}|tf|${shown}`,
        sentence: shown,
        isCorrect: showCorrect,
        rule: showCorrect ? `¡Correcta! ${f.rule}` : `Tiene un error -> Forma correcta: «${f.fullSentence}». ${f.rule}`
      };
    }

    // 6. MATCH THE HALVES
    if (mechanicId === "match-halves") {
      if (isSuperiorCuratedTopic) {
        const halvesPool = (banks.halvesSets && banks.halvesSets[topicIdOpt])
          ? banks.halvesSets[topicIdOpt]
          : activeTopicObj.questions.map((q) => {
              const ans = q.options[q.correct || 0];
              const s = String(q.sentence || "");
              const shortQ = s.length > 68 ? s.slice(0, 65) + "…" : s;
              return { left: shortQ, right: ans };
            });
        const pairs = shuffleArray(halvesPool).slice(0, 4);
        return {
          mechanicId,
          topicId: activeTopicObj.id,
          hash: `${prefix}|mh|sup|${pairs.map((p) => p.left).sort().join("|")}`,
          pairs
        };
      }
      const halvesObj = banks.halvesSets || {};
      let pool = halvesObj[topicIdOpt] || halvesObj.default;
      if (!pool) {
        const keys = Object.keys(halvesObj);
        pool = keys.length ? halvesObj[pickRandom(keys)] : [];
      }
      const pairs = shuffleArray(pool).slice(0, 4);
      return {
        mechanicId,
        topicId: topicIdOpt || dataset.grammarTopics[0].id,
        hash: `${prefix}|mh|${pairs.map((p) => p.left).sort().join("|")}`,
        pairs
      };
    }

    // 7. VERB SPRINT
    if (mechanicId === "verb-sprint") {
      if (isSuperiorCuratedTopic) {
        const f = pickSuperiorCuratedFrame();
        return {
          mechanicId,
          topicId: f.topicId,
          hash: `${prefix}|vs|sup|${f.sentence}|${f.answer}`,
          base: f.sentence,
          promptLabel: `${activeTopicObj.title}${f.base ? " · Verbo: " + f.base : ""}`,
          answer: f.answer,
          accepts: f.accepts || [],
          rule: f.rule
        };
      }
      if (dataset.meta.subject === "matematicas" && Math.random() < 0.5) {
        const f = generateMathDynamicFrame(dataset, topicIdOpt);
        const expr = f.sentence.replace(/^[^:]+:\s*/, "").replace(/\s*=\s*___.*$/, "").trim();
        return {
          mechanicId,
          topicId: f.topicId,
          hash: `${prefix}|vs|math|${expr}|${f.answer}`,
          base: expr,
          promptLabel: f.keyword || "Cálculo rápido",
          answer: f.answer,
          accepts: f.accepts || [],
          rule: f.rule
        };
      }
      if (isLengua && banks.verbSprintItems && banks.verbSprintItems.length) {
        const item = pickRandom(banks.verbSprintItems);
        return {
          mechanicId,
          topicId: topicIdOpt || dataset.grammarTopics[0].id,
          hash: `${prefix}|vs|${item.base}|${item.promptLabel}`,
          base: item.base,
          promptLabel: item.promptLabel,
          answer: item.answer,
          rule: item.note
        };
      }
      const v = pickRandom(banks.verbs);
      const forms = dataset.meta.course === "1-eso"
        ? [
            { label: "Past Simple (2.ª columna / -ed)", ans: v.past },
            { label: "Gerundio (-ing)", ans: v.ing },
            { label: "3.ª persona Present Simple (-s/-es)", ans: v.third }
          ]
        : [
            { label: "Past Simple (2.ª columna / -ed)", ans: v.past },
            { label: "Past Participle (3.ª columna)", ans: v.part },
            { label: "Gerundio (-ing)", ans: v.ing }
          ];
      const chosen = pickRandom(forms);
      return {
        mechanicId,
        topicId: topicIdOpt || dataset.grammarTopics[0].id,
        hash: `${prefix}|vs|${v.base}|${chosen.label}`,
        base: v.base,
        promptLabel: chosen.label,
        answer: chosen.ans,
        rule: `Del verbo '${v.base}', la forma pedida (${chosen.label}) es '${chosen.ans}'.`
      };
    }

    // 8. TIME EXPRESSION / CONECTOR
    if (mechanicId === "time-expression") {
      if (isSuperiorCuratedTopic) {
        if (Array.isArray(activeTopicObj.timeExpressions) && activeTopicObj.timeExpressions.length) {
          const te = pickRandom(activeTopicObj.timeExpressions);
          return {
            mechanicId,
            topicId: activeTopicObj.id,
            hash: `${prefix}|te|sup|${te.sentence}`,
            sentence: te.sentence,
            answer: te.correct,
            options: shuffleArray([te.correct].concat(te.distractors)),
            rule: te.rule
          };
        }
        const f = pickSuperiorCuratedFrame();
        return {
          mechanicId,
          topicId: f.topicId,
          hash: `${prefix}|te|supq|${f.sentence}|${f.answer}`,
          sentence: f.sentence,
          answer: f.answer,
          options: shuffleArray(Array.from(new Set(f.options))),
          rule: f.rule
        };
      }
      if (isLengua && banks.timeExpressions && banks.timeExpressions.length) {
        const te = pickRandom(banks.timeExpressions);
        return {
          mechanicId,
          topicId: topicIdOpt || dataset.grammarTopics[0].id,
          hash: `${prefix}|te|${te.sentence}`,
          sentence: te.sentence,
          answer: te.correct,
          options: shuffleArray([te.correct].concat(te.distractors)),
          rule: te.rule
        };
      }
      const subj = pickRandom(banks.subjects);
      const verb = pickRandom(banks.verbs);
      const roll = Math.random();
      if (roll < 0.34) {
        const ans = pickRandom(banks.pcMarkers);
        return {
          mechanicId,
          topicId: topicIdOpt || dataset.grammarTopics[0].id,
          hash: `${prefix}|te|pc|${subj.text}|${verb.base}|${ans}`,
          sentence: `${subj.text} ${subj.bePres} ${verb.ing} ${verb.obj} ___.`,
          answer: ans,
          options: shuffleArray([ans, "yesterday", "usually", "two days ago"]),
          rule: `El Present Continuous (${subj.bePres} ${verb.ing}) encaja con '${ans}'.`
        };
      }
      if (roll < 0.67) {
        const ans = pickRandom(banks.pastMarkers);
        return {
          mechanicId,
          topicId: topicIdOpt || dataset.grammarTopics[0].id,
          hash: `${prefix}|te|past|${subj.text}|${verb.base}|${ans}`,
          sentence: `${subj.text} ${verb.past} ${verb.obj} ___.`,
          answer: ans,
          options: shuffleArray([ans, "right now", "usually", "at the moment"]),
          rule: `El Past Simple (${verb.past}) se acompaña de marcadores pasados como '${ans}'.`
        };
      }
      const ans = pickRandom(["usually", "always", "often"]);
      return {
        mechanicId,
        topicId: topicIdOpt || dataset.grammarTopics[0].id,
        hash: `${prefix}|te|ps|${subj.text}|${verb.base}|${ans}`,
        sentence: `${subj.text} ___ ${subj.is3s ? verb.third : verb.base} ${verb.obj}.`,
        answer: ans,
        options: shuffleArray([ans, "yesterday", "right now", "last week"]),
        rule: `El Present Simple de rutina encaja con adverbios de frecuencia como '${ans}'.`
      };
    }

    // 9. COMP & SUP BUILDER / TALLER DE FORMAS
    if (mechanicId === "comp-sup-builder") {
      if (isSuperiorCuratedTopic) {
        const f = pickSuperiorCuratedFrame();
        return {
          mechanicId,
          topicId: f.topicId,
          hash: `${prefix}|csb|sup|${f.sentence}|${f.answer}`,
          kindLabel: activeTopicObj.title,
          base: f.sentence,
          targetType: `Escribe la forma correcta${f.base ? " (" + f.base + ")" : ""}`,
          sentenceHint: f.keyword || "",
          answer: f.answer,
          accepts: f.accepts || [],
          rule: f.rule
        };
      }
      if (isLengua && banks.builderItems && banks.builderItems.length) {
        const b = pickRandom(banks.builderItems);
        return {
          mechanicId,
          topicId: topicIdOpt || dataset.grammarTopics[0].id,
          hash: `${prefix}|csb|${b.base}|${b.answer}`,
          kindLabel: b.kindLabel,
          base: b.base,
          targetType: b.targetType,
          answer: b.answer,
          rule: b.note
        };
      }
      if (banks.adverbsList && banks.adverbsList.length && Math.random() < 0.32) {
        const adv = pickRandom(banks.adverbsList);
        return {
          mechanicId,
          topicId: topicIdOpt || dataset.grammarTopics[0].id,
          hash: `${prefix}|adv|${adv.adj}|${adv.adv}`,
          kindLabel: "Adverbio de modo",
          base: adv.adj,
          targetType: "Transforma el adjetivo en adverbio",
          sentenceHint: adv.sentence,
          answer: adv.adv,
          rule: adv.rule
        };
      }
      const adj = pickRandom(banks.compSupAdj);
      const askSup = Math.random() < 0.5;
      return {
        mechanicId,
        topicId: topicIdOpt || dataset.grammarTopics[0].id,
        hash: `${prefix}|csb|${adj.base}|${askSup ? "sup" : "comp"}`,
        kindLabel: askSup ? "Superlativo (con 'the')" : "Comparativo (sin 'than')",
        base: adj.base,
        targetType: askSup ? "Escribe el Superlativo" : "Escribe el Comparativo",
        answer: askSup ? adj.sup : adj.comp,
        rule: adj.note
      };
    }

    // 10. MODAL SCENARIOS / CASOS DE ORTOGRAFÍA
    if (mechanicId === "modal-scenarios") {
      if (isSuperiorCuratedTopic) {
        const f = pickSuperiorCuratedFrame();
        return {
          mechanicId,
          topicId: f.topicId,
          hash: `${prefix}|mod|sup|${f.sentence}|${f.answer}`,
          situation: `Contexto de examen · ${activeTopicObj.title}`,
          sentence: f.sentence,
          answer: f.answer,
          options: shuffleArray(Array.from(new Set(f.options))),
          rule: f.rule
        };
      }
      const sc = pickRandom(banks.modalScenarios);
      const correctStr = sc.options[sc.correct];
      return {
        mechanicId,
        topicId: topicIdOpt || dataset.grammarTopics[0].id,
        hash: `${prefix}|mod|${sc.sentence}`,
        situation: sc.situation,
        sentence: sc.sentence,
        answer: correctStr,
        options: shuffleArray(sc.options.slice()),
        rule: sc.rule
      };
    }

    // 11. MEMORY CARDS (4 pares en Stage/Infinito)
    if (mechanicId === "memory-cards") {
      const pairs = shuffleArray(vocabPool).slice(0, 4);
      return {
        mechanicId,
        hash: `${prefix}|mem|${pairs.map((p) => p.en).sort().join("|")}`,
        pairs
      };
    }

    // 12. DRAG & DROP (4 pares en Stage/Infinito)
    if (mechanicId === "drag-drop") {
      const pairs = shuffleArray(vocabPool).slice(0, 4);
      return {
        mechanicId,
        hash: `${prefix}|dnd|${pairs.map((p) => p.en).sort().join("|")}`,
        pairs
      };
    }

    // 13. ODD ONE OUT
    if (mechanicId === "odd-one-out") {
      if (banks.oddOneOutItems && banks.oddOneOutItems.length && (isLengua || Math.random() < 0.72)) {
        const item = pickRandom(banks.oddOneOutItems);
        const options = shuffleArray(item.words.map((w) => ({
          en: w,
          es: w === item.intruder ? item.rule : item.groupHint || "",
          icon: item.icon || "🔎"
        })));
        return {
          mechanicId,
          hash: `${prefix}|oddcur|${item.words.join("|")}`,
          customExplanation: `La palabra intrusa es «${item.intruder}»: ${item.rule}`,
          intruder: { en: item.intruder, es: item.rule },
          options
        };
      }
      const cats = dataset.vocabularyCategories || [];
      const baseCat = (vocabCatIdOpt && vocabCatIdOpt !== "all")
        ? (cats.find((c) => c.id === vocabCatIdOpt) || pickRandom(cats))
        : pickRandom(cats);
      const otherCats = cats.filter((c) => c.id !== baseCat.id);
      const intruderCat = pickRandom(otherCats.length ? otherCats : cats);
      const three = shuffleArray(baseCat.items).slice(0, 3);
      const intruder = pickRandom(intruderCat.items);
      const options = shuffleArray(three.concat([intruder]));
      return {
        mechanicId,
        hash: `${prefix}|odd|${baseCat.id}|${intruder.en}|${three.map((x) => x.en).sort().join(",")}`,
        baseCatTitle: baseCat.title,
        intruderCatTitle: intruderCat.title,
        intruder,
        options
      };
    }

    // 14. HANGMAN
    if (mechanicId === "hangman") {
      const alphaPool = vocabPool.filter((it) => (it.en.match(/[a-záéíóúñ]/gi) || []).length >= 3);
      const item = pickRandom(alphaPool.length ? alphaPool : vocabPool);
      return {
        mechanicId,
        hash: `${prefix}|hm|${item.en}`,
        word: item.en,
        hint: item.es,
        icon: item.icon
      };
    }

    // 15. WORD SCRAMBLE
    if (mechanicId === "word-scramble") {
      // Preferimos conceptos alfabéticos de 4 a 16 letras sin símbolos matemáticos complejos
      const good = vocabPool.filter((it) => {
        const clean = it.en.replace(/\s+/g, "");
        return clean.length >= 4 && clean.length <= 16 && /^[a-záéíóúñ.]+$/i.test(clean);
      });
      const fallbackAlpha = vocabPool.filter((it) => (it.en.match(/[a-záéíóúñ]/gi) || []).length >= 3);
      const item = pickRandom(good.length ? good : (fallbackAlpha.length ? fallbackAlpha : vocabPool));
      return {
        mechanicId,
        hash: `${prefix}|ws|${item.en}`,
        word: item.en,
        hint: item.es,
        icon: item.icon
      };
    }

    // 16. LISTENING CHALLENGE
    const item = pickRandom(vocabPool);
    const distractors = shuffleArray(allVocab.filter((x) => x.en !== item.en)).slice(0, 3);
    return {
      mechanicId: "listening-challenge",
      hash: `${prefix}|lis|${item.en}`,
      item,
      options: shuffleArray([item].concat(distractors))
    };
  }

  function buildActivityChallenge(dataset, mechanicId, topicIdOpt, vocabCatIdOpt, seenSet) {
    let candidate = null;
    for (let attempt = 0; attempt < 36; attempt++) {
      candidate = buildChallengeOnce(dataset, mechanicId, topicIdOpt, vocabCatIdOpt);
      if (!seenSet || !seenSet.has(candidate.hash)) {
        return candidate;
      }
    }
    return candidate;
  }

  /* ==========================================================================
     RENDERIZADORES DE LAS 16 MECÁNICAS DE JUEGO
     ========================================================================== */
  function renderChallenge(container, ch, dataset, cb) {
    clearActiveTimers();
    container.innerHTML = "";
    const subject = dataset.meta.subject;
    const isSpanish = subject !== "ingles";
    const labels = dataset.meta.labels;
    const langCode = dataset.meta.langCode || (isSpanish ? "es-ES" : "en-GB");

    // Helper para evitar que Enter dentro de un <input> salte el banner de éxito
    const bindInputEnter = (inputEl, handler) => {
      inputEl.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          e.stopPropagation();
          handler();
        }
      });
    };

    const buildHintToggleHtml = (hintHtml) => {
      if (!hintHtml) return "";
      return `
        <div class="hint-toggle-wrap">
          <button type="button" class="hint-toggle-btn" aria-expanded="false">💡 Ver pista</button>
          <div class="hint-reveal-box" hidden>${hintHtml}</div>
        </div>
      `;
    };

    const wireHintToggles = (root) => {
      root.querySelectorAll(".hint-toggle-wrap").forEach((wrap) => {
        const toggleBtn = wrap.querySelector(".hint-toggle-btn");
        const box = wrap.querySelector(".hint-reveal-box");
        if (!toggleBtn || !box) return;
        toggleBtn.addEventListener("click", () => {
          const isHidden = box.hasAttribute("hidden");
          if (isHidden) {
            box.removeAttribute("hidden");
            toggleBtn.setAttribute("aria-expanded", "true");
            toggleBtn.textContent = "🙈 Ocultar pista";
          } else {
            box.setAttribute("hidden", "");
            toggleBtn.setAttribute("aria-expanded", "false");
            toggleBtn.textContent = "💡 Ver pista";
          }
        });
      });
    };

    /* --- 1. GAP-FILL --- */
    if (ch.mechanicId === "gap-fill") {
      const sentenceHtml = escapeHtml(ch.sentence).replace(/___/g, '<span class="gap-blank">_____</span>');
      const gapHintParts = [];
      if (ch.keyword) gapHintParts.push(`<span>💡 <strong>Pista:</strong> ${escapeHtml(ch.keyword)}</span>`);
      if (ch.base) gapHintParts.push(`<span>🔑 <strong>Clave:</strong> <strong>${escapeHtml(ch.base)}</strong></span>`);
      const gapHintHtml = buildHintToggleHtml(gapHintParts.join(" · "));
      container.innerHTML = `
        <div class="quiz-prompt-label">✍️ Completa el hueco escribiendo la respuesta exacta</div>
        <div class="quiz-sentence">${sentenceHtml}</div>
        ${gapHintHtml}
        <div class="gap-input-row">
          <input type="text" class="text-input" id="engGapInput" placeholder="Escribe tu respuesta aquí..." autocomplete="off" spellcheck="false" />
          <button type="button" class="btn-3d btn-purple" id="engGapCheck">Comprobar</button>
        </div>
      `;
      wireHintToggles(container);
      const input = container.querySelector("#engGapInput");
      const btn = container.querySelector("#engGapCheck");
      setTimeout(() => input.focus(), 40);

      const submit = () => {
        if (input.disabled) return;
        const val = input.value.trim();
        if (!val) return;
        input.disabled = true;
        btn.disabled = true;
        if (isEquivalentAnswer(val, ch.answer, subject, ch.accepts)) {
          input.classList.add("correct");
          cb.onSuccess(100, "¡Exacto! +100 XP", ch.rule);
        } else {
          input.classList.add("wrong");
          cb.onFailure({
            title: "Revisa la respuesta paso a paso",
            userAnswer: val,
            correctAnswer: ch.answer,
            explanation: ch.rule
          });
        }
      };
      btn.addEventListener("click", submit);
      bindInputEnter(input, submit);
      return;
    }

    /* --- 2. MULTIPLE CHOICE --- */
    if (ch.mechanicId === "multiple-choice") {
      const letters = ["A", "B", "C", "D"];
      const sentenceHtml = escapeHtml(ch.sentence).replace(/___/g, '<span class="gap-blank">_____</span>');
      const mcHintHtml = ch.keyword
        ? buildHintToggleHtml(`🔑 <strong>Pista:</strong> ${escapeHtml(ch.keyword)}`)
        : "";
      container.innerHTML = `
        <div class="quiz-prompt-label">🎯 Selecciona la opción correcta</div>
        <div class="quiz-sentence">${sentenceHtml}</div>
        ${mcHintHtml}
        <div class="options-grid" id="engMcGrid"></div>
      `;
      wireHintToggles(container);
      const grid = container.querySelector("#engMcGrid");
      let locked = false;
      ch.options.forEach((opt, idx) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "option-btn";
        b.innerHTML = `<span class="option-letter">${letters[idx] || idx + 1}</span><span>${escapeHtml(opt)}</span>`;
        b.addEventListener("click", () => {
          if (locked) return;
          locked = true;
          grid.querySelectorAll(".option-btn").forEach((x) => { x.disabled = true; });
          if (opt === ch.answer) {
            b.classList.add("correct");
            cb.onSuccess(100, "¡Clavado! +100 XP", ch.rule);
          } else {
            b.classList.add("wrong");
            grid.querySelectorAll(".option-btn").forEach((x) => {
              if (x.lastElementChild.textContent === ch.answer) x.classList.add("correct");
            });
            cb.onFailure({
              title: "¡Opción incorrecta! Mira por qué",
              userAnswer: opt,
              correctAnswer: ch.answer,
              explanation: ch.rule
            });
          }
        });
        grid.appendChild(b);
      });
      return;
    }

    /* --- 3. SENTENCE SCRAMBLE --- */
    if (ch.mechanicId === "sentence-scramble") {
      const shuffled = shuffleArray(ch.words.map((w, i) => ({ id: i, text: w })));
      const selected = [];
      let locked = false;

      container.innerHTML = `
        <div class="quiz-prompt-label">🧱 Pulsa los bloques en orden para construir la oración correcta</div>
        <div class="scramble-answer-zone" id="engScrambleZone"></div>
        <div class="scramble-bank" id="engScrambleBank"></div>
        <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
          <button type="button" class="btn-3d btn-outline" id="engScrambleClear">Limpiar</button>
          <button type="button" class="btn-3d btn-purple" id="engScrambleCheck">Comprobar frase</button>
        </div>
      `;
      const zone = container.querySelector("#engScrambleZone");
      const bank = container.querySelector("#engScrambleBank");

      const redraw = () => {
        zone.innerHTML = "";
        if (!selected.length) {
          zone.innerHTML = '<span style="color:var(--text-muted); font-weight:700; font-size:0.9rem;">Toca las palabras de abajo para formar la frase aquí...</span>';
        } else {
          selected.forEach((tok, idx) => {
            const chip = document.createElement("button");
            chip.type = "button";
            chip.className = "word-chip in-answer";
            chip.textContent = tok.text;
            chip.addEventListener("click", () => {
              if (locked) return;
              cb.onClickSound();
              selected.splice(idx, 1);
              redraw();
            });
            zone.appendChild(chip);
          });
        }
        bank.innerHTML = "";
        shuffled.forEach((tok) => {
          const isUsed = selected.some((s) => s.id === tok.id);
          const chip = document.createElement("button");
          chip.type = "button";
          chip.className = "word-chip" + (isUsed ? " used" : "");
          chip.textContent = tok.text;
          chip.disabled = isUsed || locked;
          chip.addEventListener("click", () => {
            if (locked || isUsed) return;
            cb.onClickSound();
            selected.push(tok);
            redraw();
          });
          bank.appendChild(chip);
        });
      };
      redraw();

      container.querySelector("#engScrambleClear").addEventListener("click", () => {
        if (locked) return;
        selected.length = 0;
        redraw();
      });

      container.querySelector("#engScrambleCheck").addEventListener("click", () => {
        if (locked || !selected.length) return;
        locked = true;
        const built = selected.map((s) => s.text).join(" ");
        if (normalizeAnswer(built) === normalizeAnswer(ch.full)) {
          zone.style.borderColor = "var(--green)";
          cb.onSuccess(110, "¡Orden perfecto! +110 XP", ch.rule);
        } else {
          zone.style.borderColor = "var(--red)";
          cb.onFailure({
            title: "Revisa el orden de los bloques",
            userAnswer: built,
            correctAnswer: ch.full,
            explanation: ch.rule
          });
        }
      });
      return;
    }

    /* --- 4. SPOT THE MISTAKE --- */
    if (ch.mechanicId === "spot-mistake") {
      let pickedIndex = -1;
      let locked = false;
      container.innerHTML = `
        <div class="quiz-prompt-label">🔍 Paso 1: Haz clic en la palabra INCORRECTA · Paso 2: Escribe su corrección</div>
        <div class="mistake-sentence" id="engMistakeWords"></div>
        <div class="gap-input-row" id="engMistakeFixRow" style="display:none;">
          <input type="text" class="text-input" id="engMistakeInput" placeholder="Escribe la palabra corregida..." autocomplete="off" spellcheck="false" />
          <button type="button" class="btn-3d btn-purple" id="engMistakeCheck">Corregir</button>
        </div>
      `;
      const wordsWrap = container.querySelector("#engMistakeWords");
      const fixRow = container.querySelector("#engMistakeFixRow");
      const fixInput = container.querySelector("#engMistakeInput");
      const fixBtn = container.querySelector("#engMistakeCheck");

      ch.tokens.forEach((tok, idx) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "mistake-word";
        b.textContent = tok;
        b.addEventListener("click", () => {
          if (locked) return;
          cb.onClickSound();
          if (idx === ch.badIndex) {
            pickedIndex = idx;
            wordsWrap.querySelectorAll(".mistake-word").forEach((x, i) => {
              x.classList.remove("picked", "wrong-pick");
              if (i === idx) x.classList.add("picked");
            });
            fixRow.style.display = "flex";
            setTimeout(() => fixInput.focus(), 40);
          } else {
            b.classList.add("wrong-pick");
            setTimeout(() => b.classList.remove("wrong-pick"), 450);
            pickedIndex = ch.badIndex;
            wordsWrap.querySelectorAll(".mistake-word").forEach((x, i) => {
              x.classList.remove("picked");
              if (i === ch.badIndex) x.classList.add("picked");
            });
            fixRow.style.display = "flex";
            cb.onFailure({
              title: "Esa parte era correcta",
              userAnswer: `Pulsaste «${tok}»`,
              correctAnswer: `El error está en «${ch.tokens[ch.badIndex]}» → «${ch.fix}»`,
              explanation: `${ch.rule} (Ahora escribe «${ch.fix}» en la caja para completar la corrección).`,
              advanceOnClose: false
            });
          }
        });
        wordsWrap.appendChild(b);
      });

      const verifyFix = () => {
        if (locked || pickedIndex !== ch.badIndex) return;
        const val = fixInput.value.trim();
        if (!val) return;
        locked = true;
        fixInput.disabled = true;
        fixBtn.disabled = true;
        const targetBtn = wordsWrap.children[ch.badIndex];
        const badTok = ch.tokens[ch.badIndex] || "";
        const strictPunct = /[,;:]$/.test(badTok) || /[,;:]$/.test(ch.fix || "");
        if (isEquivalentAnswer(val, ch.fix, subject, ch.accepts, strictPunct)) {
          fixInput.classList.add("correct");
          if (targetBtn) targetBtn.classList.add("correct-pick");
          cb.onSuccess(120, "¡Error cazado y corregido! +120 XP", ch.rule);
        } else {
          fixInput.classList.add("wrong");
          cb.onFailure({
            title: "Cazaste el error, pero falla la corrección",
            userAnswer: val,
            correctAnswer: ch.fix,
            explanation: ch.rule
          });
        }
      };
      fixBtn.addEventListener("click", verifyFix);
      bindInputEnter(fixInput, verifyFix);
      return;
    }

    /* --- 5. TRUE OR FALSE --- */
    if (ch.mechanicId === "true-false") {
      let locked = false;
      const trueLbl = isSpanish ? "✅ Correcta" : "✅ Correcta (True)";
      const falseLbl = isSpanish ? "❌ Incorrecta" : "❌ Incorrecta (False)";
      container.innerHTML = `
        <div class="quiz-prompt-label">⚖️ ¿Esta oración es 100 % correcta o esconde un error?</div>
        <div class="quiz-sentence">${escapeHtml(ch.sentence)}</div>
        <div class="tf-grid">
          <button type="button" class="tf-btn tf-true" id="engTfTrue">${trueLbl}</button>
          <button type="button" class="tf-btn tf-false" id="engTfFalse">${falseLbl}</button>
        </div>
      `;
      const btnT = container.querySelector("#engTfTrue");
      const btnF = container.querySelector("#engTfFalse");
      const choose = (choice) => {
        if (locked) return;
        locked = true;
        btnT.disabled = true;
        btnF.disabled = true;
        if (choice === ch.isCorrect) {
          cb.onSuccess(90, "¡Buen ojo! +90 XP", ch.rule);
        } else {
          cb.onFailure({
            title: "¡Cuidado con la trampa!",
            userAnswer: choice ? trueLbl.replace("✅ ", "") : falseLbl.replace("❌ ", ""),
            correctAnswer: ch.isCorrect ? trueLbl.replace("✅ ", "") : falseLbl.replace("❌ ", ""),
            explanation: ch.rule
          });
        }
      };
      btnT.addEventListener("click", () => choose(true));
      btnF.addEventListener("click", () => choose(false));
      return;
    }

    /* --- 6. MATCH THE HALVES --- */
    if (ch.mechanicId === "match-halves") {
      let selectedLeft = null;
      let matched = 0;
      let hadError = false;
      const rightItems = shuffleArray(ch.pairs.map((p, i) => ({ idx: i, text: p.right })));

      container.innerHTML = `
        <div class="quiz-prompt-label">🔗 Toca un inicio a la izquierda y únelo con su final correcto a la derecha</div>
        <div class="halves-grid">
          <div class="halves-col" id="engHalvesLeft"></div>
          <div class="halves-col" id="engHalvesRight"></div>
        </div>
      `;
      const leftCol = container.querySelector("#engHalvesLeft");
      const rightCol = container.querySelector("#engHalvesRight");

      ch.pairs.forEach((p, idx) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "half-btn";
        b.textContent = p.left;
        b.dataset.idx = String(idx);
        b.addEventListener("click", () => {
          if (b.classList.contains("matched")) return;
          cb.onClickSound();
          leftCol.querySelectorAll(".half-btn").forEach((x) => x.classList.remove("selected"));
          b.classList.add("selected");
          selectedLeft = { idx, el: b };
        });
        leftCol.appendChild(b);
      });

      rightItems.forEach((r) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "half-btn";
        b.textContent = r.text;
        b.addEventListener("click", () => {
          if (!selectedLeft || b.classList.contains("matched")) return;
          if (selectedLeft.idx === r.idx) {
            selectedLeft.el.classList.remove("selected");
            selectedLeft.el.classList.add("matched");
            b.classList.add("matched");
            selectedLeft = null;
            matched++;
            playTone("correct", cb.soundEnabled());
            if (matched === ch.pairs.length) {
              const xp = hadError ? 90 : 120;
              cb.onSuccess(xp, `¡Todas las parejas unidas! +${xp} XP`, "Has conectado correctamente los 4 bloques.");
            }
          } else {
            hadError = true;
            b.classList.add("wrong");
            setTimeout(() => b.classList.remove("wrong"), 420);
            const targetPair = ch.pairs[selectedLeft.idx];
            cb.onFailure({
              title: "Esas dos mitades no encajan",
              userAnswer: `«${targetPair.left} ${r.text}»`,
              correctAnswer: `«${targetPair.left} ${targetPair.right}»`,
              explanation: `El inicio «${targetPair.left}» se completa con «${targetPair.right}» (mientras que «${r.text}» va con «${ch.pairs[r.idx].left}»).`,
              advanceOnClose: false
            });
          }
        });
        rightCol.appendChild(b);
      });
      return;
    }

    /* --- 7. VERB SPRINT (15s) --- */
    if (ch.mechanicId === "verb-sprint") {
      let timeLeft = 15.0;
      let locked = false;
      const sprintTitle = subject === "matematicas"
        ? "⚡ Sprint de Cálculo · ¡Resuelve antes de que el reloj llegue a cero!"
        : (subject === "lengua"
          ? "⚡ Sprint Verbal · ¡Conjuga antes de que el reloj llegue a cero!"
          : "⚡ Verb Sprint · ¡Conjuga antes de que el reloj llegue a cero!");
      container.innerHTML = `
        <div class="quiz-prompt-label">${sprintTitle}</div>
        <div class="sprint-timer-bar"><div class="sprint-timer-fill" id="engSprintFill" style="width:100%;"></div></div>
        <div class="sprint-verb-card">
          <div class="sprint-target-tag">${escapeHtml(ch.promptLabel)}</div>
          <div class="sprint-verb-big">${escapeHtml(ch.base)}</div>
          <div style="font-size:0.86rem; font-weight:800; color:var(--text-muted);" id="engSprintSec">⏱️ 15.0 s</div>
        </div>
        <div class="gap-input-row">
          <input type="text" class="text-input" id="engSprintInput" placeholder="Escribe la respuesta rápida..." autocomplete="off" spellcheck="false" />
          <button type="button" class="btn-3d btn-orange" id="engSprintCheck">Enviar ⚡</button>
        </div>
      `;
      const fill = container.querySelector("#engSprintFill");
      const secEl = container.querySelector("#engSprintSec");
      const input = container.querySelector("#engSprintInput");
      const btn = container.querySelector("#engSprintCheck");
      setTimeout(() => input.focus(), 40);

      activeSprintTimer = setInterval(() => {
        timeLeft = Math.max(0, timeLeft - 0.1);
        const pct = (timeLeft / 15) * 100;
        fill.style.width = pct + "%";
        secEl.textContent = `⏱️ ${timeLeft.toFixed(1)} s`;
        if (timeLeft <= 4) fill.classList.add("danger");
        if (timeLeft <= 0 && !locked) {
          locked = true;
          clearActiveTimers();
          input.disabled = true;
          btn.disabled = true;
          cb.onFailure({
            title: "⏱️ ¡Tiempo agotado!",
            userAnswer: input.value.trim() || "⏱️ Sin responder a tiempo",
            correctAnswer: ch.answer,
            explanation: ch.rule
          });
        }
      }, 100);

      const submit = () => {
        if (locked) return;
        const val = input.value.trim();
        if (!val) return;
        locked = true;
        clearActiveTimers();
        input.disabled = true;
        btn.disabled = true;
        if (isEquivalentAnswer(val, ch.answer, subject, ch.accepts)) {
          input.classList.add("correct");
          const bonus = timeLeft > 8 ? 130 : 100;
          cb.onSuccess(bonus, `¡Rayo! +${bonus} XP`, ch.rule);
        } else {
          input.classList.add("wrong");
          cb.onFailure({
            title: "Revisa la respuesta del Sprint",
            userAnswer: val,
            correctAnswer: ch.answer,
            explanation: ch.rule
          });
        }
      };
      btn.addEventListener("click", submit);
      bindInputEnter(input, submit);
      return;
    }

    /* --- 8. TIME EXPRESSION / CONECTOR --- */
    if (ch.mechanicId === "time-expression") {
      const letters = ["A", "B", "C", "D"];
      const sentenceHtml = escapeHtml(ch.sentence).replace(/___/g, '<span class="gap-blank">_____</span>');
      const tePrompt = subject === "matematicas"
        ? "🧮 Elige el resultado, signo o propiedad que completa la igualdad"
        : (subject === "lengua"
          ? "🕰️ Elige el conector o nexo que da sentido a la oración"
          : "🕰️ Elige la «palabra chivata» que encaja con este tiempo verbal");
      container.innerHTML = `
        <div class="quiz-prompt-label">${tePrompt}</div>
        <div class="quiz-sentence">${sentenceHtml}</div>
        <div class="options-grid" id="engTeGrid"></div>
      `;
      const grid = container.querySelector("#engTeGrid");
      let locked = false;
      ch.options.forEach((opt, idx) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "option-btn";
        b.innerHTML = `<span class="option-letter">${letters[idx]}</span><span>${escapeHtml(opt)}</span>`;
        b.addEventListener("click", () => {
          if (locked) return;
          locked = true;
          grid.querySelectorAll(".option-btn").forEach((x) => { x.disabled = true; });
          if (opt === ch.answer) {
            b.classList.add("correct");
            cb.onSuccess(100, "¡Pieza clave detectada! +100 XP", ch.rule);
          } else {
            b.classList.add("wrong");
            grid.querySelectorAll(".option-btn").forEach((x) => {
              if (x.lastElementChild.textContent === ch.answer) x.classList.add("correct");
            });
            cb.onFailure({
              title: "Atención a la pieza clave",
              userAnswer: opt,
              correctAnswer: ch.answer,
              explanation: ch.rule
            });
          }
        });
        grid.appendChild(b);
      });
      return;
    }

    /* --- 9. COMP & SUP BUILDER / TALLER DE FORMAS --- */
    if (ch.mechanicId === "comp-sup-builder") {
      const hintHtml = ch.sentenceHint
        ? buildHintToggleHtml(`💡 <strong>Contexto de ayuda:</strong> ${escapeHtml(ch.sentenceHint).replace(/___/g, '<span class="gap-blank">_____</span>')}`)
        : "";
      container.innerHTML = `
        <div class="quiz-prompt-label">📏 ${escapeHtml(ch.targetType)}</div>
        <div class="sprint-verb-card">
          <div class="sprint-target-tag">${escapeHtml(ch.kindLabel)}</div>
          <div class="sprint-verb-big">${escapeHtml(ch.base)}</div>
        </div>
        ${hintHtml}
        <div class="gap-input-row">
          <input type="text" class="text-input" id="engCsbInput" placeholder="Escribe la forma transformada..." autocomplete="off" spellcheck="false" />
          <button type="button" class="btn-3d btn-purple" id="engCsbCheck">Comprobar</button>
        </div>
      `;
      wireHintToggles(container);
      const input = container.querySelector("#engCsbInput");
      const btn = container.querySelector("#engCsbCheck");
      setTimeout(() => input.focus(), 40);

      const submit = () => {
        if (input.disabled) return;
        const val = input.value.trim();
        if (!val) return;
        input.disabled = true;
        btn.disabled = true;
        if (isEquivalentAnswer(val, ch.answer, subject)) {
          input.classList.add("correct");
          cb.onSuccess(110, "¡Transformación impecable! +110 XP", ch.rule);
        } else {
          input.classList.add("wrong");
          cb.onFailure({
            title: "Repasa esta transformación",
            userAnswer: val,
            correctAnswer: ch.answer,
            explanation: ch.rule
          });
        }
      };
      btn.addEventListener("click", submit);
      bindInputEnter(input, submit);
      return;
    }

    /* --- 10. MODAL SCENARIOS / CASOS REALES --- */
    if (ch.mechanicId === "modal-scenarios") {
      const letters = ["A", "B", "C", "D"];
      const sentenceHtml = escapeHtml(ch.sentence).replace(/___/g, '<span class="gap-blank">_____</span>');
      container.innerHTML = `
        <div class="quiz-prompt-label">🚦 Lee el contexto y elige la opción correcta</div>
        <div class="scenario-box">${escapeHtml(ch.situation)}</div>
        <div class="quiz-sentence">${sentenceHtml}</div>
        <div class="options-grid" id="engModGrid"></div>
      `;
      const grid = container.querySelector("#engModGrid");
      let locked = false;
      ch.options.forEach((opt, idx) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "option-btn";
        b.innerHTML = `<span class="option-letter">${letters[idx]}</span><span>${escapeHtml(opt)}</span>`;
        b.addEventListener("click", () => {
          if (locked) return;
          locked = true;
          grid.querySelectorAll(".option-btn").forEach((x) => { x.disabled = true; });
          if (opt === ch.answer) {
            b.classList.add("correct");
            cb.onSuccess(100, "¡Decisión acertada! +100 XP", ch.rule);
          } else {
            b.classList.add("wrong");
            grid.querySelectorAll(".option-btn").forEach((x) => {
              if (x.lastElementChild.textContent === ch.answer) x.classList.add("correct");
            });
            cb.onFailure({
              title: "Revisa el caso práctico",
              userAnswer: opt,
              correctAnswer: ch.answer,
              explanation: ch.rule
            });
          }
        });
        grid.appendChild(b);
      });
      return;
    }

    /* --- 11. MEMORY CARDS (4 parejas inline para Modo Infinito) --- */
    if (mechanicIdIs(ch, "memory-cards")) {
      const cards = [];
      ch.pairs.forEach((p, idx) => {
        cards.push({ pairId: idx, side: "en", label: p.en, icon: p.icon });
        cards.push({ pairId: idx, side: "es", label: p.es, icon: p.icon });
      });
      const deck = shuffleArray(cards);
      let first = null;
      let busy = false;
      let found = 0;
      const failCountByPair = {};

      container.innerHTML = `
        <div class="quiz-prompt-label">🃏 Empareja las 4 parejas en 3D (${escapeHtml(labels.langTagA)} ↔ ${escapeHtml(labels.langTagB)})</div>
        <div class="memory-grid" id="engMiniMemGrid"></div>
      `;
      const grid = container.querySelector("#engMiniMemGrid");
      deck.forEach((card) => {
        const el = document.createElement("div");
        el.className = "memory-card";
        el.innerHTML = `
          <div class="memory-inner">
            <div class="memory-face memory-back">?</div>
            <div class="memory-face memory-front">
              <span class="lang-pill ${card.side}">${escapeHtml(card.side === "en" ? labels.langTagA : labels.langTagB)}</span>
              <span>${card.icon ? escapeHtml(card.icon) + " " : ""}${escapeHtml(card.label)}</span>
            </div>
          </div>
        `;
        el.addEventListener("click", () => {
          if (busy || el.classList.contains("flipped") || el.classList.contains("matched")) return;
          cb.onClickSound();
          el.classList.add("flipped");
          if (subject === "ingles" && card.side === "en" && cb.soundEnabled()) {
            speakText(card.label, langCode, 0.94);
          }
          if (!first) {
            first = { card, el };
            return;
          }
          busy = true;
          if (first.card.pairId === card.pairId && first.card.side !== card.side) {
            first.el.classList.add("matched");
            el.classList.add("matched");
            first = null;
            busy = false;
            found++;
            playTone("correct", cb.soundEnabled());
            if (found === ch.pairs.length) {
              cb.onSuccess(120, "¡Memoria de oro! +120 XP", "Has emparejado las 4 cartas sin problemas.");
            }
          } else {
            first.el.classList.add("wrong");
            el.classList.add("wrong");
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
                const targetPair = ch.pairs[focusIdx];
                cb.onFailure({
                  title: "🃏 Pista de Memory (2 fallos en esta pareja)",
                  userAnswer: `«${firstCardCopy.label}» con «${card.label}»`,
                  correctAnswer: `«${targetPair.en}» ↔ «${targetPair.es}»`,
                  explanation: `Recuerda esta asociación para completar el tablero: «${targetPair.en}» corresponde a «${targetPair.es}».`,
                  advanceOnClose: false
                });
              } else {
                playTone("wrong", cb.soundEnabled());
              }
            }, 680);
          }
        });
        grid.appendChild(el);
      });
      return;
    }

    /* --- 12. DRAG & DROP (4 parejas inline para Modo Infinito) --- */
    if (mechanicIdIs(ch, "drag-drop")) {
      let selectedItem = null;
      let matched = 0;
      const leftList = shuffleArray(ch.pairs.map((p, idx) => ({ idx, text: p.en, icon: p.icon })));
      const rightList = shuffleArray(ch.pairs.map((p, idx) => ({ idx, text: p.es, icon: p.icon })));

      container.innerHTML = `
        <div class="quiz-prompt-label">🧲 Arrastra o toca cada tarjeta de la izquierda con su pareja a la derecha</div>
        <div class="dnd-board">
          <div class="dnd-column">
            <h3>${escapeHtml(labels.pairLeftTitle)}</h3>
            <div class="dnd-list" id="engMiniDndLeft"></div>
          </div>
          <div class="dnd-column">
            <h3>${escapeHtml(labels.pairRightTitle)}</h3>
            <div class="dnd-list" id="engMiniDndRight"></div>
          </div>
        </div>
      `;
      const leftEl = container.querySelector("#engMiniDndLeft");
      const rightEl = container.querySelector("#engMiniDndRight");

      const tryPair = (leftObj, dropEl, dropIdx) => {
        if (!leftObj || dropEl.classList.contains("matched")) return;
        if (leftObj.idx === dropIdx) {
          leftObj.el.classList.remove("selected");
          leftObj.el.classList.add("matched");
          leftObj.el.draggable = false;
          dropEl.classList.add("matched");
          dropEl.querySelector(".drop-tag").textContent = "✓ " + leftObj.text;
          selectedItem = null;
          matched++;
          playTone("correct", cb.soundEnabled());
          if (matched === ch.pairs.length) {
            cb.onSuccess(120, "¡Emparejamiento perfecto! +120 XP", "Has completado las 4 parejas correctamente.");
          }
        } else {
          dropEl.classList.add("wrong-flash");
          setTimeout(() => dropEl.classList.remove("wrong-flash"), 420);
          const correctPair = ch.pairs[leftObj.idx];
          const clickedPair = ch.pairs[dropIdx];
          cb.onFailure({
            title: "¡Esa pareja no coincide!",
            userAnswer: `«${leftObj.text}» → «${clickedPair ? clickedPair.es : ""}»`,
            correctAnswer: `«${leftObj.text}» ↔ «${correctPair ? correctPair.es : ""}»`,
            explanation: `«${leftObj.text}» corresponde exactamente a «${correctPair ? correctPair.es : ""}» (mientras que «${clickedPair ? clickedPair.es : ""}» va con «${clickedPair ? clickedPair.en : ""}»).`,
            advanceOnClose: false
          });
        }
      };

      leftList.forEach((item) => {
        const d = document.createElement("div");
        d.className = "drag-word";
        d.draggable = true;
        const audioBtnHtml = subject === "ingles"
          ? `<button type="button" class="mini-speak-btn" title="Escuchar en ${escapeHtml(langCode)}" style="background:var(--blue-bg);color:var(--blue-dark);border-radius:8px;padding:3px 7px;font-size:0.8rem;font-weight:900;">🔊</button>`
          : `<span style="opacity:0.45;">⠿</span>`;
        d.innerHTML = `<span>${escapeHtml(item.icon)} ${escapeHtml(item.text)}</span>${audioBtnHtml}`;
        const spk = d.querySelector(".mini-speak-btn");
        if (spk) {
          spk.addEventListener("click", (ev) => {
            ev.stopPropagation();
            speakText(item.text, langCode, 0.94);
          });
        }
        d.addEventListener("click", () => {
          if (d.classList.contains("matched")) return;
          cb.onClickSound();
          leftEl.querySelectorAll(".drag-word").forEach((x) => x.classList.remove("selected"));
          d.classList.add("selected");
          selectedItem = { idx: item.idx, text: item.text, el: d };
        });
        d.addEventListener("dragstart", (e) => {
          if (d.classList.contains("matched")) return;
          selectedItem = { idx: item.idx, text: item.text, el: d };
          d.classList.add("dragging");
          if (e.dataTransfer) e.dataTransfer.setData("text/plain", String(item.idx));
        });
        d.addEventListener("dragend", () => d.classList.remove("dragging"));
        leftEl.appendChild(d);
      });

      rightList.forEach((zone) => {
        const z = document.createElement("div");
        z.className = "drop-zone";
        z.innerHTML = `<span>${escapeHtml(zone.text)}</span><span class="drop-tag">Suelta aquí</span>`;
        z.addEventListener("dragover", (e) => {
          e.preventDefault();
          if (!z.classList.contains("matched")) z.classList.add("drag-over");
        });
        z.addEventListener("dragleave", () => z.classList.remove("drag-over"));
        z.addEventListener("drop", (e) => {
          e.preventDefault();
          z.classList.remove("drag-over");
          tryPair(selectedItem, z, zone.idx);
        });
        z.addEventListener("click", () => tryPair(selectedItem, z, zone.idx));
        rightEl.appendChild(z);
      });
      return;
    }

    /* --- 13. ODD ONE OUT --- */
    if (ch.mechanicId === "odd-one-out") {
      let locked = false;
      container.innerHTML = `
        <div class="quiz-prompt-label">🕵️ Tres palabras pertenecen al mismo grupo y UNA es la intrusa. ¡Descúbrela!</div>
        <div class="odd-grid" id="engOddGrid"></div>
      `;
      const grid = container.querySelector("#engOddGrid");
      ch.options.forEach((opt) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "odd-card";
        b.innerHTML = `<span class="odd-icon">${escapeHtml(opt.icon || "⭐")}</span><span>${escapeHtml(opt.en)}</span>`;
        b.addEventListener("click", () => {
          if (locked) return;
          locked = true;
          grid.querySelectorAll(".odd-card").forEach((x) => { x.disabled = true; });
          const expl = ch.customExplanation
            || `Las otras tres son de «${ch.baseCatTitle}», mientras que «${ch.intruder.en}» (${ch.intruder.es}) pertenece a «${ch.intruderCatTitle}».`;
          if (opt.en === ch.intruder.en) {
            b.classList.add("correct");
            cb.onSuccess(100, "¡Intrusa localizada! +100 XP", expl);
          } else {
            b.classList.add("wrong");
            grid.querySelectorAll(".odd-card").forEach((x) => {
              if (x.lastElementChild.textContent === ch.intruder.en) x.classList.add("correct");
            });
            cb.onFailure({
              title: "Esa sí pertenecía al grupo",
              userAnswer: opt.en,
              correctAnswer: ch.intruder.en,
              explanation: expl
            });
          }
        });
        grid.appendChild(b);
      });
      return;
    }

    /* --- 14. HANGMAN / AHORCADO --- */
    if (ch.mechanicId === "hangman") {
      const targetUpper = ch.word.toUpperCase();
      // Normalizamos vocales acentuadas solo para el tablero del ahorcado (manteniendo la Ñ aparte en Lengua)
      const normKey = (chChar) => {
        const u = chChar.toUpperCase();
        if (u === "Ñ") return "Ñ";
        return stripAccents(u);
      };
      const guessed = new Set();
      let lives = 6;
      let finished = false;
      const alphabet = isSpanish
        ? "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ".split("")
        : "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
      const alphabetSet = new Set(alphabet);

      container.innerHTML = `
        <div class="quiz-prompt-label">❤️ Adivina letra a letra con ayuda de la pista</div>
        <div class="hangman-wrap">
          <div class="hangman-lives" id="engHmLives"></div>
          <div class="hangman-hint">${escapeHtml(ch.icon || "💡")} ${escapeHtml(labels.hangmanHintPrefix)}: «${escapeHtml(ch.hint)}»</div>
          <div class="hangman-slots" id="engHmSlots"></div>
          <div class="keyboard-grid" id="engHmKb"></div>
        </div>
      `;
      const livesEl = container.querySelector("#engHmLives");
      const slotsEl = container.querySelector("#engHmSlots");
      const kbEl = container.querySelector("#engHmKb");

      const drawState = () => {
        livesEl.textContent = "❤️".repeat(lives) + "🖤".repeat(Math.max(0, 6 - lives));
        slotsEl.innerHTML = "";
        let allRevealed = true;
        for (const c of targetUpper) {
          const key = normKey(c);
          if (!alphabetSet.has(key)) {
            const sp = document.createElement("span");
            sp.className = "letter-slot space";
            sp.textContent = c === " " ? "" : c;
            slotsEl.appendChild(sp);
          } else {
            const shown = guessed.has(key);
            if (!shown) allRevealed = false;
            const sl = document.createElement("span");
            sl.className = "letter-slot";
            sl.textContent = shown ? c : "";
            slotsEl.appendChild(sl);
          }
        }
        return allRevealed;
      };

      drawState();

      alphabet.forEach((letter) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "key-btn";
        btn.textContent = letter;
        btn.addEventListener("click", () => {
          if (finished || btn.disabled) return;
          btn.disabled = true;
          guessed.add(letter);
          const hasLetter = Array.from(targetUpper).some((c) => normKey(c) === letter);
          if (hasLetter) {
            btn.classList.add("hit");
            playTone("click", cb.soundEnabled());
            const won = drawState();
            if (won) {
              finished = true;
              cb.onSuccess(110, "¡Palabra descubierta! +110 XP", `«${ch.word}» = ${ch.hint}.`);
            }
          } else {
            btn.classList.add("miss");
            lives--;
            playTone("wrong", cb.soundEnabled());
            drawState();
            if (lives <= 0) {
              finished = true;
              kbEl.querySelectorAll(".key-btn").forEach((k) => { k.disabled = true; });
              cb.onFailure({
                title: "¡Te quedaste sin vidas en el Ahorcado!",
                userAnswer: `Letras probadas: ${Array.from(guessed).join(", ")}`,
                correctAnswer: ch.word,
                explanation: `La palabra o concepto oculto era «${ch.word}», que corresponde a la pista: «${ch.hint}».`
              });
            }
          }
        });
        kbEl.appendChild(btn);
      });
      return;
    }

    /* --- 15. WORD SCRAMBLE --- */
    if (ch.mechanicId === "word-scramble") {
      const compactTarget = ch.word.replace(/\s+/g, "");
      let letters = shuffleArray(Array.from(compactTarget).map((c, i) => ({ id: i, char: c.toUpperCase() })));
      if (letters.map((l) => l.char).join("") === compactTarget.toUpperCase() && letters.length > 1) {
        letters.reverse();
      }
      const chosen = [];
      let locked = false;

      container.innerHTML = `
        <div class="quiz-prompt-label">🔤 Ordena las letras para formar la palabra correcta</div>
        <div style="text-align:center; margin-bottom:14px;">
          <span class="hangman-hint">${escapeHtml(ch.icon || "🔤")} ${escapeHtml(labels.scrambleHintPrefix)}: «${escapeHtml(ch.hint)}»</span>
        </div>
        <div class="scramble-answer-zone" id="engWsZone" style="min-height:58px;"></div>
        <div class="scramble-bank" id="engWsBank"></div>
        <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
          <button type="button" class="btn-3d btn-outline" id="engWsClear">Reiniciar</button>
          <button type="button" class="btn-3d btn-purple" id="engWsCheck">Comprobar palabra</button>
        </div>
      `;
      const zone = container.querySelector("#engWsZone");
      const bank = container.querySelector("#engWsBank");

      const redraw = () => {
        zone.innerHTML = "";
        if (!chosen.length) {
          zone.innerHTML = '<span style="color:var(--text-muted); font-weight:700; font-size:0.88rem;">Pulsa las letras en orden...</span>';
        } else {
          chosen.forEach((l, idx) => {
            const tile = document.createElement("button");
            tile.type = "button";
            tile.className = "letter-tile";
            tile.style.background = "var(--purple-bg)";
            tile.style.borderColor = "var(--purple)";
            tile.textContent = l.char;
            tile.addEventListener("click", () => {
              if (locked) return;
              cb.onClickSound();
              chosen.splice(idx, 1);
              redraw();
            });
            zone.appendChild(tile);
          });
        }
        bank.innerHTML = "";
        letters.forEach((l) => {
          const used = chosen.some((x) => x.id === l.id);
          const tile = document.createElement("button");
          tile.type = "button";
          tile.className = "letter-tile" + (used ? " used" : "");
          tile.textContent = l.char;
          tile.disabled = used || locked;
          tile.addEventListener("click", () => {
            if (locked || used) return;
            cb.onClickSound();
            chosen.push(l);
            redraw();
          });
          bank.appendChild(tile);
        });
      };
      redraw();

      container.querySelector("#engWsClear").addEventListener("click", () => {
        if (locked) return;
        chosen.length = 0;
        redraw();
      });

      container.querySelector("#engWsCheck").addEventListener("click", () => {
        if (locked || !chosen.length) return;
        locked = true;
        const built = chosen.map((l) => l.char).join("");
        if (built.toLowerCase() === compactTarget.toLowerCase()) {
          zone.style.borderColor = "var(--green)";
          cb.onSuccess(110, "¡Anagrama resuelto! +110 XP", `«${ch.word}» = ${ch.hint}.`);
        } else {
          zone.style.borderColor = "var(--red)";
          cb.onFailure({
            title: "El orden de las letras no coincide",
            userAnswer: built,
            correctAnswer: ch.word,
            explanation: `Al ordenar las letras correctamente para «${ch.hint}» se forma la palabra «${ch.word}».`
          });
        }
      });
      return;
    }

    /* --- 16. LISTENING CHALLENGE / DICTADO EXPRESS --- */
    let mode = "choice";
    let locked = false;
    const letters = ["A", "B", "C", "D"];

    const listenBtnLabel = isSpanish
      ? "🔊 Escuchar en español"
      : "🔊 Escuchar en inglés";

    container.innerHTML = `
      <div class="quiz-prompt-label">🎧 ${escapeHtml(labels.listenPrompt)}</div>
      <div class="listening-box">
        <div class="listen-controls">
          <button type="button" class="btn-3d btn-blue" id="engListenNormal">${listenBtnLabel}</button>
          <button type="button" class="btn-3d btn-outline" id="engListenSlow">🐢 Despacio</button>
        </div>
        <div class="mode-switch">
          <button type="button" class="mode-switch-btn active" id="engLisModeChoice">Elegir opción</button>
          <button type="button" class="mode-switch-btn" id="engLisModeWrite">Escribir dictado</button>
        </div>
        <div id="engLisBody" style="width:100%;"></div>
      </div>
    `;

    const speakNow = (rate) => {
      const ok = speakText(ch.item.en, langCode, rate);
      if (!ok) {
        const notice = container.querySelector(".quiz-prompt-label");
        notice.textContent = `🔇 Tu navegador no soporta voz automática. Pista: ${ch.item.es}`;
      }
    };
    container.querySelector("#engListenNormal").addEventListener("click", () => speakNow(0.95));
    container.querySelector("#engListenSlow").addEventListener("click", () => speakNow(0.68));
    setTimeout(() => speakNow(0.95), 220);

    const body = container.querySelector("#engLisBody");
    const btnChoice = container.querySelector("#engLisModeChoice");
    const btnWrite = container.querySelector("#engLisModeWrite");

    const drawListenBody = () => {
      body.innerHTML = "";
      if (mode === "choice") {
        const grid = document.createElement("div");
        grid.className = "options-grid";
        ch.options.forEach((opt, idx) => {
          const b = document.createElement("button");
          b.type = "button";
          b.className = "option-btn";
          b.innerHTML = `<span class="option-letter">${letters[idx]}</span><span>${escapeHtml(opt.en)}</span>`;
          b.addEventListener("click", () => {
            if (locked) return;
            locked = true;
            grid.querySelectorAll(".option-btn").forEach((x) => { x.disabled = true; });
            if (opt.en === ch.item.en) {
              b.classList.add("correct");
              cb.onSuccess(100, "¡Oído fino! +100 XP", `«${ch.item.en}» = ${ch.item.es}.`);
            } else {
              b.classList.add("wrong");
              grid.querySelectorAll(".option-btn").forEach((x) => {
                if (x.lastElementChild.textContent === ch.item.en) x.classList.add("correct");
              });
              cb.onFailure({
                title: "No era esa expresión",
                userAnswer: opt.en,
                correctAnswer: ch.item.en,
                explanation: `Se pronunció «${ch.item.en}», que significa/equivale a «${ch.item.es}» (tú elegiste «${opt.en}» = «${opt.es}»).`
              });
            }
          });
          grid.appendChild(b);
        });
        body.appendChild(grid);
      } else {
        body.innerHTML = `
          <div class="gap-input-row">
            <input type="text" class="text-input" id="engLisInput" placeholder="Escribe exactamente lo que escuchas..." autocomplete="off" spellcheck="false" />
            <button type="button" class="btn-3d btn-purple" id="engLisCheck">Comprobar</button>
          </div>
        `;
        const inp = body.querySelector("#engLisInput");
        const chk = body.querySelector("#engLisCheck");
        setTimeout(() => inp.focus(), 40);
        const submit = () => {
          if (locked) return;
          const val = inp.value.trim();
          if (!val) return;
          locked = true;
          inp.disabled = true;
          chk.disabled = true;
          if (isEquivalentAnswer(val, ch.item.en, subject)) {
            inp.classList.add("correct");
            cb.onSuccess(120, "¡Dictado sin fallos! +120 XP", `«${ch.item.en}» = ${ch.item.es}.`);
          } else {
            inp.classList.add("wrong");
            cb.onFailure({
              title: "Revisa la escritura del audio",
              userAnswer: val,
              correctAnswer: ch.item.en,
              explanation: `Se dictó «${ch.item.en}», que corresponde a «${ch.item.es}».`
            });
          }
        };
        chk.addEventListener("click", submit);
        bindInputEnter(inp, submit);
      }
    };

    btnChoice.addEventListener("click", () => {
      if (locked) return;
      mode = "choice";
      btnChoice.classList.add("active");
      btnWrite.classList.remove("active");
      drawListenBody();
    });
    btnWrite.addEventListener("click", () => {
      if (locked) return;
      mode = "write";
      btnWrite.classList.add("active");
      btnChoice.classList.remove("active");
      drawListenBody();
    });
    drawListenBody();
  }

  function mechanicIdIs(ch, expected) {
    return ch && ch.mechanicId === expected;
  }

  /* ==========================================================================
     MÓDULOS ESPECIALES (MEJORA 4):
     1. MATEMÁTICAS -> ⚡ CÁLCULO RÁPIDO (MENTAL MATH)
     2. INGLÉS      -> 🔥 ENTRENADOR DE VERBOS IRREGULARES (4 COLUMNAS + AUDIO)
     3. LENGUA      -> 🧩 TALLER DE MORFOLOGÍA Y SINTAXIS (NGLE)
     ========================================================================== */

  // 1. GENERADOR INFINITO DE CÁLCULO RÁPIDO (MENTAL MATH) CON TRUCO MENTAL
  function generateMentalMathQuestion(opMode, course) {
    const is2Eso = course === "2-eso";
    const allowed = (!opMode || opMode === "all")
      ? ["add", "sub", "mul", "div"]
      : [opMode];
    const op = pickRandom(allowed);

    let a = 0;
    let b = 0;
    let ans = 0;
    let symbol = "+";
    let opLabel = "Suma rápida";
    let trick = "";

    if (op === "add") {
      symbol = "+";
      opLabel = "➕ Suma mental";
      a = is2Eso ? randInt(25, 165) : randInt(14, 98);
      b = is2Eso ? randInt(16, 135) : randInt(12, 79);
      ans = a + b;
      const bTens = Math.floor(b / 10) * 10;
      const bUnits = b % 10;
      const remToTen = 10 - bUnits;
      if (bUnits >= 7) {
        const rounded = b + remToTen;
        trick = `💡 Truco de redondeo: Redondea ${b} a ${rounded} (+${remToTen}). Suma ${a} + ${rounded} = ${a + rounded}, y resta ${remToTen} → ${a + rounded} − ${remToTen} = ${ans}.`;
      } else {
        trick = `💡 Truco por descomposición: Separa ${b} en decenas (${bTens}) y unidades (${bUnits}). Paso 1: ${a} + ${bTens} = ${a + bTens}. Paso 2: ${a + bTens} + ${bUnits} = ${ans}.`;
      }
    } else if (op === "sub") {
      symbol = "−";
      opLabel = "➖ Resta mental";
      b = is2Eso ? randInt(17, 96) : randInt(12, 68);
      ans = is2Eso ? randInt(18, 125) : randInt(11, 85);
      a = b + ans;
      const bTens = Math.floor(b / 10) * 10;
      const bUnits = b % 10;
      const remToTen = 10 - bUnits;
      if (bUnits >= 7) {
        const rounded = b + remToTen;
        trick = `💡 Truco de compensación: Es más fácil restar ${rounded} y luego sumar ${remToTen}. Paso 1: ${a} − ${rounded} = ${a - rounded}. Paso 2: ${a - rounded} + ${remToTen} = ${ans}.`;
      } else {
        trick = `💡 Truco en dos saltos: Resta primero las decenas (${bTens}) y luego las unidades (${bUnits}). Paso 1: ${a} − ${bTens} = ${a - bTens}. Paso 2: ${a - bTens} − ${bUnits} = ${ans}.`;
      }
    } else if (op === "mul") {
      symbol = "×";
      opLabel = "✖️ Multiplicación rápida";
      const roll = Math.random();
      if (roll < 0.35) {
        a = is2Eso ? randInt(11, 24) : randInt(6, 16);
        b = pickRandom([4, 5, 6, 7, 8, 9, 11]);
      } else {
        a = is2Eso ? randInt(7, 19) : randInt(4, 13);
        b = is2Eso ? randInt(4, 12) : randInt(3, 11);
      }
      ans = a * b;
      if (b === 5) {
        trick = `💡 Truco del ×5: Multiplicar por 5 es multiplicar por 10 (${a} × 10 = ${a * 10}) y calcular la mitad: ${a * 10} ÷ 2 = ${ans}.`;
      } else if (b === 9) {
        trick = `💡 Truco del ×9: Multiplica por 10 (${a} × 10 = ${a * 10}) y réstale una vez ${a}: ${a * 10} − ${a} = ${ans}.`;
      } else if (b === 11) {
        trick = `💡 Truco del ×11: Multiplica por 10 (${a} × 10 = ${a * 10}) y súmale una vez ${a}: ${a * 10} + ${a} = ${ans}.`;
      } else if (a >= 10) {
        const aTens = Math.floor(a / 10) * 10;
        const aUnits = a % 10;
        trick = `💡 Propiedad distributiva: Separa ${a} = ${aTens} + ${aUnits}. Paso 1: ${aTens} × ${b} = ${aTens * b}. Paso 2: ${aUnits} × ${b} = ${aUnits * b}. Paso 3: Suma ${aTens * b} + ${aUnits * b} = ${ans}.`;
      } else {
        trick = `💡 Cálculo directo: ${a} veces ${b} = ${ans} (puedes descomponer ${b} o doblar factores).`;
      }
    } else {
      symbol = "÷";
      opLabel = "➗ División exacta";
      b = is2Eso ? randInt(3, 14) : randInt(2, 11);
      ans = is2Eso ? randInt(4, 22) : randInt(3, 15);
      a = b * ans;
      const tenMult = b * 10;
      if (ans > 10) {
        const diff = a - tenMult;
        trick = `💡 Truco de descomposición del dividendo: Separa ${a} = ${tenMult} + ${diff}. Paso 1: ${tenMult} ÷ ${b} = 10. Paso 2: ${diff} ÷ ${b} = ${ans - 10}. Total: 10 + ${ans - 10} = ${ans} (comprobación: ${ans} × ${b} = ${a}).`;
      } else {
        trick = `💡 Operación inversa: Busca qué número multiplicado por ${b} da exactamente ${a}. Como ${ans} × ${b} = ${a}, entonces ${a} ÷ ${b} = ${ans}.`;
      }
    }

    const distractors = new Set();
    const deltas = op === "mul" ? [b, -b, a, -a, 10, -10, 2, -2] : [10, -10, 1, -1, 2, -2, 5, -5];
    shuffleArray(deltas).forEach((d) => {
      const cand = ans + d;
      if (cand > 0 && cand !== ans && distractors.size < 3) distractors.add(String(cand));
    });
    while (distractors.size < 3) {
      const cand = Math.max(1, ans + randInt(-12, 15));
      if (cand !== ans) distractors.add(String(cand));
    }

    return {
      op,
      opLabel,
      a,
      b,
      symbol,
      expression: `${a} ${symbol} ${b}`,
      answer: String(ans),
      options: shuffleArray([String(ans)].concat(Array.from(distractors))),
      trick,
      topicId: is2Eso ? "potencias-notacion-cientifica-2eso" : "enteros-jerarquia-divisibilidad-1eso"
    };
  }

  // 2. BANCO Y GENERADOR DEL ENTRENADOR DE VERBOS IRREGULARES (4 COLUMNAS + AUDIO en-GB)
  const IRREGULAR_VERBS_BANK = [
    { inf: "be", past: "was / were", part: "been", es: "ser / estar", pattern: "ABC", level: "1-eso", tip: "Patrón ABC: 'was' (I/he/she/it) y 'were' (you/we/they); participio 'been'." },
    { inf: "become", past: "became", part: "become", es: "llegar a ser / convertirse", pattern: "ABA", level: "2-eso", tip: "Patrón ABA: la 1.ª y 3.ª columna son iguales (become - became - become)." },
    { inf: "begin", past: "began", part: "begun", es: "empezar", pattern: "ABC", level: "1-eso", tip: "Patrón vocálico i - a - u: begin - began - begun." },
    { inf: "break", past: "broke", part: "broken", es: "romper", pattern: "ABC", level: "1-eso", tip: "Patrón -o- / -oken: break - broke - broken." },
    { inf: "bring", past: "brought", part: "brought", es: "traer", pattern: "ABB", level: "2-eso", tip: "Patrón ABB en -ought: bring - brought - brought." },
    { inf: "build", past: "built", part: "built", es: "construir", pattern: "ABB", level: "2-eso", tip: "Patrón ABB: cambia la -d final por -t (build - built - built)." },
    { inf: "buy", past: "bought", part: "bought", es: "comprar", pattern: "ABB", level: "1-eso", tip: "Patrón ABB en -ought: buy - bought - bought (igual en 2.ª y 3.ª columna)." },
    { inf: "catch", past: "caught", part: "caught", es: "atrapar / coger", pattern: "ABB", level: "2-eso", tip: "Patrón ABB en -aught: catch - caught - caught." },
    { inf: "choose", past: "chose", part: "chosen", es: "elegir", pattern: "ABC", level: "2-eso", tip: "Patrón ABC: pierde una 'o' en pasado (chose) y añade -n en participio (chosen)." },
    { inf: "come", past: "came", part: "come", es: "venir", pattern: "ABA", level: "1-eso", tip: "Patrón ABA: la 1.ª y 3.ª columna coinciden (come - came - come)." },
    { inf: "cost", past: "cost", part: "cost", es: "costar", pattern: "AAA", level: "1-eso", tip: "Patrón AAA invariable: las 3 columnas son idénticas (cost - cost - cost)." },
    { inf: "cut", past: "cut", part: "cut", es: "cortar", pattern: "AAA", level: "1-eso", tip: "Patrón AAA invariable: las 3 columnas son idénticas (cut - cut - cut)." },
    { inf: "do", past: "did", part: "done", es: "hacer", pattern: "ABC", level: "1-eso", tip: "Verbo fundamental ABC: do - did - done." },
    { inf: "drink", past: "drank", part: "drunk", es: "beber", pattern: "ABC", level: "1-eso", tip: "Patrón vocálico i - a - u: drink - drank - drunk." },
    { inf: "drive", past: "drove", part: "driven", es: "conducir", pattern: "ABC", level: "2-eso", tip: "Patrón i - o - iven: drive - drove - driven." },
    { inf: "eat", past: "ate", part: "eaten", es: "comer", pattern: "ABC", level: "1-eso", tip: "Patrón ABC muy frecuente: eat - ate - eaten." },
    { inf: "fall", past: "fell", part: "fallen", es: "caer", pattern: "ABC", level: "2-eso", tip: "Patrón ABC: fall - fell - fallen." },
    { inf: "feel", past: "felt", part: "felt", es: "sentir", pattern: "ABB", level: "2-eso", tip: "Patrón ABB: feel - felt - felt." },
    { inf: "find", past: "found", part: "found", es: "encontrar", pattern: "ABB", level: "1-eso", tip: "Patrón ABB: find - found - found." },
    { inf: "fly", past: "flew", part: "flown", es: "volar", pattern: "ABC", level: "2-eso", tip: "Patrón ABC: fly - flew - flown." },
    { inf: "forget", past: "forgot", part: "forgotten", es: "olvidar", pattern: "ABC", level: "2-eso", tip: "Patrón ABC: forget - forgot - forgotten (dobla la t)." },
    { inf: "get", past: "got", part: "got", es: "conseguir / llegar", pattern: "ABB", level: "1-eso", tip: "En inglés británico (en-GB) es patrón ABB: get - got - got." },
    { inf: "give", past: "gave", part: "given", es: "dar", pattern: "ABC", level: "1-eso", tip: "Patrón ABC: give - gave - given." },
    { inf: "go", past: "went", part: "gone", es: "ir", pattern: "ABC", level: "1-eso", tip: "Verbo clave ABC: go - went - gone (recuerda been vs. gone)." },
    { inf: "have", past: "had", part: "had", es: "tener / tomar", pattern: "ABB", level: "1-eso", tip: "Patrón ABB: have - had - had." },
    { inf: "hear", past: "heard", part: "heard", es: "oír", pattern: "ABB", level: "2-eso", tip: "Patrón ABB: hear - heard - heard." },
    { inf: "know", past: "knew", part: "known", es: "saber / conocer", pattern: "ABC", level: "1-eso", tip: "Patrón -ow / -ew / -own: know - knew - known." },
    { inf: "leave", past: "left", part: "left", es: "salir / dejar", pattern: "ABB", level: "2-eso", tip: "Patrón ABB: leave - left - left." },
    { inf: "make", past: "made", part: "made", es: "hacer / fabricar", pattern: "ABB", level: "1-eso", tip: "Patrón ABB: make - made - made." },
    { inf: "meet", past: "met", part: "met", es: "quedar con / conocer", pattern: "ABB", level: "1-eso", tip: "Patrón ABB: pierde una 'e' (meet - met - met)." },
    { inf: "put", past: "put", part: "put", es: "poner", pattern: "AAA", level: "1-eso", tip: "Patrón AAA invariable: put - put - put." },
    { inf: "read", past: "read", part: "read", es: "leer", pattern: "AAA", level: "1-eso", tip: "Se escribe igual en las 3 columnas (read - read - read), pero en 2.ª y 3.ª se pronuncia /red/." },
    { inf: "ride", past: "rode", part: "ridden", es: "montar (bici/caballo)", pattern: "ABC", level: "2-eso", tip: "Patrón ABC: ride - rode - ridden (dobla la d en participio)." },
    { inf: "run", past: "ran", part: "run", es: "correr", pattern: "ABA", level: "1-eso", tip: "Patrón ABA: la 1.ª y 3.ª columna son iguales (run - ran - run)." },
    { inf: "see", past: "saw", part: "seen", es: "ver", pattern: "ABC", level: "1-eso", tip: "Patrón ABC muy frecuente: see - saw - seen." },
    { inf: "send", past: "sent", part: "sent", es: "enviar", pattern: "ABB", level: "1-eso", tip: "Patrón ABB: cambia -d por -t (send - sent - sent)." },
    { inf: "sing", past: "sang", part: "sung", es: "cantar", pattern: "ABC", level: "1-eso", tip: "Patrón vocálico i - a - u: sing - sang - sung." },
    { inf: "sleep", past: "slept", part: "slept", es: "dormir", pattern: "ABB", level: "1-eso", tip: "Patrón ABB: sleep - slept - slept." },
    { inf: "speak", past: "spoke", part: "spoken", es: "hablar", pattern: "ABC", level: "1-eso", tip: "Patrón -o- / -oken: speak - spoke - spoken." },
    { inf: "swim", past: "swam", part: "swum", es: "nadar", pattern: "ABC", level: "1-eso", tip: "Patrón vocálico i - a - u: swim - swam - swum." },
    { inf: "take", past: "took", part: "taken", es: "tomar / llevar", pattern: "ABC", level: "1-eso", tip: "Patrón ABC: take - took - taken." },
    { inf: "tell", past: "told", part: "told", es: "contar / decir", pattern: "ABB", level: "2-eso", tip: "Patrón ABB: tell - told - told." },
    { inf: "think", past: "thought", part: "thought", es: "pensar", pattern: "ABB", level: "2-eso", tip: "Patrón ABB en -ought: think - thought - thought." },
    { inf: "wear", past: "wore", part: "worn", es: "llevar puesto", pattern: "ABC", level: "2-eso", tip: "Patrón ABC: wear - wore - worn." },
    { inf: "win", past: "won", part: "won", es: "ganar", pattern: "ABB", level: "2-eso", tip: "Patrón ABB: win - won - won." },
    { inf: "write", past: "wrote", part: "written", es: "escribir", pattern: "ABC", level: "1-eso", tip: "Patrón ABC: write - wrote - written (dobla la t en participio)." }
  ];

  function getIrregularVerbsList() {
    const source = (Array.isArray(window.AULA_IRREGULAR_VERBS) && window.AULA_IRREGULAR_VERBS.length)
      ? window.AULA_IRREGULAR_VERBS
      : IRREGULAR_VERBS_BANK;
    return source.slice();
  }

  function buildIrregularVerbDrill(course, hiddenCount, patternFilter) {
    const bank = getIrregularVerbsList();
    const count = Math.min(3, Math.max(1, Number(hiddenCount) || 1));
    let pool = bank;
    if (patternFilter && patternFilter !== "all") {
      if (patternFilter === "1-eso") {
        pool = bank.filter((v) => v.level === "1-eso");
      } else {
        pool = bank.filter((v) => v.pattern === patternFilter);
      }
    }
    if (!pool.length) pool = bank;
    const verb = pickRandom(pool);

    // Columnas: 0 = Infinitive, 1 = Past Simple (2.ª), 2 = Past Participle (3.ª), 3 = Traducción (ES)
    const allCols = [0, 1, 2, 3];
    const hiddenCols = shuffleArray(allCols).slice(0, count).sort((a, b) => a - b);

    const colKeys = ["inf", "past", "part", "es"];
    const colLabels = [
      "1.ª Columna · Infinitive",
      "2.ª Columna · Past Simple",
      "3.ª Columna · Past Participle",
      "4.ª Columna · Traducción (ES)"
    ];

    const optionsByCol = {};
    hiddenCols.forEach((colIdx) => {
      const key = colKeys[colIdx];
      const correctVal = verb[key];
      const others = shuffleArray(
        bank.map((v) => v[key]).filter((val) => val !== correctVal)
      ).slice(0, 3);
      optionsByCol[colIdx] = shuffleArray([correctVal].concat(others));
    });

    const splitVariants = (str) => {
      const parts = String(str || "").split("/").map((s) => s.trim()).filter(Boolean);
      const out = parts.concat([str]);
      if (parts.length > 1) {
        out.push(parts.join("/"));
        out.push(parts.join(" "));
      }
      return out;
    };

    const acceptsByCol = {
      0: [verb.inf, `to ${verb.inf}`],
      1: splitVariants(verb.past),
      2: splitVariants(verb.part),
      3: splitVariants(verb.es)
    };

    return {
      verb,
      hiddenCols,
      colKeys,
      colLabels,
      optionsByCol,
      acceptsByCol,
      topicId: course === "1-eso" ? "unit4-past-simple-vocab" : "present-perfect"
    };
  }

  // 3. BANCO Y GENERADOR DEL TALLER DE MORFOLOGÍA Y SINTAXIS (LENGUA 1.º Y 2.º ESO)
  const LENGUA_WORKSHOP_BANK = [
    // --- MORFOLOGÍA: CATEGORÍAS GRAMATICALES ---
    {
      tab: "morfologia",
      sub: "categorias",
      courses: ["1-eso", "2-eso"],
      context: "«El rebaño descansaba junto al río.»",
      highlight: "rebaño",
      prompt: "¿Qué clase de sustantivo es la palabra destacada?",
      answer: "Sustantivo común, concreto y colectivo",
      accepts: ["sustantivo colectivo", "colectivo", "común, concreto y colectivo"],
      options: [
        "Sustantivo común, concreto y colectivo",
        "Sustantivo común, abstracto e individual",
        "Sustantivo propio y concreto",
        "Adjetivo calificativo"
      ],
      explanation: "Paso 1: «Rebaño» designa una realidad perceptible por los sentidos (concreto). Paso 2: En singular nombra un conjunto de ovejas → es un sustantivo colectivo.",
      topic1: "morfologia-categorias-1eso",
      topic2: "morfologia-avanzada-2eso"
    },
    {
      tab: "morfologia",
      sub: "categorias",
      courses: ["1-eso", "2-eso"],
      context: "«Este cuaderno es mío, pero aquel está vacío.»",
      highlight: "Este / aquel",
      prompt: "Clasifica morfológicamente «Este» y «aquel» en esta oración:",
      answer: "«Este» es determinante demostrativo y «aquel» es pronombre demostrativo",
      accepts: ["determinante y pronombre", "determinante demostrativo y pronombre demostrativo"],
      options: [
        "«Este» es determinante demostrativo y «aquel» es pronombre demostrativo",
        "Ambos son determinantes demostrativos",
        "Ambos son pronombres demostrativos",
        "«Este» es pronombre y «aquel» es determinante"
      ],
      explanation: "Paso 1: «Este» acompaña al sustantivo «cuaderno» y concuerda con él → Determinante demostrativo. Paso 2: «Aquel» sustituye al sustantivo sin núcleo nominal detrás → Pronombre demostrativo.",
      topic1: "morfologia-categorias-1eso",
      topic2: "morfologia-avanzada-2eso"
    },
    {
      tab: "morfologia",
      sub: "categorias",
      courses: ["1-eso", "2-eso"],
      context: "«Resolvimos el problema mediante un esquema claro.»",
      highlight: "mediante",
      prompt: "¿A qué categoría gramatical invariable pertenece «mediante»?",
      answer: "Preposición",
      accepts: ["preposicion"],
      options: ["Preposición", "Conjunción adversativa", "Adverbio de modo", "Pronombre relativo"],
      explanation: "Paso 1: «Mediante» es una palabra invariable que introduce un término («un esquema claro»). Paso 2: Forma parte de la lista oficial de preposiciones del español (equivale a «con» o «por medio de»).",
      topic1: "morfologia-categorias-1eso",
      topic2: "sintaxis-ngle-2eso"
    },
    {
      tab: "morfologia",
      sub: "categorias",
      courses: ["1-eso", "2-eso"],
      context: "«Tu hermana llegó ayer bastante cansada.»",
      highlight: "bastante",
      prompt: "En «bastante cansada», ¿qué categoría gramatical es «bastante»?",
      answer: "Adverbio de cantidad (cuantificador del adjetivo)",
      accepts: ["adverbio", "adverbio de cantidad"],
      options: [
        "Adverbio de cantidad (cuantificador del adjetivo)",
        "Determinante indefinido",
        "Pronombre indefinido",
        "Adjetivo calificativo"
      ],
      explanation: "Paso 1: Observa a qué palabra modifica: acompaña al adjetivo «cansada» y es invariable (no dice *bastantes cansadas). Paso 2: Cuando modifica a un adjetivo o verbo y es invariable, es un adverbio de cantidad.",
      topic1: "morfologia-categorias-1eso",
      topic2: "sintaxis-ngle-2eso"
    },

    // --- MORFOLOGÍA: LEXEMAS Y MORFEMAS ---
    {
      tab: "morfologia",
      sub: "lexemas",
      courses: ["1-eso", "2-eso"],
      context: "Descomposición morfológica de la palabra «submarinos»",
      highlight: "sub - mar - in - o - s",
      prompt: "¿Cuál es la estructura exacta de lexema y morfemas de «submarinos»?",
      answer: "Prefijo (sub-) + Lexema (mar-) + Sufijo (-in-) + Morfemas flexivos (-o, -s)",
      accepts: ["prefijo + lexema + sufijo + morfemas flexivos"],
      options: [
        "Prefijo (sub-) + Lexema (mar-) + Sufijo (-in-) + Morfemas flexivos (-o, -s)",
        "Lexema (submar-) + Sufijo (-inos)",
        "Dos lexemas compuestos (sub + marinos)",
        "Prefijo (sub-) + Lexema (marino-) + Sufijo (-s)"
      ],
      explanation: "Paso 1: La raíz que aporta el significado nuclear es «mar-» (lexema). Paso 2: Delante lleva el prefijo «sub-» (debajo), detrás el sufijo derivativo «-in-» y al final los morfemas flexivos de género masculino («-o») y número plural («-s»).",
      topic1: "morfologia-categorias-1eso",
      topic2: "morfologia-avanzada-2eso"
    },
    {
      tab: "morfologia",
      sub: "lexemas",
      courses: ["1-eso", "2-eso"],
      context: "Análisis de la estructura de «panaderos»",
      highlight: "pan - ader - o - s",
      prompt: "¿Qué tipo de morfemas son «-o» y «-s» al final de «panaderos»?",
      answer: "Morfemas flexivos de género masculino y número plural",
      accepts: ["morfemas flexivos", "flexivos"],
      options: [
        "Morfemas flexivos de género masculino y número plural",
        "Morfemas derivativos sufijos",
        "Lexemas secundarios",
        "Morfemas derivativos prefijos"
      ],
      explanation: "Paso 1: «pan-» es el lexema y «-ader-» es el sufijo derivativo que crea el oficio. Paso 2: «-o» (género) y «-s» (número) no crean una palabra nueva, sino que indican accidentes gramaticales → son morfemas flexivos.",
      topic1: "morfologia-categorias-1eso",
      topic2: "morfologia-avanzada-2eso"
    },

    // --- MORFOLOGÍA: FORMACIÓN DE PALABRAS ---
    {
      tab: "morfologia",
      sub: "formacion",
      courses: ["1-eso", "2-eso"],
      context: "Procedimiento de formación de la palabra «sacapuntas»",
      highlight: "saca + puntas",
      prompt: "¿Mediante qué procedimiento se ha formado «sacapuntas»?",
      answer: "Composición (palabra compuesta de dos lexemas)",
      accepts: ["composicion", "composición", "palabra compuesta", "compuesta"],
      options: [
        "Composición (palabra compuesta de dos lexemas)",
        "Derivación por sufijación",
        "Parasíntesis",
        "Palabra primitiva"
      ],
      explanation: "Paso 1: Identificamos dos raíces o lexemas independientes: el verbo «saca» + el sustantivo «puntas». Paso 2: La unión de dos o más lexemas en una sola palabra es el procedimiento de composición.",
      topic1: "morfologia-categorias-1eso",
      topic2: "morfologia-avanzada-2eso"
    },
    {
      tab: "morfologia",
      sub: "formacion",
      courses: ["2-eso", "1-eso"],
      context: "Procedimiento de formación del verbo «envejecer»",
      highlight: "en - vej - ecer",
      prompt: "¿Por qué procedimiento morfológico se ha formado «envejecer»?",
      answer: "Parasíntesis (prefijo + lexema + sufijo simultáneos)",
      accepts: ["parasintesis", "parasíntesis", "parasintética"],
      options: [
        "Parasíntesis (prefijo + lexema + sufijo simultáneos)",
        "Derivación solo por prefijación",
        "Composición de dos lexemas",
        "Derivación solo por sufijación"
      ],
      explanation: "Paso 1: Sobre el lexema de «viejo» (vej-) se han añadido a la vez el prefijo «en-» y el sufijo «-ecer». Paso 2: Como no existen por separado ni *enveje ni *vejecer, es una palabra parasintética.",
      topic1: "morfologia-categorias-1eso",
      topic2: "morfologia-avanzada-2eso"
    },
    {
      tab: "morfologia",
      sub: "formacion",
      courses: ["2-eso", "1-eso"],
      context: "Procedimiento de formación del verbo «aterrizar»",
      highlight: "a - terr - izar",
      prompt: "¿Cómo se clasifica «aterrizar» según su proceso de formación?",
      answer: "Palabra parasintética (a- + terr- + -izar simultáneos)",
      accepts: ["parasintesis", "parasíntesis", "parasintética"],
      options: [
        "Palabra parasintética (a- + terr- + -izar simultáneos)",
        "Palabra compuesta",
        "Palabra primitiva",
        "Palabra derivada solo con sufijo"
      ],
      explanation: "Paso 1: Parte del lexema de tierra («terr-»). Paso 2: Añade simultáneamente «a-» e «-izar» (no existen en español *aterri ni *terrizar) → parasíntesis.",
      topic1: "morfologia-categorias-1eso",
      topic2: "morfologia-avanzada-2eso"
    },

    // --- MORFOLOGÍA: TIEMPOS VERBALES, PERÍFRASIS Y «SE» ---
    {
      tab: "morfologia",
      sub: "verbos",
      courses: ["1-eso", "2-eso"],
      context: "«Ayer nosotros anduvimos diez kilómetros por la sierra.»",
      highlight: "anduvimos",
      prompt: "Identifica el tiempo y modo verbal de la forma «anduvimos»:",
      answer: "Pretérito perfecto simple de indicativo (1.ª pers. plural)",
      accepts: ["preterito perfecto simple", "pretérito perfecto simple"],
      options: [
        "Pretérito perfecto simple de indicativo (1.ª pers. plural)",
        "Pretérito imperfecto de indicativo",
        "Pretérito pluscuamperfecto de indicativo",
        "Presente de subjuntivo"
      ],
      explanation: "Paso 1: Expresa una acción pasada y terminada («ayer»). Paso 2: «Andar» tiene pretérito perfecto simple irregular fuerte: anduve, anduviste, anduvo, anduvimos (nunca *andamos en pasado).",
      topic1: "morfologia-categorias-1eso",
      topic2: "morfologia-avanzada-2eso"
    },
    {
      tab: "morfologia",
      sub: "verbos",
      courses: ["2-eso", "1-eso"],
      context: "«Deben de ser las cinco de la tarde porque ya oscurece.»",
      highlight: "Deben de ser",
      prompt: "¿Qué clase de perífrasis verbal es «Deben de ser»?",
      answer: "Perífrasis modal de probabilidad o suposición (deber de + infinitivo)",
      accepts: ["probabilidad", "perífrasis de probabilidad", "modal de probabilidad"],
      options: [
        "Perífrasis modal de probabilidad o suposición (deber de + infinitivo)",
        "Perífrasis modal de obligación (deber + infinitivo)",
        "Perífrasis aspectual incoativa",
        "No es perífrasis verbal"
      ],
      explanation: "Paso 1: «Deber de + infinitivo» (con la preposición «de») expresa cálculo aproximado, conjetura o probabilidad. Paso 2: Sin «de» («Debes estudiar») expresaría obligación.",
      topic1: "morfologia-categorias-1eso",
      topic2: "morfologia-avanzada-2eso"
    },
    {
      tab: "morfologia",
      sub: "verbos",
      courses: ["2-eso"],
      context: "«Mis primos se escriben mensajes todos los fines de semana.»",
      highlight: "se",
      prompt: "¿Qué valor y función tiene el pronombre «se» en esta oración?",
      answer: "Pronombre recíproco con función de CI",
      accepts: ["recíproco", "reciproco", "CI recíproco"],
      options: [
        "Pronombre recíproco con función de CI",
        "Pronombre reflexivo con función de CD",
        "Marca de oración impersonal",
        "Variante de le/les ante lo/la"
      ],
      explanation: "Paso 1: Dos o más sujetos realizan la acción mutuamente («el uno al otro») → es «se» recíproco. Paso 2: Como ya existe un CD expreso («mensajes» → se los escriben), el pronombre «se» desempeña la función de CI.",
      topic1: "sintaxis-basica-1eso",
      topic2: "morfologia-avanzada-2eso"
    },

    // --- SINTAXIS NGLE: SUJETO Y PREDICADO ---
    {
      tab: "sintaxis",
      sub: "sujeto-predicado",
      courses: ["1-eso", "2-eso"],
      context: "«A mis hermanos pequeños les encantan los cómics de aventuras.»",
      highlight: "los cómics de aventuras",
      prompt: "¿Qué función sintáctica desempeña «los cómics de aventuras»?",
      answer: "Sujeto (concuerda en 3.ª persona plural con «encantan»)",
      accepts: ["sujeto", "sujeto léxico"],
      options: [
        "Sujeto (concuerda en 3.ª persona plural con «encantan»)",
        "Complemento Directo (CD)",
        "Complemento Indirecto (CI)",
        "Atributo (Atr)"
      ],
      explanation: "Paso 1: Aplicamos la prueba de la concordancia cambiando el verbo a singular («encanta»): «A mis hermanos les encanta el cómic». Paso 2: El grupo que cambia obligatoriamente de número con el verbo (y nunca empieza por «a») es el Sujeto.",
      topic1: "sintaxis-basica-1eso",
      topic2: "sintaxis-ngle-2eso"
    },
    {
      tab: "sintaxis",
      sub: "sujeto-predicado",
      courses: ["1-eso", "2-eso"],
      context: "«Ayer hubo tres tormentas eléctricas en la costa.»",
      highlight: "Oración completa (verbo «hubo»)",
      prompt: "¿Cuál es el sujeto de «Ayer hubo tres tormentas eléctricas en la costa»?",
      answer: "Ninguno: es una oración impersonal con el verbo «haber»",
      accepts: ["impersonal", "ninguno", "no tiene sujeto"],
      options: [
        "Ninguno: es una oración impersonal con el verbo «haber»",
        "«tres tormentas eléctricas» es el Sujeto",
        "Sujeto Omitido (Él)",
        "«Ayer» es el Sujeto"
      ],
      explanation: "Paso 1: El verbo «haber» cuando expresa existencia («hay, había, hubo») es impersonal: carece de sujeto y va siempre en 3.ª persona del singular. Paso 2: El grupo «tres tormentas eléctricas» funciona como CD («Las hubo»).",
      topic1: "sintaxis-basica-1eso",
      topic2: "sintaxis-ngle-2eso"
    },

    // --- SINTAXIS NGLE: ATRIBUTO, CD Y CI ---
    {
      tab: "sintaxis",
      sub: "cd-ci-atr",
      courses: ["1-eso", "2-eso"],
      context: "«Los jugadores del equipo parecían muy concentrados antes de la final.»",
      highlight: "muy concentrados",
      prompt: "¿Qué función sintáctica cumple el GAdj «muy concentrados»?",
      answer: "Atributo (en Predicado Nominal con «parecer», sustituible por «lo»)",
      accepts: ["atributo", "atr"],
      options: [
        "Atributo (en Predicado Nominal con «parecer», sustituible por «lo»)",
        "Complemento Circunstancial de Modo (CCM)",
        "Complemento Directo (CD)",
        "Complemento Predicativo (CPred)"
      ],
      explanation: "Paso 1: El verbo «parecer» es copulativo (igual que «ser» y «estar») y forma un Predicado Nominal. Paso 2: «Muy concentrados» concuerda con el sujeto y se sustituye por el pronombre neutro «lo» («Los jugadores lo parecían») → es Atributo.",
      topic1: "sintaxis-basica-1eso",
      topic2: "sintaxis-ngle-2eso"
    },
    {
      tab: "sintaxis",
      sub: "cd-ci-atr",
      courses: ["2-eso", "1-eso"],
      context: "«El jurado entregó el primer premio a la joven escritora.»",
      highlight: "el primer premio",
      prompt: "Según la NGLE, ¿qué función sintáctica desempeña «el primer premio»?",
      answer: "Complemento Directo (CD)",
      accepts: ["cd", "complemento directo"],
      options: [
        "Complemento Directo (CD)",
        "Complemento Indirecto (CI)",
        "Sujeto",
        "Complemento de Régimen (CRV)"
      ],
      explanation: "Paso 1: Prueba de sustitución pronominal: se sustituye por «lo» («El jurado lo entregó a la joven escritora»). Paso 2: Prueba de pasiva: pasa a Sujeto Paciente («El primer premio fue entregado por el jurado») → es CD.",
      topic1: "sintaxis-basica-1eso",
      topic2: "sintaxis-ngle-2eso"
    },
    {
      tab: "sintaxis",
      sub: "cd-ci-atr",
      courses: ["2-eso", "1-eso"],
      context: "«El jurado entregó el primer premio a la joven escritora.»",
      highlight: "a la joven escritora",
      prompt: "¿Qué función sintáctica desempeña el GPrep «a la joven escritora»?",
      answer: "Complemento Indirecto (CI)",
      accepts: ["ci", "complemento indirecto"],
      options: [
        "Complemento Indirecto (CI)",
        "Complemento Directo (CD)",
        "Complemento Agente (CAg)",
        "Complemento de Régimen (CRV)"
      ],
      explanation: "Paso 1: Señala a la destinataria de la acción verbal y ya hay otro CD («el primer premio»). Paso 2: Se sustituye por el pronombre de CI «le» («El jurado le entregó el primer premio» o «Se lo entregó») → es CI.",
      topic1: "sintaxis-basica-1eso",
      topic2: "sintaxis-ngle-2eso"
    },

    // --- SINTAXIS NGLE: CRV, CC Y CAg ---
    {
      tab: "sintaxis",
      sub: "crv-cc-cag",
      courses: ["2-eso"],
      context: "«Toda la plantilla confía plenamente en la nueva entrenadora.»",
      highlight: "en la nueva entrenadora",
      prompt: "Identifica la función sintáctica de «en la nueva entrenadora» (NGLE):",
      answer: "Complemento de Régimen Verbal (CRV)",
      accepts: ["crv", "complemento de regimen", "complemento de régimen verbal"],
      options: [
        "Complemento de Régimen Verbal (CRV)",
        "Complemento Circunstancial de Lugar (CCL)",
        "Complemento Directo (CD)",
        "Complemento Indirecto (CI)"
      ],
      explanation: "Paso 1: El verbo «confiar» exige sintácticamente la preposición «en» (confiar en alguien/algo). Paso 2: Al sustituir el término por un pronombre tónico se mantiene obligatoriamente la preposición («confía en ella / en eso») → es CRV.",
      topic1: "sintaxis-basica-1eso",
      topic2: "sintaxis-ngle-2eso"
    },
    {
      tab: "sintaxis",
      sub: "crv-cc-cag",
      courses: ["2-eso"],
      context: "«El puente romano fue restaurado por un equipo de arquitectos.»",
      highlight: "por un equipo de arquitectos",
      prompt: "¿Qué función sintáctica desempeña «por un equipo de arquitectos»?",
      answer: "Complemento Agente (CAg)",
      accepts: ["cag", "complemento agente"],
      options: [
        "Complemento Agente (CAg)",
        "Complemento Circunstancial de Causa (CCCausa)",
        "Complemento de Régimen Verbal (CRV)",
        "Sujeto Paciente"
      ],
      explanation: "Paso 1: El verbo está en voz pasiva perifrástica («fue restaurado», ser + participio). Paso 2: El GPrep introducido por «por» designa a quien realiza la acción y pasa a Sujeto en voz activa («Un equipo de arquitectos restauró el puente») → es CAg.",
      topic1: "sintaxis-basica-1eso",
      topic2: "sintaxis-ngle-2eso"
    },
    {
      tab: "sintaxis",
      sub: "crv-cc-cag",
      courses: ["1-eso", "2-eso"],
      context: "«El paquete urgente llegó ayer por correo certificado.»",
      highlight: "por correo certificado",
      prompt: "En esta oración en voz activa («llegó»), ¿qué función cumple «por correo certificado»?",
      answer: "Complemento Circunstancial de Modo / Medio (CCM)",
      accepts: ["ccm", "cc", "complemento circunstancial", "cc de modo"],
      options: [
        "Complemento Circunstancial de Modo / Medio (CCM)",
        "Complemento Agente (CAg)",
        "Complemento de Régimen Verbal (CRV)",
        "Complemento Indirecto (CI)"
      ],
      explanation: "Paso 1: ¡Atención a la trampa! Aunque empieza por «por», el verbo «llegó» está en VOZ ACTIVA, por lo que jamás puede ser Complemento Agente. Paso 2: Indica el medio o modo por el que llegó el paquete → es CC.",
      topic1: "sintaxis-basica-1eso",
      topic2: "sintaxis-ngle-2eso"
    }
  ];

  function generateLenguaWorkshopChallenge(course, tabOpt, subFilterOpt) {
    const is2Eso = course === "2-eso";
    const activeTab = (tabOpt === "morfologia" || tabOpt === "sintaxis")
      ? tabOpt
      : (Math.random() < 0.5 ? "morfologia" : "sintaxis");
    const sub = subFilterOpt || "all";

    // 45% probabilidad de generar un reto combinatorio fresco al vuelo
    if (Math.random() < 0.45) {
      if (activeTab === "morfologia" && (sub === "all" || sub === "categorias" || sub === "formacion")) {
        const pool = is2Eso
          ? LENGUA_DYNAMIC_POOLS.morfologia1Eso.concat(
              LENGUA_DYNAMIC_POOLS.morfologia2Eso.map((x) => ({
                word: x.word,
                cat: `verbo formado por ${x.proc}`,
                wrong: `palabra formada por ${x.wrong}`,
                reason: x.reason
              }))
            )
          : LENGUA_DYNAMIC_POOLS.morfologia1Eso;
        const m = pickRandom(pool);
        return {
          tab: "morfologia",
          sub: "formacion",
          context: `Análisis morfológico del vocablo «${m.word}»`,
          highlight: m.word,
          prompt: `Clasifica morfológicamente o por su formación el término «${m.word}»:`,
          answer: m.cat,
          accepts: [m.cat],
          options: shuffleArray([m.cat, m.wrong, "adverbio de afirmación", "pronombre demostrativo"]),
          explanation: `Paso 1: Examinamos los constituyentes y categoría de «${m.word}». Paso 2: Como ${m.reason}, se clasifica como: ${m.cat}.`,
          topicId: is2Eso ? "morfologia-avanzada-2eso" : "morfologia-categorias-1eso"
        };
      }
      if (activeTab === "sintaxis" && (sub === "all" || sub === "cd-ci-atr" || sub === "sujeto-predicado")) {
        const s = pickRandom(LENGUA_DYNAMIC_POOLS.sintaxis2Eso);
        const fullSent = `${s.subj} ${s.verb} ${s.cd} ${s.ci} ${s.cc}.`;
        const targets = [
          {
            hl: s.subj,
            ans: "Sujeto (SN / GN)",
            acc: ["sujeto"],
            opts: ["Sujeto (SN / GN)", "Complemento Directo (CD)", "Atributo (Atr)", "Complemento Agente (CAg)"],
            exp: `Paso 1: Aplicamos la prueba de concordancia con el verbo «${s.verb}». Paso 2: Si cambiamos el número del verbo, «${s.subj}» tiene que cambiar obligatoriamente → es el Sujeto.`
          },
          {
            hl: s.cd,
            ans: "Complemento Directo (CD)",
            acc: ["cd", "complemento directo"],
            opts: ["Complemento Directo (CD)", "Complemento Indirecto (CI)", "Sujeto", "Complemento de Régimen (CRV)"],
            exp: `Paso 1: Se sustituye por el pronombre átono «${s.cdPron}» («${s.subj} ${s.cdPron} ${s.verb} ${s.ci}»). Paso 2: En voz pasiva pasa a ser Sujeto Paciente → es Complemento Directo (CD).`
          },
          {
            hl: s.ci,
            ans: "Complemento Indirecto (CI)",
            acc: ["ci", "complemento indirecto"],
            opts: ["Complemento Indirecto (CI)", "Complemento Directo (CD)", "Complemento de Régimen (CRV)", "Complemento Circunstancial (CC)"],
            exp: `Paso 1: Introduce al destinatario o beneficiario de la acción verbal. Paso 2: Se sustituye por el pronombre «${s.ciPron}» («${s.subj} ${s.ciPron} ${s.verb} ${s.cd}») → es Complemento Indirecto (CI).`
          },
          {
            hl: s.cc,
            ans: s.ccType,
            acc: ["cc", "ccl", "cct", "ccm", "complemento circunstancial"],
            opts: [s.ccType, "Complemento Directo (CD)", "Complemento de Régimen (CRV)", "Atributo (Atr)"],
            exp: `Paso 1: Es un sintagma que expresa una circunstancia (lugar, tiempo o modo) de la acción y puede suprimirse sin que la oración sea agramatical. Paso 2: Cumple la función de ${s.ccType}.`
          }
        ];
        const chosen = pickRandom(targets);
        return {
          tab: "sintaxis",
          sub: "cd-ci-atr",
          context: `«${fullSent}»`,
          highlight: chosen.hl,
          prompt: `¿Qué función sintáctica desempeña el sintagma destacado «${chosen.hl}»?`,
          answer: chosen.ans,
          accepts: chosen.acc,
          options: shuffleArray(chosen.opts),
          explanation: chosen.exp,
          topicId: is2Eso ? "sintaxis-ngle-2eso" : "sintaxis-basica-1eso"
        };
      }
    }

    // Selección del banco curado con filtros de pestaña y subcategoría
    let pool = LENGUA_WORKSHOP_BANK.filter((item) => item.tab === activeTab);
    if (sub !== "all") {
      const subPool = pool.filter((item) => item.sub === sub);
      if (subPool.length) pool = subPool;
    }
    const coursePool = pool.filter((item) => item.courses.includes(course));
    if (coursePool.length) pool = coursePool;

    const item = pickRandom(pool) || LENGUA_WORKSHOP_BANK[0];
    return {
      tab: item.tab,
      sub: item.sub,
      context: item.context,
      highlight: item.highlight,
      prompt: item.prompt,
      answer: item.answer,
      accepts: item.accepts || [item.answer],
      options: shuffleArray(item.options.slice()),
      explanation: item.explanation,
      topicId: is2Eso ? item.topic2 : item.topic1
    };
  }

  window.AulaEngine = {
    GRAMMAR_IDS,
    VOCAB_IDS,
    escapeHtml,
    shuffleArray,
    pickRandom,
    normalizeAnswer,
    isEquivalentAnswer,
    getActivityCatalog,
    getMechanicMeta,
    getAllVocabItems,
    playTone,
    speakText,
    launchConfetti,
    clearActiveTimers,
    buildActivityChallenge,
    renderChallenge,
    generateMentalMathQuestion,
    getIrregularVerbsList,
    buildIrregularVerbDrill,
    generateLenguaWorkshopChallenge
  };
})();
