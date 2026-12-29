'use strict';
/* Testes locais do Blá Blá Blá Tradutor v3 — Node, sem rede.
   Extraem o núcleo puro e conferem a interface estática do HTML. */
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const htmlPath = path.join(__dirname, '..', 'blabla-tradutor-v3.html');
const html = fs.readFileSync(htmlPath, 'utf8');

/* --- Núcleo puro --- */
const coreMatch = html.match(/<script id="core">([\s\S]*?)<\/script>/);
assert(coreMatch, 'script core presente');
const sandbox = {module: {exports: {}}, TextEncoder};
vm.runInNewContext(coreMatch[1], sandbox);
const {FRASES, CATEGORIAS, pontuarVoz, ordenarVozes, chunks, segmentarFala} = sandbox.module.exports;

/* Frases prontas: completas nos 3 idiomas, sem duplicar, categorias úteis */
assert(FRASES.length >= 20, 'pelo menos 20 frases prontas');
for (const f of FRASES) {
  assert(f.pt && f.en && f.es && f.cat, 'frase completa: ' + JSON.stringify(f));
  assert(f.en !== f.pt && f.es !== f.pt, 'tradução difere do original: ' + f.pt);
}
assert.strictEqual(new Set(FRASES.map(f => f.pt)).size, FRASES.length, 'sem frase duplicada');
for (const cat of ['Chegada', 'Documentos e conta', 'Fatura e pagamento', 'Falta de energia', 'Encerramento'])
  assert(CATEGORIAS.includes(cat), 'categoria do atendimento: ' + cat);
/* Nenhuma frase promete prazo/regra interna inventada */
const textoFrases = FRASES.map(f => f.pt).join(' ');
assert(!/dias úteis|24 horas|48 horas|grátis|sem custo/i.test(textoFrases), 'sem promessa de prazo/custo inventada');

/* Divisão p/ API respeita o limite de bytes, inclusive com acentos */
const longo = ('Atenção: o vencimento da fatura é importante para não ficar sem energia. ').repeat(30);
const partes = chunks(longo);
assert(partes.length > 1, 'texto longo é dividido');
for (const p of partes)
  assert(new TextEncoder().encode(p).length <= 480, 'bloco dentro de 480 bytes');
assert.strictEqual(chunks('').length, 0, 'vazio não gera bloco');
assert.strictEqual(chunks('Olá').join('|'), 'Olá');

/* Voz: natural do idioma certo vence; idioma errado fica fora */
const vozes = [
  {name: 'Voz Compacta', lang: 'en-US', localService: true},
  {name: 'Google US English', lang: 'en-US'},
  {name: 'Microsoft Aria Online (Natural)', lang: 'en-US'},
  {name: 'Voz Espanhola Natural', lang: 'es-ES'},
  {name: 'eSpeak English', lang: 'en-GB'}
];
const ordenadas = ordenarVozes(vozes, 'en-US');
assert.strictEqual(ordenadas[0].name, 'Microsoft Aria Online (Natural)', 'voz natural primeiro');
assert(!ordenadas.some(v => v.lang === 'es-ES'), 'idioma errado excluído');
assert(pontuarVoz({name: 'X', lang: 'pt-BR'}, 'en-US') < 0, 'pt não serve p/ en');
assert(pontuarVoz({name: 'Google español', lang: 'es-ES'}, 'es-ES') >
       pontuarVoz({name: 'Genérica', lang: 'es-MX'}, 'es-ES'), 'idioma exato pontua mais');

/* Segmentação de fala */
const seg = segmentarFala('Bom dia. Como posso ajudar? Um momento, por favor!');
assert.strictEqual(seg.length, 3, 'três frases segmentadas');
assert(segmentarFala('palavra '.repeat(80)).every(s => s.length <= 230), 'trechos curtos');

/* --- Interface estática --- */
assert(html.includes('versão 3.0'), 'versão 3.0');
assert(html.includes('Bruno Eugênio Teixeira dos Santos Chavante'), 'autoria preservada');
assert(!/<script[^>]+src=|<link[^>]+href="http|<img[^>]+src="http/i.test(html), 'sem CDN/recurso externo');
const fetches = [...html.matchAll(/fetch\(([^)]*)\)/g)].map(m => m[0]);
assert(fetches.length >= 1 && html.includes('api.mymemory.translated.net'), 'API MyMemory preservada');
/* Frase pronta não chama rede: usarFrase não contém fetch/traduzirTexto */
const usarFrase = html.match(/function usarFrase[\s\S]*?\n}/)[0];
assert(!/fetch|traduzirTexto/.test(usarFrase), 'frase pronta é offline');
for (const id of ['openFace', 'faceOverlay', 'clientMic', 'attMic', 'openBig', 'bigOverlay',
                  'phraseList', 'catChips', 'histList', 'clearHist', 'voiceSelect', 'slow', 'copy'])
  assert(html.includes('id="' + id + '"'), 'elemento presente: ' + id);
assert(html.includes('rotate(180deg)'), 'metade do cliente invertida');
assert(html.includes('localStorage'), 'histórico local');
assert(html.includes('aria-live="polite"'), 'acessibilidade: resultado anunciado');
assert(html.includes('MyMemory') && /Privacidade/.test(html), 'privacidade declarada');
assert(!/qualidade garantida|tradução perfeita|100% precisa/i.test(html), 'sem promessa de qualidade');

/* Sintaxe de todos os scripts embutidos */
for (const m of html.matchAll(/<script(?: id="core")?>([\s\S]*?)<\/script>/g))
  new vm.Script(m[1]); /* lança se houver erro de sintaxe */

console.log('OK: frases offline, voz, divisão p/ API, segmentação e interface conferidos.');
