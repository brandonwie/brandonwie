import { readFileSync, writeFileSync } from 'node:fs';

const [merged, issues, readme] = process.argv.slice(2);
if (process.argv.length !== 5 || ![merged, issues].every((count) => /^\d+$/.test(count))) {
  throw new Error('usage: node tools/art/fill-alt.mjs <merged> <issues> <readme>, each count a whole number');
}

// The digits of the card are outlines, so the alt text is the only place where a screen reader gets the two counts.
const ALT = /(<img alt="Two counts on a strip of film: )[^"]*(" src="\.\/profile\/stats\.svg">)/g;
const count = (n, one, many) => n + ' ' + (n === '1' ? one : many);
const alt = count(merged, 'merged pull request', 'merged pull requests') + ', and '
  + count(issues, 'issue', 'issues') + ' opened in other owners’ public repositories';

const text = readFileSync(readme, 'utf8');
const found = text.match(ALT) ?? [];
if (found.length !== 1) throw new Error(readme + ': expected one image of the card, found ' + found.length);
const next = text.replace(ALT, (_, head, tail) => head + alt + tail);
if (next !== text) writeFileSync(readme, next);
