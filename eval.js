// eval.js starter. Fill in the four TODOs, then run: node eval.js
// You should not need any libraries. Plain Node.js is enough.
const fs = require('fs');

// --- 1. Load the inputs (already done for you) -----------------------------
function loadTestSet(path) {
  const lines = fs.readFileSync(path, 'utf8').trim().split('\n').slice(1);
  return lines.map(line => {
    const [query, ids] = line.split(',');
    return { query, correctIds: ids.split(';').map(Number) };
  });
}
const testSet = loadTestSet('test-set.csv');
const results = JSON.parse(fs.readFileSync('search-results.json', 'utf8'));

// --- 2. Reciprocal Rank ----------------------------------------------------
function reciprocalRank(rankedIds, correctIds) {
  const rank = rankOf(rankedIds, correctIds);
  return rank === null ? 0 : 1 / rank;
}

// 1-based rank of the first correct id in the top 10, or null if it is a miss.
function rankOf(rankedIds, correctIds) {
  const top10 = rankedIds.slice(0, 10);
  const idx = top10.findIndex(id => correctIds.includes(Number(id)));
  return idx === -1 ? null : idx + 1;
}

// --- 3. Evaluation loop ----------------------------------------------------
let keywordRRSum = 0, semanticRRSum = 0;
let keywordHits = 0, semanticHits = 0;
const rows = [];

for (const { query, correctIds } of testSet) {
  const { keyword = [], semantic = [] } = results[query] || {};

  const kwRR = reciprocalRank(keyword, correctIds);
  const semRR = reciprocalRank(semantic, correctIds);

  keywordRRSum += kwRR;
  semanticRRSum += semRR;
  if (kwRR > 0) keywordHits++;
  if (semRR > 0) semanticHits++;

  rows.push({
    query,
    kwRank: rankOf(keyword, correctIds),
    semRank: rankOf(semantic, correctIds),
  });
}

const n = testSet.length;
const keywordMRR = keywordRRSum / n;
const semanticMRR = semanticRRSum / n;
const keywordRecall = keywordHits / n;
const semanticRecall = semanticHits / n;

// --- 4. Print markdown comparison table ------------------------------------
const show = rank => (rank === null ? 'miss' : String(rank));
const fmt = x => x.toFixed(2);

console.log('| Query | Keyword rank | Semantic rank |');
console.log('|---|---|---|');
for (const r of rows) {
  console.log(`| ${r.query} | ${show(r.kwRank)} | ${show(r.semRank)} |`);
}
console.log(
  `| **Summary** | **MRR ${fmt(keywordMRR)} · Recall@10 ${fmt(keywordRecall)}** | ` +
  `**MRR ${fmt(semanticMRR)} · Recall@10 ${fmt(semanticRecall)}** |`
);
