# Blindspot Sprint

**Find what to revise in one typed question per topic.**

Blindspot Sprint is a free, offline diagnostic for students who are tired of rereading everything. There are no multiple-choice clues. It shows which topics you tried, which answers to revisit, and what to work on in your next 5, 10, 15, or 30 minutes.

## Try it

Open `index.html` in a browser. No installation, account, API key, or network is needed for the offline file. Try the German or Science deck, or bring your own. The bundled [plain-text revision sheet](revision-sheet.txt) works without JavaScript.

1. Pick **One per topic** for a snapshot, or **Every question** for a full round.
2. Answer from memory. Accents can trigger a spelling check instead of a misleading automatic pass. You can accept alternate wording, and written questions are self-marked.
3. Use the coverage map, retry misses, or save a PNG study receipt. The PNG includes topic names and counts, not your actual answers.

## Bring a deck

Use **Use your own questions** → **Fill example** for the editable template. The first line is the title, then each line has tab-separated Topic, Question, Answer, optional Note, and optional Mode. Separate alternative answers with ` || `. Use `rubric` for self-marked writing. You can exchange decks as JSON or, when using a hosted copy, as a link.

Deck links carry the entire deck, including answers, in the URL fragment. Treat a shared deck as public material; it contains no student results. Imported text is rendered as text, not markup. Results and custom decks live in the current tab and reset on reload. Automatic checks compare authored strings, not meaning.

The starter decks are original practice questions, not publisher materials or a promise of complete syllabus mastery. A topic tried once is not a topic mastered.

## Develop

Requires Node.js 20+ only for building and testing:

```sh
node build.cjs
node --test tests/*.test.cjs
```

Sources are in `src/`; the build generates the self-contained root `index.html` and the plain-text sheet. To host, deploy the root `index.html` and `revision-sheet.txt` to a static host. There is no backend.

MIT licensed.
