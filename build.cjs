const fs = require("node:fs");
const code = ["engine","decks","app"].map(n=>fs.readFileSync("src/"+n+".js","utf8")).join("\n");
const page=fs.readFileSync("src/page.html","utf8").replace("/* __INLINE_JS__ */",()=>code.replace(/<\/script/gi,"<\\/script"));
fs.mkdirSync("dist",{recursive:true});
fs.writeFileSync("dist/index.html",page);
fs.writeFileSync("index.html",page);
eval(fs.readFileSync("src/decks.js","utf8")+"\nglobalThis.deckFallback=STARTERS;");
let text="# Blindspot Sprint — offline revision sheet\n\nCover the model answer. Say or write yours first, then uncover it.\n";
for(const d of globalThis.deckFallback){text+="\n"+d.title+"\n====================\n";for(const [i,c] of d.cards.entries())text+="\n"+(i+1)+". ["+c.topic+"] "+c.prompt+"\n   Model: "+c.answers.join(" / ")+"\n   "+c.note+"\n";}
fs.writeFileSync("revision-sheet.txt",text);
