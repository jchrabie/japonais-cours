/* Lecteur audio : prononciation japonaise avec la voix du navigateur (Web Speech API).
 * Aucune dépendance, aucune donnée stockée. Seul le texte japonais du cours est lu à voix haute ;
 * selon le navigateur, une voix « réseau » peut envoyer ce texte à son éditeur (voir README).
 *
 * API : window.JAPONAIS_AUDIO = { available(), speak(texte), bind(élément, texte, options), unbind(élément) }
 *  - bind ajoute un bouton 🔊 à côté de l'élément (ou dedans avec { inside: true }) et pose lang="ja" dessus ;
 *  - un élément statique peut aussi porter data-speak="texte à lire" : il est lié au chargement.
 */
(() => {
  "use strict";
  const synth = window.speechSynthesis;
  const supported = Boolean(synth && window.SpeechSynthesisUtterance);
  const ICON = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path class="speak-cone" d="M4 9.5v5h3.5L12 19V5L7.5 9.5z"/><path class="speak-wave w1" d="M15 9.2a4 4 0 0 1 0 5.6"/><path class="speak-wave w2" d="M17.6 6.6a7.6 7.6 0 0 1 0 10.8"/></svg>';
  const RATE = 0.85; // un peu plus lent que la normale pour l'apprentissage
  const buttons = new WeakMap();
  const all = new Set();
  let voice = null;
  let voicesLoaded = false;

  if (!document.querySelector('link[href$="audio.css"]')) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "assets/css/audio.css";
    document.head.appendChild(link);
  }

  const japaneseVoices = () => (supported ? synth.getVoices() : []).filter((v) => /^ja([-_]|$)/i.test(v.lang));
  const available = () => supported && (!voicesLoaded || japaneseVoices().length > 0);

  function refresh() {
    if (supported) {
      const voices = synth.getVoices();
      voicesLoaded = voices.length > 0;
      const ja = japaneseVoices();
      // On préfère une voix locale (le texte reste sur l'appareil), puis une voix standard connue.
      const preferred = ["Kyoko", "O-Ren", "Otoya", "Nanami", "Haruka", "Google 日本語"];
      const rank = (v) => { const i = preferred.findIndex((name) => v.name.includes(name)); return (v.localService ? 0 : 100) + (i < 0 ? 50 : i); };
      voice = [...ja].sort((a, b) => rank(a) - rank(b))[0] || null;
    }
    for (const button of all) button.hidden = !available();
  }

  let playing = null;
  const setPlaying = (button) => {
    if (playing && playing !== button) playing.classList.remove("is-playing");
    playing = button || null;
    if (button) button.classList.add("is-playing");
  };

  function speak(text, button) {
    if (!available() || !text) return;
    synth.cancel();
    setPlaying(null);
    const utterance = new SpeechSynthesisUtterance(String(text));
    utterance.lang = "ja-JP";
    utterance.rate = RATE;
    if (voice) utterance.voice = voice;
    // Animation des ondes pendant la lecture (le bouton est retrouvé par son texte si non fourni).
    const target = button || [...all].find((b) => b.dataset.text === String(text) && b.isConnected);
    if (target) {
      utterance.onstart = () => setPlaying(target);
      const stop = () => { if (playing === target) setPlaying(null); };
      utterance.onend = stop;
      utterance.onerror = stop;
      target.classList.add("is-playing");
      playing = target;
    }
    synth.speak(utterance);
  }

  function unbind(element) {
    const button = buttons.get(element);
    if (!button) return;
    button.remove();
    all.delete(button);
    buttons.delete(element);
  }

  function bind(element, text, options = {}) {
    if (!element) return;
    if (!text) { unbind(element); return; }
    let button = buttons.get(element);
    if (!button) {
      button = document.createElement("button");
      button.type = "button";
      button.className = "speak-btn";
      button.innerHTML = ICON;
      button.title = "Écouter la prononciation";
      button.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        speak(button.dataset.text, button);
      });
      buttons.set(element, button);
      all.add(button);
      if (options.inside) element.append(button);
      else element.after(button);
    } else if (!button.isConnected) {
      // Le jeu a réécrit le contenu parent : on remet le bouton à sa place.
      if (options.inside) element.append(button);
      else element.after(button);
    }
    button.dataset.text = text;
    button.setAttribute("aria-label", `${options.label || "Écouter"} : ${text}`);
    button.hidden = !available();
    if (options.lang !== false) element.lang = "ja";
  }

  function scan(root = document) {
    for (const element of root.querySelectorAll("[data-speak]")) bind(element, element.dataset.speak);
  }

  window.JAPONAIS_AUDIO = { available, speak, bind, unbind };
  if (supported) {
    refresh();
    synth.addEventListener?.("voiceschanged", refresh);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => scan());
  else scan();
})();
