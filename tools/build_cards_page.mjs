#!/usr/bin/env node
// Builds cards.html — the iPhone-friendly card browser — from the card data in index.html.
// Source template: tools/cards_page_template.html
// Run after any card change:  node tools/build_cards_page.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const template = fs.readFileSync(path.join(__dirname, 'cards_page_template.html'), 'utf8');

// Same literal extractor as tools/extract_for_sim.mjs (brace matching that skips strings).
function extractLiteral(name) {
  const marker = 'const ' + name + ' = ';
  const start = html.indexOf(marker);
  if (start < 0) throw new Error('missing ' + name);
  let i = start + marker.length;
  while (html[i] && /\s/.test(html[i])) i++;
  const open = html[i];
  const close = open === '{' ? '}' : open === '[' ? ']' : null;
  if (!close) throw new Error('bad open for ' + name);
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
    else if (ch === close) { depth--; if (depth === 0) return html.slice(i, j + 1); }
  }
  throw new Error('unclosed ' + name);
}

function extractIdSet(name) {
  const m = html.match(new RegExp('const ' + name + ' = new Set\\((\\[[\\s\\S]*?\\])\\);'));
  if (!m) throw new Error('missing ' + name);
  return new Set(new Function('return ' + m[1])());
}

const CARD_DB = new Function('return (' + extractLiteral('CARD_DB') + ')')();
const ASSETS = new Function('return (' + extractLiteral('ASSETS') + ')')();
const KEYWORD_RULES = new Function('return (' + extractLiteral('KEYWORD_RULES') + ')')();
const BOSS_IDS = extractIdSet('BOSS_CARD_IDS');
const UNIQUE_IDS = extractIdSet('UNIQUE_CARD_IDS');
const badge = (html.match(/v1\.5-[A-Z0-9]+/) || ['unknown'])[0];

// Same rarity rules as getCardRarity() in index.html.
function rarityOf(d) {
  if (!d) return 'common';
  if (BOSS_IDS.has(d.id)) return 'boss';
  if (d.maxCopies === 1 || UNIQUE_IDS.has(d.id)) return 'unique';
  if (d.cardType === 'Monster' && (d.level || 4) >= 6 && !d.isToken) return 'rare';
  if (d.subType === 'Fusion' || d.rankUp) return 'rare';
  if (d.cardType === 'Spell' && d.subType === 'Equip' && Array.isArray(d.tags) && d.tags.includes('Vehicle')) return 'rare';
  return 'common';
}

const FAC_ORDER = ['UNSC', 'Covenant', 'Flood', 'Sentinel', 'Neutral'];
const TYPE_ORDER = { Monster: 0, Spell: 1, Trap: 2 };
const facIndex = (f) => { const i = FAC_ORDER.indexOf(f); return i < 0 ? FAC_ORDER.length : i; };

const cards = Object.values(CARD_DB)
  .filter((d) => d && d.id)
  .map((d, i) => {
    const isMon = d.cardType === 'Monster';
    return {
      id: d.id,
      name: d.name || d.id,
      faction: d.faction || 'Neutral',
      cardType: d.cardType || 'Monster',
      subType: d.subType || '',
      level: isMon ? (d.level || 4) : 0,
      atk: isMon ? (d.atk || 0) : 0,
      def: isMon ? (d.def || 0) : 0,
      tags: Array.isArray(d.tags) ? d.tags : [],
      desc: d.desc || '',
      quote: d.quote || '',
      url: d.url || '',
      altUrls: Array.isArray(d.altUrls) ? d.altUrls.filter((u) => typeof u === 'string' && u) : [],
      crop: d.crop || '',
      isToken: !!(d.isToken || d.cardType === 'Token'),
      rarity: rarityOf(d),
      _i: i
    };
  })
  .sort((a, b) => {
    const fa = facIndex(a.faction) - facIndex(b.faction);
    if (fa) return fa;
    const ta = (TYPE_ORDER[a.cardType] ?? 9) - (TYPE_ORDER[b.cardType] ?? 9);
    if (ta) return ta;
    const tok = (a.isToken ? 1 : 0) - (b.isToken ? 1 : 0);
    if (tok) return tok;
    if (a.cardType === 'Monster' && b.cardType === 'Monster' && a.level !== b.level) return a.level - b.level;
    const nm = String(a.name).localeCompare(String(b.name));
    return nm || a._i - b._i;
  })
  .map(({ _i, ...c }) => c);

const KNOWN_TYPES = ['Monster', 'Spell', 'Trap'];
const seen = new Set();
for (const c of cards) {
  if (seen.has(c.id)) throw new Error('duplicate card id: ' + c.id);
  seen.add(c.id);
  if (!c.name || !c.url) throw new Error('card missing name/url: ' + c.id);
  // The page template has its own faction and type lists (colours, filter sheet). Fail the build instead of drifting silently.
  if (!FAC_ORDER.includes(c.faction)) throw new Error('unknown faction "' + c.faction + '" on ' + c.id + ' — add it to FAC_ORDER / FAC_COLOR in tools/cards_page_template.html');
  if (!KNOWN_TYPES.includes(c.cardType)) throw new Error('unknown card type "' + c.cardType + '" on ' + c.id + ' — update tools/cards_page_template.html');
}

const data = {
  emblems: ASSETS.emblems || {},
  keywords: KEYWORD_RULES.map((r) => ({ src: r.re.source, flags: r.re.flags, cls: r.cls || '' })),
  cards
};
const json = JSON.stringify(data)
  .replace(/</g, '\\u003c')
  .replace(/\u2028/g, '\\u2028')
  .replace(/\u2029/g, '\\u2029');

if (!template.includes('__DATA__') || !template.includes('__TOTAL__') || !template.includes('__BADGE__')) {
  throw new Error('template placeholders missing');
}
const out = template
  .replace('__DATA__', () => json)
  .split('__TOTAL__').join(String(cards.length))
  .split('__BADGE__').join(badge);

// Fail the build if the generated page script does not parse.
const scriptMatch = out.match(/<script>\n([\s\S]*?)<\/script>\s*<\/body>/);
if (!scriptMatch) throw new Error('page script not found in template');
new Function(scriptMatch[1]);
if (/@@(CSS2|BODY|JS1|JS2)@@/.test(out)) throw new Error('template still has a chunk marker');

fs.writeFileSync(path.join(root, 'cards.html'), out);
const byF = {};
const byT = {};
const rar = {};
for (const c of cards) {
  byF[c.faction] = (byF[c.faction] || 0) + 1;
  const key = c.isToken ? 'Token' : c.cardType;
  byT[key] = (byT[key] || 0) + 1;
  rar[c.rarity] = (rar[c.rarity] || 0) + 1;
}
console.log('Wrote cards.html', Buffer.byteLength(out, 'utf8'), 'bytes ·', cards.length, 'cards ·', badge);
console.log('  factions:', JSON.stringify(byF));
console.log('  types:', JSON.stringify(byT));
console.log('  rarity:', JSON.stringify(rar));
