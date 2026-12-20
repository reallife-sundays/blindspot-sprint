const test=require("node:test");
const assert=require("node:assert/strict");
const E=require("../src/engine.js");
const card=(topic,prompt="Question "+topic,answer="zwölf")=>({topic,prompt,answers:[answer]});
const standard=()=>E.validate({version:1,title:"Demo",cards:[card("A"),card("A","Second A"),card("B"),card("C")]});
test("case and terminal punctuation do not matter",()=>assert.equal(E.grade(card("A"),"  ZWÖLF!  "),"got"));
test("accent and ß remain reviewable spelling distinctions",()=>{
  assert.equal(E.grade(card("A"),"zwolf"),"spelling");
  assert.equal(E.grade(card("A","Name?","heiße"),"heisse"),"spelling");
});
test("Unicode normalization and smart apostrophe work",()=>{
  assert.equal(E.grade(card("A"),"zwo\u0308lf"),"got");
  assert.equal(E.grade(card("A","Translation","that's it"),"that’s it"),"got");
});
test("wrong and blank answers stay distinct",()=>{
  assert.equal(E.grade(card("A"),"dreizehn"),"miss");
  assert.equal(E.grade(card("A")," "),"skip");
});
test("writing calls for a human judgment",()=>assert.equal(E.grade({...card("A"),mode:"rubric"},"anything"),"review"));
test("one question per distinct topic, all questions, and misses are different modes",()=>{
  assert.deepEqual(E.order(standard(),"quick"),[0,2,3]);
  assert.deepEqual(E.order(standard(),"full"),[0,1,2,3]);
  assert.deepEqual(E.order(standard(),"retry",["spelling","got","miss",null]),[0,2]);
});
test("coverage leaves unseen distinct from skipped",()=>{
  assert.deepEqual(E.analyze(standard(),["got",null,"skip","spelling"]).map(r=>[r.total,r.seen,r.got,r.skip,r.spelling]),[[2,1,1,0,0],[1,1,0,1,0],[1,1,0,0,1]]);
});
test("study budget prioritizes wrong answers over unattempted topics",()=>{
  const rows=E.analyze(standard(),["got",null,"miss","spelling"]);
  assert.deepEqual(E.plan(rows,5).map(r=>[r.topic,r.minutes]),[["B",5]]);
  const plan=E.plan(rows,13);
  assert.equal(plan.reduce((n,r)=>n+r.minutes,0),13);
  assert.equal(plan[1].topic,"C");
  assert.deepEqual(E.plan(E.analyze(standard(),["got","got","got","got"]),15),[]);
});
test("text imports handle tabs, aliases, notes, mode and Windows newlines",()=>{
  const d=E.parse("# Hello\r\nScience\tQ1\tanswer || other\tNote\r\nWriting\tQ2\tModel\tRubric\trubric");
  assert.equal(d.title,"Hello");
  assert.deepEqual(d.cards[0].answers,["answer","other"]);
  assert.equal(d.cards[1].mode,"rubric");
});
test("reject malformed and duplicate decks",()=>{
  for(const x of ["", "Deck\nbroken line", '{"version":0}',"Title\nA\tQ\t1\nA\tQ\t2"])
    assert.throws(()=>E.parse(x));
  assert.throws(()=>E.validate({version:1,title:"Too many",cards:Array.from({length:19},(_,i)=>card("t"+i))}));
});
test("share hash round-trips UTF-8 without learner answers or grades",()=>{
  const d=standard(); d.title="Épreuve 🔎"; d.records=["miss"]; d.typed=["private"];
  assert.deepEqual(E.fromLink(E.linkData(d)),E.validate(d));
  assert.deepEqual(Object.keys(E.fromLink(E.linkData(d))),["version","title","cards"]);
  for(const x of [" !","a","a".repeat(16001)]) assert.throws(()=>E.fromLink(x));
});
test("demo lessons have intentional coverage and place German writing last",()=>{
  const fs=require("node:fs");const path=require("node:path");const vm=require("node:vm");
  const starters=vm.runInNewContext(fs.readFileSync(path.join(__dirname,"../src/decks.js"),"utf8")+"\nSTARTERS");
  const [g,s]=Array.from(starters,E.validate);
  assert.equal(g.cards.length,21);assert.equal(E.order(g,"quick").length,10);
  assert.equal(g.cards[E.order(g,"quick").at(-1)].mode,"rubric");
  assert.equal(s.cards.length,13);assert.equal(E.order(s,"quick").length,8);
});
