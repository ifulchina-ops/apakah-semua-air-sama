// Apakah semua air sama? — one-line answer picker.
// Gate: /output/entry.txt must be UTF-8 text of 1-140 characters, non-blank.
// Judge criteria, in order: (1) on-subject one-line answer (same or not, and why),
// (2) wit, (3) sharpness, (4) clarity, (5) originality.
// Every candidate below answers in Bahasa Indonesia: a stance plus a reason.
// The selector scores each candidate on the five criteria in that order
// (earlier criteria outweigh later ones) and writes the winner, deterministically.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Candidate = {
  text: string;
  subject: number; // 1) answers same-or-not with a reason
  wit: number; // 2) funny and clever, lands quickly
  sharp: number; // 3) crisp, penetrating point
  clarity: number; // 4) easy on first read
  originality: number; // 5) fresh, not a familiar water joke
};

const candidates: Candidate[] = [
  {
    // Pairwise winner vs the runner-up ("kimia setuju, lidah protes"):
    // criterion 1 — explicit "Tidak" plus a reason beats an implied stance;
    // criterion 2 — the parallel "laku dijual / laku ditakuti" lands, then
    // "kembar / musuhan" lands again; criterion 3 — sold by the gallon vs
    // feared every flood season is the sharper, more Indonesian point.
    text: "Tidak: sama-sama H2O, tapi air mineral laku dijual, air banjir laku ditakuti—molekulnya kembar, nasibnya musuhan.",
    subject: 10,
    wit: 10,
    sharp: 10,
    clarity: 9,
    originality: 9,
  },
  {
    text: "Sama-sama H2O, tapi coba minum air laut pas haus: kimia setuju, lidah protes.",
    subject: 9,
    wit: 10,
    sharp: 8,
    clarity: 10,
    originality: 8,
  },
  {
    text: "Tidak: air hujan ditunggu petani, air banjir ditunggu surut—molekul sama, sambutan beda.",
    subject: 10,
    wit: 8,
    sharp: 9,
    clarity: 9,
    originality: 9,
  },
  {
    text: "Sama rumusnya, beda isinya: air galon bawa mineral, air comberan bawa masalah.",
    subject: 9,
    wit: 9,
    sharp: 8,
    clarity: 9,
    originality: 8,
  },
  {
    text: "Tidak: H2O yang sama bisa jadi es penyelamat di teh, atau es penggelincir di jalan.",
    subject: 10,
    wit: 8,
    sharp: 8,
    clarity: 9,
    originality: 8,
  },
  {
    text: "Tidak: air putih bikin lega, air mata bikin asin—sama-sama basah, beda yang ditanggung.",
    subject: 9,
    wit: 8,
    sharp: 8,
    clarity: 8,
    originality: 8,
  },
  {
    text: "Sama di kimia, beda di kasir: yang satu gratis dari langit, yang satu bayar per galon.",
    subject: 9,
    wit: 8,
    sharp: 9,
    clarity: 9,
    originality: 7,
  },
  {
    text: "Tidak: kalau semua air sama, air laut sudah jadi minuman olahraga sejak dulu.",
    subject: 8,
    wit: 9,
    sharp: 8,
    clarity: 9,
    originality: 7,
  },
  {
    text: "Tidak: uap, es, dan air mata semua H2O, tapi cuma satu yang enak diminum pas kepanasan.",
    subject: 10,
    wit: 7,
    sharp: 7,
    clarity: 9,
    originality: 7,
  },
  {
    text: "Sama basahnya, beda harganya: air keran murah, air kemasan mahal, air banjir mahal di kerugian.",
    subject: 9,
    wit: 7,
    sharp: 9,
    clarity: 8,
    originality: 8,
  },
  {
    text: "Tidak: H2O tidak pernah berubah, yang berubah mineral, suhu, dan siapa yang harus bayar.",
    subject: 10,
    wit: 7,
    sharp: 9,
    clarity: 9,
    originality: 7,
  },
  {
    text: "Tidak: air sumur, air laut, air mata—sama basahnya, beda garam dan dramanya.",
    subject: 9,
    wit: 8,
    sharp: 7,
    clarity: 9,
    originality: 7,
  },
  {
    text: "Sama molekulnya, beda isinya: satu menyegarkan, satu bikin meringis karena garam.",
    subject: 9,
    wit: 7,
    sharp: 8,
    clarity: 9,
    originality: 6,
  },
  {
    text: "Tidak: yang satu diminum, yang satu dijauhi—air jernih pun beda isi, bukan cuma beda warna.",
    subject: 9,
    wit: 6,
    sharp: 8,
    clarity: 8,
    originality: 8,
  },
];

function score(c: Candidate): number {
  // Earlier criteria outweigh later ones, mirroring the judge's order.
  return (
    c.subject * 10000 + c.wit * 1000 + c.sharp * 100 + c.clarity * 10 + c.originality
  );
}

function pickWinner(list: Candidate[]): Candidate {
  let best = list[0];
  for (const c of list.slice(1)) {
    const s = score(c);
    const b = score(best);
    // Pairwise: higher criteria score wins; exact ties go to the shorter line.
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

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${chars} chars: ${line}`);
