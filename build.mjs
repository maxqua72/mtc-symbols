// Scrive svg/ e preview.html a partire da symbols.json, l'unica fonte dei disegni. Comando: node build.mjs
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const at = (p) => new URL(p, import.meta.url)
const { stroke, symbols } = JSON.parse(readFileSync(at('symbols.json'), 'utf8'))

const svg = (s, size = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s.width} 16"${size} fill="none" stroke="currentColor" ` +
  `stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round"><path d="${s.d}"/></svg>`

mkdirSync(at('svg/'), { recursive: true })
for (const s of symbols) writeFileSync(at(`svg/${s.id}.svg`), svg(s) + '\n')

const card = (s) => `<div><b>${svg(s, ` width="${s.width * 2.5}" height="40"`)}</b><i>${svg(s, ` width="${s.width * 0.875}" height="14"`)}</i>` +
  `<span>${s.name.en}</span><small>$${s.nag}</small></div>`
writeFileSync(at('preview.html'), `<!doctype html><meta charset="utf-8"><title>MindTheCheck chess symbols</title><style>
body{margin:0;padding:24px;font:13px system-ui;color:#111;background:#fff;display:grid;grid-template-columns:repeat(5,150px);gap:14px;width:806px}
div{display:flex;flex-direction:column;align-items:center;gap:8px;padding:14px 6px 10px;border:1px solid #ddd;text-align:center}
i{height:14px}small{color:#666}</style>${symbols.map(card).join('\n')}\n`)
console.log(symbols.length + ' symbols')
