(function () {
  "use strict";

  var questions = window.QUESTIONS;
  var memes = window.MEMES;

  var state = { index: 0, score: 0, answered: false, memeQueue: [] };

  function $(id) { return document.getElementById(id); }

  var el = {
    start: $("screen-start"), question: $("screen-question"), results: $("screen-results"),
    progress: $("progress"), scenario: $("scenario"), options: $("options"),
    feedback: $("feedback"), feedbackTitle: $("feedback-title"), feedbackText: $("feedback-text"),
    next: $("btn-next"), score: $("score"), resultMessage: $("result-message"),
    overlay: $("meme-overlay"), memeImg: $("meme-img"), squats: $("btn-squats")
  };

  function show(screen) {
    [el.start, el.question, el.results].forEach(function (s) { s.hidden = s !== screen; });
  }

  function shuffle(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  // Devuelve memes al azar sin repetir hasta agotar la lista.
  function nextMeme() {
    if (state.memeQueue.length === 0) {
      var last = state.lastMeme;
      state.memeQueue = shuffle(memes);
      if (memes.length > 1 && state.memeQueue[0] === last) state.memeQueue.push(state.memeQueue.shift());
    }
    state.lastMeme = state.memeQueue.shift();
    return state.lastMeme;
  }

  function renderQuestion() {
    var q = questions[state.index];
    state.answered = false;
    el.progress.textContent = "Pregunta " + (state.index + 1) + " de " + questions.length;
    el.scenario.textContent = q.scenario;
    $("bar-fill").style.width = (state.index / questions.length) * 100 + "%";
    updateScore();
    $("score-chip").hidden = false;
    el.feedback.hidden = true;
    el.options.innerHTML = "";
    q.options.forEach(function (text, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "btn option";
      var letter = document.createElement("span");
      letter.className = "option-letter";
      letter.textContent = String.fromCharCode(65 + i);
      letter.setAttribute("aria-hidden", "true");
      var label = document.createElement("span");
      label.className = "option-text";
      label.textContent = text;
      b.appendChild(letter);
      b.appendChild(label);
      b.dataset.index = String(i);
      b.addEventListener("click", function () { onAnswer(i); });
      el.options.appendChild(b);
    });
    show(el.question);
  }

  function optionButtons() { return Array.prototype.slice.call(el.options.children); }

  function lockOptions() { optionButtons().forEach(function (b) { b.disabled = true; }); }

  function updateScore() { $("score-live").textContent = String(state.score); }

  function showFeedback(title, text, ok) {
    el.feedback.className = "feedback " + (ok ? "ok" : "bad");
    $("bar-fill").style.width = ((state.index + 1) / questions.length) * 100 + "%";
    el.feedbackTitle.textContent = title;
    el.feedbackText.textContent = text;
    el.next.textContent = state.index === questions.length - 1 ? "Ver resultado" : "Siguiente";
    el.feedback.hidden = false;
    el.next.focus();
  }

  function onAnswer(i) {
    if (state.answered) return;
    state.answered = true;
    state.chosen = i;
    lockOptions();
    var q = questions[state.index];
    if (i === q.correctIndex) {
      state.score += 1;
      optionButtons()[i].classList.add("correct");
      updateScore();
      showFeedback("✅ ¡Correcto! +1 punto", q.explanation, true);
    } else {
      var m = nextMeme();
      el.memeImg.src = m.src;
      el.memeImg.alt = m.alt;
      el.overlay.hidden = false;
      el.squats.focus();
    }
  }

  function onSquatsDone() {
    el.overlay.hidden = true;
    var q = questions[state.index];
    var btns = optionButtons();
    btns[state.chosen].classList.add("wrong");
    btns[q.correctIndex].classList.add("correct");
    showFeedback("Respuesta correcta: " + q.options[q.correctIndex], q.explanation, false);
  }

  function onNext() {
    if (state.index < questions.length - 1) {
      state.index += 1;
      renderQuestion();
    } else {
      showResults();
    }
  }

  function showResults() {
    var total = questions.length;
    el.score.textContent = "Puntaje: " + state.score + "/" + total;
    var msg;
    if (state.score === total) msg = "¡Perfecto! Ya eres un arquitecto de AWS.";
    else if (state.score >= total * 0.6) msg = "¡Muy bien! Sigue practicando para dominar los servicios.";
    else msg = "¡Buen intento! Repasa los servicios y vuelve a jugar.";
    el.resultMessage.textContent = msg;
    $("result-icon").textContent = state.score === total ? "🏆" : state.score >= total * 0.6 ? "🎉" : "💪";
    $("score-chip").hidden = true;
    show(el.results);
  }

  function reset() {
    state.index = 0;
    state.score = 0;
    state.answered = false;
    state.memeQueue = [];
    el.overlay.hidden = true;
    renderQuestion();
  }

  $("btn-start").addEventListener("click", reset);
  $("btn-restart").addEventListener("click", reset);
  el.squats.addEventListener("click", onSquatsDone);
  el.next.addEventListener("click", onNext);
})();
