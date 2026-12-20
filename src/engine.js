/* Pure, dependency-free sprint engine. */
const Engine = (() => {
  const clean = s => s.normalize("NFC").toLowerCase().replace(/[\u2018\u2019]/g, "'")
    .trim().replace(/[\s]+/g, " ").replace(/[.!?]+$/, "").trim();
  const bare = s => clean(s).normalize("NFD").replace(/\p{M}/gu, "").replace(/ß/g, "ss");
  function grade(card, input) {
    if (!input.trim()) return "skip";
    if (card.mode === "rubric") return "review";
    if (card.answers.some(x => clean(x) === clean(input))) return "got";
    if (card.answers.some(x => bare(x) === bare(input))) return "spelling";
    return "miss";
  }
  function validate(raw) {
    if (!raw || typeof raw !== "object" || raw.version !== 1) throw Error("Use a version 1 deck.");
    const valid = (x, max) => typeof x === "string" && x.trim().length > 0 && x.length <= max;
    if (!valid(raw.title, 80)) throw Error("Give your deck a title (1–80 characters).");
    if (!Array.isArray(raw.cards) || !raw.cards.length || raw.cards.length > 200)
      throw Error("A deck needs 1–200 questions.");
    const prompts = new Set(), topics = new Set();
    const cards = raw.cards.map((row, i) => {
      if (!row || !valid(row.topic, 40) || !valid(row.prompt, 300) ||
          !Array.isArray(row.answers) || !row.answers.length || row.answers.length > 8 ||
          row.answers.some(x => !valid(x, 650)) ||
          (row.mode !== undefined && !["exact", "rubric"].includes(row.mode)) ||
          (row.note !== undefined && (typeof row.note !== "string" || row.note.length > 500))) {
        throw Error("Check topic, question and answers on card " + (i + 1) + ".");
      }
      const key = clean(row.topic) + "\u0000" + clean(row.prompt);
      if (prompts.has(key)) throw Error("Duplicate question on card " + (i + 1) + ".");
      prompts.add(key);
      topics.add(row.topic.trim());
      return {topic: row.topic.trim(), prompt: row.prompt.trim(), answers: row.answers.map(x=>x.trim()),
              mode: row.mode || "exact", note: (row.note || "").trim()};
    });
    if (topics.size > 18) throw Error("Keep each deck to 18 topics or fewer.");
    return {version: 1, title: raw.title.trim(), cards};
  }
  function parse(text) {
    if (text.length > 196608) throw Error("Deck exceeds the 192 Ki-character limit.");
    if (text.trim().startsWith("{")) {
      try { return validate(JSON.parse(text)); }
      catch (e) { throw e instanceof SyntaxError ? Error("That JSON is not valid.") : e; }
    }
    const lines = text.split(/\r?\n/);
    const title = lines.shift()?.trim().replace(/^#\s*/, "");
    const cards = lines.flatMap((line, i) => {
      if (!line.trim()) return [];
      const cols = line.split("\t").map(x=>x.trim());
      if (cols.length < 3 || cols.length > 5)
        throw Error("Line " + (i + 2) + ": separate topic, question and answer with tabs.");
      const [topic, prompt, answer, note, mode] = cols;
      return [{topic, prompt, answers: answer.split(" || ").map(s=>s.trim()),
               note, mode: mode || undefined}];
    });
    return validate({version: 1, title, cards});
  }
  function order(deck, mode, previous = []) {
    const groups = new Map();
    deck.cards.forEach((card, i) => {
      if (!groups.has(card.topic)) groups.set(card.topic, []);
      groups.get(card.topic).push(i);
    });
    if (mode === "retry") return previous.flatMap((r, i) => ["miss","spelling","skip"].includes(r) ? [i] : []);
    if (mode === "full") return [...groups.values()].flat();
    return [...groups.values()].map(g=>g[0]);
  }
  function analyze(deck, results) {
    const rows = new Map();
    deck.cards.forEach((q, i) => {
      if (!rows.has(q.topic)) rows.set(q.topic, {topic:q.topic, total:0, seen:0, got:0, fix:0, spelling:0, skip:0, sample:null});
      const a = rows.get(q.topic), r = results[i];
      a.total++;
      if (!["got","miss","spelling","skip"].includes(r)) return;
      a.seen++;
      if (r === "got") a.got++;
      if (r === "miss") { a.fix++; a.sample ??= q.prompt; }
      if (r === "spelling") { a.spelling++; a.sample ??= q.prompt; }
      if (r === "skip") { a.skip++; a.sample ??= q.prompt; }
    });
    return [...rows.values()];
  }
  function plan(rows, requested) {
    const budget = Math.min(120, Math.max(5, Math.round(Number(requested) || 15)));
    const ranked = rows.map((r, i) => ({...r, i, weight:3*r.fix + 2*r.spelling + 1.8*r.skip + (r.total-r.seen)/r.total}))
                      .filter(r=>r.weight>0)
                      .sort((a,b)=>b.weight-a.weight || a.i-b.i).slice(0, Math.min(3, Math.floor(budget/5)));
    if (!ranked.length) return [];
    const unit = Math.floor(budget/ranked.length);
    return ranked.map((r,i)=>{
      const action = r.fix ? "Check the model answer, then answer again without looking."
        : r.spelling ? "Write the correct spelling from memory twice."
        : r.skip ? "Read one example, then try the skipped question."
        : "Try more questions in this topic with the full run.";
      return {topic:r.topic, minutes:unit+(i<budget%ranked.length ? 1:0), action, sample:r.sample};
    });
  }
  function linkData(deck) {
    const bytes = new TextEncoder().encode(JSON.stringify(validate(deck)));
    if (bytes.length > 12000) throw Error("This deck is too big for a link. Download the deck instead.");
    return btoa(String.fromCharCode(...bytes)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"");
  }
  function fromLink(encoded) {
    if (!/^[\w-]{1,16000}$/.test(encoded)) throw Error("This deck link is too large or damaged.");
    try {
      const bytes = Uint8Array.from(atob(encoded.replace(/-/g,"+").replace(/_/g,"/")), c=>c.charCodeAt(0));
      return validate(JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(bytes)));
    } catch { throw Error("This deck link is damaged or incompatible."); }
  }
  return {grade, validate, parse, order, analyze, plan, linkData, fromLink};
})();
if (typeof module !== "undefined" && module.exports) module.exports = Engine;
