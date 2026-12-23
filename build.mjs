import fs from 'node:fs';
import { ZAP, carros } from './src/carros.mjs';
const b64 = f => fs.readFileSync(f).toString('base64');
const webp = n => `data:image/webp;base64,${b64(`src/img/${n}.webp`)}`;
const font = (fam, p, w) => `@font-face{font-family:"${fam}";font-weight:${w};font-display:swap;src:url(data:font/woff2;base64,${b64(`node_modules/@fontsource/${p}-latin-${w}-normal.woff2`)}) format("woff2")}`;
const FONTES = [500, 700].map(w => font('Barlow', 'barlow/files/barlow', w)).join('') + [700, 800].map(w => font('Barlow Semi Condensed', 'barlow-semi-condensed/files/barlow-semi-condensed', w)).join('');
const zap = t => `https://wa.me/${ZAP}?text=${encodeURIComponent(t)}`;
const ic = n => fs.readFileSync(`node_modules/lucide-static/icons/${n}.svg`, 'utf8').replace(/<!--.*?-->/s, '').replace(/class="[^"]*"/, 'class="ic" aria-hidden="true"').replace(/\s+/g, ' ').trim();
// cada foto entra uma vez e é reaproveitada
const usadas = new Map();
const foto = ([n, w, h, d], nome, x = '') => { usadas.set(n, [w, h]); return `<svg class="foto" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${nome} ${d}"${x}><use href="#i-${n}"/></svg>`; };
const CARDS = carros.map((c, i) => { const nome = `${c.marca} ${c.modelo}`; return `<li class="card${c.vendido ? ' ven' : ''}" data-marca="${c.marca}" data-ano="${c.ano}" data-sit="${c.vendido ? 'vendido' : 'venda'}" data-busca="${`${nome} ${c.anos} ${c.info}`.toLowerCase()}"><div class="cf">${foto(c.fotos[0], nome)}<span class="tag">${c.vendido ? 'Vendido' : 'À venda'}</span></div><h3>${nome}</h3><p>${c.anos}. ${c.info}</p><strong class="preco">${c.vendido ? 'Já saiu do pátio' : c.preco ?? 'Consulte o valor'}</strong><div class="bts">${c.vendido ? '' : `<button type="button" class="bt linha" data-fotos="${i}">Ver fotos</button>`}<a class="bt${c.vendido ? ' linha' : ''}" href="${zap(c.vendido ? `Olá! Procuro um carro parecido com o ${nome} ${c.anos} que vi no site.` : `Olá! Tenho interesse no ${nome} ${c.anos} que vi no site. Qual o valor?`)}" target="_blank" rel="noopener">${c.vendido ? 'Quero um parecido' : 'Tenho interesse'}</a></div>${c.vendido ? '' : `<template>${c.fotos.map(f => foto(f, nome)).join('')}</template>`}</li>`; }).join('');
const marcas = [...new Set(carros.map(c => c.marca))].sort();
const OPM = marcas.map(m => `<option>${m}</option>`).join('');
const MARCAS = marcas.map(m => `<li><button type="button" data-m="${m}">${m}</button></li>`).join('');
const serv = [['banknote', 'Financiamento', 'Em até 60 meses, com simulação sem compromisso.', zap('Olá! Quero simular um financiamento.')], ['repeat', 'Troca', 'Seu usado entra como parte do pagamento.', '#troca'], ['file-search', 'Consulta veicular', 'Débitos, sinistro, leilão, roubo e gravame.', zap('Olá! Quero saber mais sobre a consulta veicular.')], ['calendar-clock', 'Consórcio Porto Bank', 'Compre sem juros e sem entrada.', zap('Olá! Quero simular um consórcio.')], ['hand-coins', 'Crédito com garantia', 'Use seu carro e continue rodando.', zap('Olá! Quero saber do crédito com o meu carro em garantia.')], ['handshake', 'Corretagem', 'A loja vende o seu carro para você.', zap('Olá! Quero vender o meu carro com a loja.')]];
const SERV = serv.map(([i, t, d, h]) => `<li><a href="${h}"${h[0] === '#' ? '' : ' target="_blank" rel="noopener"'}>${ic(i)}<span><b>${t}</b>${d}</span></a></li>`).join('');
const v = { FONTES, CARDS, OPM, MARCAS, SERV, ZAPNUM: ZAP, LOGO: `data:image/png;base64,${b64('src/img/logo.png')}`, FUNDO: webp('fundo'), R_MOBI: webp('r-mobi'), R_HB20: webp('r-hb20'), R_ONIX: webp('r-onix'), R_COROLLA: webp('r-corolla'), R_CROSS: webp('r-cross'),
  LOJA: foto(['mobi-traseira', 1080, 810, ''], 'Porta da Carlim Veículos com um Fiat Mobi preto'),
  ZG: zap('Olá! Vim pelo site da Carlim Veículos.'), ZFIN: zap('Olá! Quero simular um financiamento.'), ZCONS: zap('Olá! Quero saber mais sobre a consulta veicular.'), ZHB: zap('Olá! Tenho interesse no HB20 Vision 2021/2022 que vi no site. Qual o valor?'), ZMOBI: zap('Olá! Tenho interesse no Fiat Mobi 2024 que vi no site. Qual o valor?'),
  MAPA: 'https://www.google.com/maps/search/?api=1&query=Rua%20Aar%C3%A3o%20Reis%202089%2C%20Caxias%20MA%2C%2065604-060' };
v.FOTOS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${[...usadas].map(([n, [w, h]]) => `<image id="i-${n}" href="${webp(n)}" width="${w}" height="${h}"/>`).join('')}</defs></svg>`;
fs.writeFileSync('index.html', fs.readFileSync('src/index.html', 'utf8').replace(/\{\{ic:([\w-]+)\}\}/g, (_, n) => ic(n)).replace(/\{\{(\w+)\}\}/g, (_, k) => { if (!(k in v)) throw Error(k); return v[k]; }));
console.log((fs.statSync('index.html').size / 1e6).toFixed(2) + ' MB');
