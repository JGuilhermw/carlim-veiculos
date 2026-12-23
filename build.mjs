import fs from 'node:fs';
import { ZAP, disponiveis, vendidos } from './src/carros.mjs';
const b64 = f => fs.readFileSync(f).toString('base64');
const img = n => n === 'logo' ? `data:image/png;base64,${b64('src/img/logo.png')}` : `data:image/webp;base64,${b64(`src/img/${n}.webp`)}`;
const font = (fam, file, w, x = '') => `@font-face{font-family:"${fam}";font-weight:${w};${x}font-display:swap;src:url(data:font/woff2;base64,${b64(`node_modules/${file}`)}) format("woff2")}`;
const fontes = [font('Archivo', '@fontsource-variable/archivo/files/archivo-latin-standard-normal.woff2', '100 900', 'font-stretch:62% 125%;'),
  font('Knewave', '@fontsource/knewave/files/knewave-latin-400-normal.woff2', 400)].join('');
const zap = t => `https://wa.me/${ZAP}?text=${encodeURIComponent(t)}`;
const usadas = new Map(); // cada foto é gravada uma vez e reaproveitada
const foto = (f, w = 888, h = 666) => `<svg class="foto" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${f.alt}">${(usadas.set(f.src, [w, f.ih ?? h]), `<use href="#i-${f.src}" y="${f.dy ?? 0}"/>`)}${f.tinta ? `<text class="tinta" x="${f.tinta.x}" y="${f.tinta.y}" font-size="${f.tinta.tam}" transform="rotate(${f.tinta.giro ?? 0} ${f.tinta.x} ${f.tinta.y})">${f.tinta.t}</text>` : ''}</svg>`;
const carros = disponiveis.map((c, i) => { const f = c.fotos[0]; return `<li><button type="button" class="card" data-abre="c${i}"><span class="quadro">${foto(f, f.w, f.h)}</span><span class="info"><strong>${c.nome}</strong><span class="dados">${c.ano}, ${c.km.toLowerCase()}</span><span class="ver">Ver ${c.fotos.length} fotos</span></span></button></li>`; }).join('');
const tile = (n, alt, w, h) => foto({ src: n, alt }, w, h);
const dialogos = disponiveis.map((c, i) => `<dialog id="c${i}" aria-labelledby="t${i}"><button type="button" class="fecha" aria-label="Fechar"><svg width="22" height="22" viewBox="0 0 22 22" stroke="currentColor" stroke-width="3"><path d="m4 4 14 14M18 4 4 18"/></svg></button><div class="palco"></div><div class="minis">${c.fotos.map(f => `<template>${foto(f, f.w, f.h)}</template>`).join('')}</div><div class="ficha"><div><h2 id="t${i}">${c.nome}</h2><p>${c.ano}, ${c.km.toLowerCase()}. ${c.itens.join('. ')}.</p></div><a class="btn" href="${zap(`Olá! Vi o ${c.nome} ${c.ano} no site. Ainda está disponível? Qual o valor?`)}" target="_blank" rel="noopener">Perguntar o valor</a></div></dialog>`).join('');
const idos = vendidos.map(v => `<li>${foto({ ...v, alt: `${v.nome} ${v.ano}, vendido`, tinta: v.tinta && { ...v.tinta, t: 'vendido', tam: v.tinta.tam * .8 } })}<strong>${v.nome}</strong><span>${v.ano}, vendido</span></li>`).join('');
const v = { FONTES: fontes, LOGO: img('logo'), CARROS: carros, VENDIDOS: idos, DIALOGOS: dialogos, INTERIOR: tile('hb20-interior', 'Interior do HB20, com bancos em couro', 536, 536), TRASEIRA: tile('mobi-traseira', 'Fiat Mobi preto na porta da loja', 1080, 810), ARGO: tile('argo', 'Carro vermelho no pátio da Carlim Veículos', 888, 666), ZAPFIN: zap('Olá! Quero simular um financiamento.'), ZAPCONS: zap('Olá! Quero saber mais sobre a consulta veicular.'), ZAPCONSORCIO: zap('Olá! Quero simular um consórcio.'), ZAPGAR: zap('Olá! Quero saber do crédito com o meu carro em garantia.'), ZAPNUM: ZAP, ZAPGERAL: zap('Olá! Vim pelo site da Carlim Veículos.') };
v.FOTOS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${[...usadas].map(([n, [w, h]]) => `<image id="i-${n}" href="${img(n)}" width="${w}" height="${h}"/>`).join('')}</defs></svg>`;

fs.writeFileSync('index.html', fs.readFileSync('src/index.html', 'utf8').replace(/\{\{(\w+)\}\}/g, (_, k) => { if (!(k in v)) throw Error(k); return v[k]; }));
console.log((fs.statSync('index.html').size / 1e6).toFixed(2) + ' MB');
