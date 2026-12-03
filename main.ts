// Apakah semua air sama? — R3 one-line answer picker.
// Gate: /output/entry.txt must be UTF-8 text of 1-140 characters, non-blank.
// Judge criteria, in order: (1) on-subject one-line answer (same or not, and why),
// (2) wit, (3) sharpness, (4) clarity, (5) originality.
// R3 angle: the standing line leaned on an abstract fate metaphor.
// This round trades abstraction for two lived Indonesian frustrations
// that land on first read: the empty gallon and the just-washed motorbike.
// Finisher revision: stance and subject guards added; shipped line unchanged.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Candidate = {
  text: string;
  subject: number;
  wit: number;
  sharp: number;
  clarity: number;
  originality: number;
};

const candidates: Candidate[] = [
  {
    // Pairwise winner vs the standing line: criterion 1 ties on an explicit
    // "Tidak" plus a reason, but the reason here is concrete timing rather
    // than an abstract fate; criterion 2 lands twice, once on the gallon
    // and once on the motorbike; criterion 3 is a crisp timing paradox;
    // criterion 4 reads in one breath at 90 characters; criterion 5 pairs
    // two frustrations no generic mineral-versus-flood line uses.
    text: "Tidak: sama H2O, beda timing: galon habis pas lagi haus, hujan turun pas baru nyuci motor.",
    subject: 10,
    wit: 10,
    sharp: 10,
    clarity: 10,
    originality: 9,
  },
  {
    // Runner-up and backup pick: the flood-sandal image is the most
    // original single scene in the pool, but it speaks only to flood
    // season, while the winner's gallon and motorbike frustrations
    // hit every week of the year — breadth wins criterion 2.
    text: "Tidak: air hujan bikin romantis di lagu, air banjir bikin romantisnya hilang bareng sandal.",
    subject: 9,
    wit: 9,
    sharp: 8,
    clarity: 10,
    originality: 10,
  },
  {
    text: "Tidak: galon 19 ribu diminum pelan-pelan, air keran gratis buat cuci motor—sama cair, beda kasta.",
    subject: 10,
    wit: 9,
    sharp: 9,
    clarity: 9,
    originality: 8,
  },
  {
    text: "Tidak: coba tawarkan air comberan ke orang haus—kimia bilang air, orangnya bilang makasih, nggak dulu.",
    subject: 9,
    wit: 9,
    sharp: 8,
    clarity: 9,
    originality: 8,
  },
  {
    text: "Tidak: H2O sama, tapi air PDAM mati ditungguin, air banjir datang ditangisin—yang satu kurang, yang satu kebanyakan.",
    subject: 10,
    wit: 8,
    sharp: 9,
    clarity: 9,
    originality: 8,
  },
  {
    text: "Tidak: air mata asin karena sedih, air laut asin karena garam—sama rasanya, beda yang bikin nangis.",
    subject: 9,
    wit: 8,
    sharp: 8,
    clarity: 9,
    originality: 8,
  },
  {
    text: "Tidak: kalau sama, kenapa kita berdoa minta hujan pas kemarau, tapi berdoa hujan berhenti pas banjir?",
    subject: 9,
    wit: 7,
    sharp: 9,
    clarity: 9,
    originality: 7,
  },
  {
    text: "Sama rumusnya, beda dramanya: air mata keluar pas galau, air hujan keluar pas jemuran baru kering.",
    subject: 9,
    wit: 8,
    sharp: 8,
    clarity: 9,
    originality: 8,
  },
  {
    text: "Tidak: yang satu diminum pas buka puasa, yang satu ditampung pas atap bocor—sama air, beda berkahnya.",
    subject: 9,
    wit: 7,
    sharp: 8,
    clarity: 9,
    originality: 8,
  },
  {
    text: "Tidak: es teh warteg dicari semua orang, air kobokan dihindari—sama basah, yang satu pelepas haus, yang satu pelepas kotor.",
    subject: 9,
    wit: 8,
    sharp: 7,
    clarity: 8,
    originality: 9,
  },
  {
    text: "Tidak: sama-sama jernih, tapi air mineral bikin segar, air mata bikin mata bengkak—jernihnya sama, efeknya beda.",
    subject: 9,
    wit: 7,
    sharp: 8,
    clarity: 9,
    originality: 7,
  },
  {
    text: "Tidak: air sumur ditimba buat mandi, air laut ditatap buat healing—sama H2O, beda yang disembuhkan.",
    subject: 9,
    wit: 7,
    sharp: 7,
    clarity: 9,
    originality: 8,
  },
];

function score(c: Candidate): number {
  return (
    c.subject * 10000 + c.wit * 1000 + c.sharp * 100 + c.clarity * 10 + c.originality
  );
}

function pickWinner(list: Candidate[]): Candidate {
  let best = list[0];
  for (const c of list.slice(1)) {
    const s = score(c);
    const b = score(best);
    if (s > b || (s === b && [...c.text].length < [...best.text].length)) {
      best = c;
    }
  }
  return best;
}

const winner = pickWinner(candidates);
const line = winner.text.trim();
const chars = [...line].length;
if (chars < 1 || chars > 140) {
  throw new Error(`winner length ${chars} outside 1-140`);
}
if (!line.startsWith("Tidak:") && !line.startsWith("Sama")) {
  throw new Error("winner must open with an explicit stance");
}
if (!line.includes("H2O") && !line.includes("air")) {
  throw new Error("winner must stay on the water subject");
}
for (const c of candidates) {
  const n = [...c.text].length;
  if (n < 1 || n > 140) {
    throw new Error(`candidate length ${n} outside 1-140: ${c.text}`);
  }
  if (c.text.trim() !== c.text) {
    throw new Error(`candidate has stray whitespace: ${c.text}`);
  }
}

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${chars}/140 chars from ${candidates.length} candidates: ${line}`);
