(() => {
  const $ = id => document.getElementById(id);
  const el = (tag, text, cls) => {const e=document.createElement(tag); if (text!==null) e.textContent=text; if (cls) e.className=cls; return e;};
  let decks=STARTERS.map(Engine.validate), deck=decks[0], records=[], sequence=[], at=0, pending=null;
  let view="home";
  const setStatus=(text)=>{$("status").textContent=text; $("status").hidden=!text;};
  function show(next) {
    ["home","quiz","result"].forEach(id=>$(id).hidden=id!==next);
    $("hero").hidden=next!=="home";
    document.querySelector("main").classList.toggle("padtop",next!=="home");
    view=next;
    renderMap();
  }
  function renderMap() {
    const rows=Engine.analyze(deck,records);
    const list=$("topicList");
    list.replaceChildren();
    $("coverMeta").textContent=rows.filter(r=>r.seen).length+" / "+rows.length+" topics attempted";
    for (const r of rows) {
      const item=el("li",null), line=el("div",null,"row");
      line.append(el("span",r.topic),el("small",r.seen+"/"+r.total,"nums"));
      const dots=el("div",null,"topic-progress"); dots.setAttribute("aria-label",r.got+" got it, "+(r.fix+r.spelling)+" review, "+r.skip+" skipped, "+(r.total-r.seen)+" not tried");
      for (let i=0;i<r.total && i<24;i++) {
        const c = i<r.got ? "got" : i<r.got+r.fix+r.spelling ? "fix" : i<r.seen ? "skip" : "";
        const bit=el("span",null,"bit "+c); bit.setAttribute("aria-hidden","true"); dots.append(bit);
      }
      item.append(line,dots); list.append(item);
    }
  }
  function renderChoices() {
    $("deckSelect").replaceChildren(...decks.map((d,i)=>{const o=el("option",d.title);o.value=i;return o;}));
    $("deckSelect").value=decks.indexOf(deck);
    $("deckMeta").textContent=Engine.analyze(deck,[]).length+" topics · "+deck.cards.length+" questions";
    $("shareDeck").disabled=!["http:","https:"].includes(location.protocol);
    $("shareHint").textContent=$("shareDeck").disabled ? "Offline file: download your deck to share it."
       : "A deck link includes questions and answers, not results. Only share content you can share publicly.";
  }
  function start(mode) {
    setStatus("");
    if (mode!=="retry") records=Array(deck.cards.length).fill(null);
    const chosen=Engine.order(deck,mode,records);
    if (!chosen.length) return;
    sequence=chosen; at=0; pending=null;
    show("quiz"); question();
  }
  function question() {
    const card=deck.cards[sequence[at]];
    $("counter").textContent="Question "+(at+1)+" / "+sequence.length;
    $("topic").textContent=card.topic;
    $("bar").style.width=(at/sequence.length*100)+"%";
    $("question").textContent=card.prompt;
    $("answer").value=""; $("answer").disabled=false;
    $("answerForm").hidden=false; $("feedback").hidden=true; $("nextWrap").hidden=true;
    pending=null;
    $("question").focus();
  }
  function check(skip=false) {
    if (pending!==null) return;
    const card=deck.cards[sequence[at]], input=$("answer").value;
    if (!skip && !input.trim()) { $("answer").focus(); return; }
    pending=skip ? "skip" : Engine.grade(card,input);
    const f=$("feedback");
    f.className="feedback "+(pending==="got"?"ok":pending==="review"?"":"problem");
    const title={got:"Got it.",miss:"Review this one.",skip:"Skipped for this run.",spelling:"Almost. Check the spelling.",review:"Compare with the model answer."}[pending];
    f.replaceChildren(el("p",title),el("p","Model answer: "+card.answers.join(" / ")));
    if (!skip && pending!=="got") f.append(el("p","You wrote: "+input,"muted"));
    if (card.note) f.append(el("p",card.note,"muted"));
    $("answerForm").hidden=true; f.hidden=false; $("nextWrap").hidden=false;
    $("override").hidden=!["review","miss","spelling"].includes(pending);
    $("override").textContent=pending==="review"?"Count as correct":"Accept my wording";
    $("correctDown").hidden=pending!=="review";
    $("next").hidden=pending==="review";
    $("next").textContent=at===sequence.length-1 ? "See study plan" : "Next question";
    ($(pending==="review"?"override":"next")).focus();
  }
  function commit(value=pending) {
    if (value===null || value==="review") return;
    records[sequence[at]]=value; at++;
    if (at>=sequence.length) result(); else { renderMap(); question(); }
  }
  function result() {
    if (view==="quiz" && pending!==null && pending!=="review" && at<sequence.length) records[sequence[at]]=pending;
    pending=null;
    show("result");
    const rows=Engine.analyze(deck,records);
    const count=k=>rows.reduce((n,r)=>n+r[k],0);
    $("score").textContent=count("got")+" / "+count("seen");
    $("verdict").textContent=count("got")+" got it · "+(count("fix")+count("spelling"))+" to review · "+count("skip")+" skipped · "+(deck.cards.length-count("seen"))+" not tried.";
    $("retry").disabled=Engine.order(deck,"retry",records).length===0;
    plan();
    $("resultTitle").focus();
  }
  function plan() {
    const parts=Engine.plan(Engine.analyze(deck,records), $("budget").value);
    const node=$("plan"); node.replaceChildren();
    for (const part of parts) {
      const item=el("article",null,"summary-item");
      item.append(el("strong",part.minutes+" min · "+part.topic),el("p",part.action));
      if (part.sample) item.append(el("p",part.sample,"muted"));
      node.append(item);
    }
    if (!parts.length) node.append(el("p","You got every question in this deck. Try a fresh deck or come back tomorrow.","muted"));
  }
  function add(next) {
    decks=decks.slice(0,STARTERS.length).concat(next);
    deck=next; records=[]; renderChoices(); show("home"); $("builder").open=false; setStatus("Loaded "+deck.title+".");
  }
  function file(filename, data) {
    const url=URL.createObjectURL(data); const link=el("a",null); link.download=filename; link.href=url;
    document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),4000);
  }
  function saveReceipt() {
    const c=document.createElement("canvas");c.width=1200;c.height=630;
    const g=c.getContext("2d"); if (!g) {setStatus("This browser cannot create a study card.");return;}
    const cut=(s,w)=>{if(g.measureText(s).width<=w)return s; const a=Array.from(s);while(a.length&&g.measureText(a.join("")+"…").width>w)a.pop();return a.join("")+"…";};
    const draw=(s,x,y,style,color,w=1040)=>{g.font=style;g.fillStyle=color;g.fillText(cut(s,w),x,y);};
    g.fillStyle="#101522";g.fillRect(0,0,1200,630);g.fillStyle="#d8fd79";g.fillRect(0,0,1200,14);
    draw("BLINDSPOT SPRINT   /   STUDY RECEIPT",70,91,"700 27px system-ui","#d8fd79");
    draw(deck.title,70,158,"700 41px system-ui","#f7f5ef");
    const rows=Engine.analyze(deck,records);
    draw($("score").textContent+"   got it",70,264,"800 77px system-ui","#d8fd79");
    draw(rows.filter(r=>r.seen).length+" of "+rows.length+" topics attempted",70,314,"400 29px system-ui","#bbc3d6");
    g.strokeStyle="#374057";g.beginPath();g.moveTo(70,354);g.lineTo(1128,354);g.stroke();
    const parts=Engine.plan(rows,$("budget").value);
    if(!parts.length) draw("All questions in this deck done.",70,429,"600 35px system-ui","#f7f5ef");
    parts.forEach((part,i)=>draw(part.minutes+" min  ·  "+part.topic,70,419+i*53,"650 32px system-ui","#f7f5ef"));
    draw("No names. No answers. Just what to revise next.",70,586,"500 24px system-ui","#bbc3d6");
    c.toBlob(blob=>{if(blob) file("blindspot-study-card.png",blob);else setStatus("The card couldn't be created.");},"image/png");
  }
  $("deckSelect").addEventListener("change",()=>{deck=decks[Number($("deckSelect").value)];records=[];setStatus("");renderChoices();renderMap();});
  $("quick").onclick=()=>start("quick");
  $("full").onclick=()=>start("full");
  $("retry").onclick=()=>start("retry");
  $("check").onclick=null;
  $("answerForm").onsubmit=e=>{e.preventDefault();check();};
  $("answer").onkeydown=e=>{if (e.key==="Enter"&&(e.ctrlKey||e.metaKey)) {e.preventDefault();check();}};
  $("skip").onclick=()=>check(true);
  $("next").onclick=()=>commit();
  $("override").onclick=()=>commit("got");
  $("correctDown").onclick=()=>commit("miss");
  $("end").onclick=result;
  $("budget").onchange=plan;
  $("saveCard").onclick=saveReceipt;
  $("homeBtn").onclick=()=>{setStatus("");show("home");$("quick").focus();};
  $("fillExample").onclick=()=>{$("custom").value="My revision deck\nGeography\tWhat is the capital of Ireland?\tDublin\nMaths\tWhat is 7 × 8?\t56\tSeven groups of eight.";$("importError").hidden=true;};
  const err=(e)=>{$("importError").textContent=e.message||String(e);$("importError").hidden=false;};
  $("loadText").onclick=()=>{try{add(Engine.parse($("custom").value));$("importError").hidden=true;}catch(e){err(e);}};
  $("importFile").onchange=async e=>{
    const f=e.target.files[0];if(!f)return;
    try{if(f.size>524288)throw Error("Choose a file smaller than 512 KiB.");add(Engine.parse(await f.text()));$("importError").hidden=true;}catch(x){err(x);}finally{e.target.value="";}
  };
  $("getDeck").onclick=()=>file("blindspot-deck.json",new Blob([JSON.stringify(deck,null,2)],{type:"application/json"}));
  $("shareDeck").onclick=async()=>{
    try {
      const url=new URL(location.href);url.search="";url.hash="deck="+Engine.linkData(deck);
      if (!navigator.clipboard) throw Error("Clipboard is unavailable here. Download the deck instead.");
      await navigator.clipboard.writeText(url.href);
      setStatus("Deck link copied. Only share material you have permission to share.");
    } catch(e) {setStatus(e.message);}
  };
  if(location.hash.startsWith("#deck=")){
    try{add(Engine.fromLink(location.hash.slice(6)));}catch(e){setStatus(e.message);}
  }
  renderChoices();show("home");
})();
