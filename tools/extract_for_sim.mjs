#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
function extractConst(name) {
  const re = new RegExp('const ' + name + ' = ');
  const start = html.search(re);
  if (start < 0) throw new Error('missing ' + name);
  let i = start + ('const ' + name + ' = ').length;
  while (html[i] && /\s/.test(html[i])) i++;
  const open = html[i];
  const close = open === '{' ? '}' : open === '[' ? ']' : null;
  if (!close) throw new Error('bad open ' + name);
  let depth = 0, inStr = null, esc = false;
  for (let j = i; j < html.length; j++) {
    const ch = html[j];
    if (inStr) {
      if (esc) { esc = false; continue; }
      if (ch === '\\') { esc = true; continue; }
      if (ch === inStr) inStr = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') { inStr = ch; continue; }
    if (ch === open) depth++;
    else if (ch === close) {
      depth--;
      if (depth === 0) return html.slice(i, j + 1);
    }
  }
  throw new Error('unclosed ' + name);
}
const CARD_DB = extractConst('CARD_DB');
const FACTION_CORES = extractConst('FACTION_CORES');
const FACTION_PACKS = extractConst('FACTION_PACKS');
const AI_DIFFICULTIES = extractConst('AI_DIFFICULTIES');
const DECK_SIZE_PRESETS = extractConst('DECK_SIZE_PRESETS');
const RVB_PACK = extractConst('RVB_PACK');
const badge = (html.match(/v1\.5-[A-Z0-9]+/) || ['unknown'])[0];
const out = `/* Auto-extracted from index.html — do not hand-edit. Regen: node tools/extract_for_sim.mjs */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.HALO_SIM_DATA = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  const CARD_DB = ${CARD_DB};
  const FACTION_CORES = ${FACTION_CORES};
  const FACTION_PACKS = ${FACTION_PACKS};
  const AI_DIFFICULTIES = ${AI_DIFFICULTIES};
  const DECK_SIZE_PRESETS = ${DECK_SIZE_PRESETS};
  const RVB_PACK = ${RVB_PACK};
  function getFactionPackList(faction) {
    const base = (FACTION_PACKS[faction] || []).slice();
    if (faction !== "Sentinel" && !base.some(p => p.id === "neu_rvb")) base.push(RVB_PACK);
    return base;
  }
  return { CARD_DB, FACTION_CORES, FACTION_PACKS, AI_DIFFICULTIES, DECK_SIZE_PRESETS, RVB_PACK, getFactionPackList, extractedFrom: 'index.html', badgeHint: '${badge}' };
});
`;
fs.writeFileSync(path.join(__dirname, 'halo_card_snapshot.js'), out);
console.log('Wrote tools/halo_card_snapshot.js', out.length, 'bytes', badge);
