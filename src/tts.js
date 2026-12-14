export function initTts({
  playBtn,
  stopBtn,
  chainBtn = null,
  nextBtn = null,
  textEl,
  langEl = null,
  renderEvent = "pj:render",
  langMap = { en: "en-US", pl: "pl-PL", fr: "fr-FR" },
  rate = 0.98
} = {}) {
  if (!playBtn || !stopBtn || !textEl) return null;

  let chain = false;
  let autoNext = false;
  let gen = 0;

  const setChain = (on) => {
    chain = Boolean(on);
    if (chainBtn) {
      chainBtn.classList.toggle("is-active", chain);
      chainBtn.setAttribute("aria-pressed", String(chain));
    }
  };

  const halt = () => {
    gen += 1;
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    playBtn.classList.remove("is-speaking");
  };

  const speak = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    halt();
    const content = (textEl.innerText || textEl.textContent || "").trim();
    if (!content) return;
    const myGen = ++gen;
    const u = new SpeechSynthesisUtterance(content);
    const code = (langEl ? langEl.textContent : "fr").trim().toLowerCase();
    u.lang = langMap[code] || langMap.fr || "fr-FR";
    u.rate = rate;
    u.onstart = () => { if (myGen === gen) playBtn.classList.add("is-speaking"); };
    u.onend = () => {
      if (myGen !== gen) return;
      playBtn.classList.remove("is-speaking");
      if (chain && nextBtn && !nextBtn.disabled) {
        autoNext = true;
        nextBtn.click();
      } else if (chain) {
        setChain(false);
      }
    };
    u.onerror = () => { if (myGen === gen) playBtn.classList.remove("is-speaking"); };
    window.speechSynthesis.speak(u);
  };

  playBtn.addEventListener("click", speak);
  stopBtn.addEventListener("click", () => { autoNext = false; setChain(false); halt(); });
  if (chainBtn) {
    chainBtn.addEventListener("click", () => {
      setChain(!chain);
      if (chain && typeof window !== "undefined" && "speechSynthesis" in window && !window.speechSynthesis.speaking) {
        speak();
      }
    });
  }
  if (typeof document !== "undefined" && renderEvent) {
    document.addEventListener(renderEvent, () => {
      if (autoNext) {
        autoNext = false;
        if (chain) setTimeout(speak, 120);
        return;
      }
      halt();
    });
  }

  return { speak, halt, setChain, isChain: () => chain };
}
