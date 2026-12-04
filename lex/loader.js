// Dopisuje wpisy z plików lex/*.js do window.LEXICON. Format: jedna linia = "angielski|polski".
window.LX = function (level, cat, text) {
  const L = (window.LEXICON[level] = window.LEXICON[level] || { words: [], phrases: [] });
  for (const line of text.split("\n")) {
    const s = line.trim();
    if (s && s.includes("|")) L[cat].push(s);
  }
};
