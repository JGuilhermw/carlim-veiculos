import fs from 'node:fs';
import { ZAP, carros } from './src/carros.mjs';
const b64 = f => fs.readFileSync(f).toString('base64');
const webp = n => `data:image/webp;base64,${b64(`src/img/${n}.webp`)}`;
const font = (fam, p, w) => `@font-face{font-family:"${fam}";font-weight:${w};font-display:swap;src:url(data:font/woff2;base64,${b64(`node_modules/@fontsource/${p}-latin-${w}-normal.woff2`)}) format("woff2")}`;
const fonte = (fam, f, w, x = '') => `@font-face{font-family:"${fam}";font-weight:${w};${x}font-display:swap;src:url(data:font/woff2;base64,${b64(`node_modules/${f}.woff2`)}) format("woff2")}`;
const FONTES = [500, 700].map(w => font('Barlow', 'barlow/files/barlow', w)).join('') + fonte('Anybody', '@fontsource-variable/anybody/files/anybody-latin-standard-normal', '100 900', 'font-stretch:50% 150%;') + fonte('Knewave', '@fontsource/knewave/files/knewave-latin-400-normal', 400);
const zap = t => `https://wa.me/${ZAP}?text=${encodeURIComponent(t)}`;
const ic = n => fs.readFileSync(`node_modules/lucide-static/icons/${n}.svg`, 'utf8').replace(/<!--.*?-->/s, '').replace(/class="[^"]*"/, 'class="ic" aria-hidden="true"').replace(/\s+/g, ' ').trim();
// cada foto entra uma vez e é reaproveitada
const usadas = new Map();
const foto = ([n, w, h, d, corte], nome, tinta) => { usadas.set(n, [w, h]); return `<svg class="foto" viewBox="${corte ?? `0 0 ${w} ${h}`}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${nome} ${d}"><use href="#i-${n}"/>${tinta ? `<text class="tinta" x="${tinta[1]}" y="${tinta[2]}" font-size="${tinta[3]}" transform="rotate(${tinta[4]} ${tinta[1]} ${tinta[2]})">${tinta[0]}</text>` : ''}</svg>`; };
const attr = c => `data-marca="${c.marca}" data-ano="${c.ano}" data-sit="${c.vendido ? 'vendido' : 'venda'}" data-busca="${`${c.marca} ${c.modelo} ${c.anos} ${c.info}`.toLowerCase()}"`;
const VENDA = carros.filter(c => !c.vendido).map(c => { const nome = `${c.marca} ${c.modelo}`; return `<article class="carro item" ${attr(c)}><div class="fotos"><div class="pilha">${c.fotos.map((f, i) => foto(f, nome, i ? null : c.tinta).replace('class="foto"', `class="foto${i ? '' : ' on'}"`)).join('')}</div><button type="button" class="passa" aria-label="Próxima foto do ${nome}"><span class="conta">1/${c.fotos.length}</span> Próxima foto</button></div>
<div class="dados"><h3><small>${c.marca}</small>${c.modelo}</h3><p>${[c.anos, ...c.info.split(', ')].map(x => x[0].toUpperCase() + x.slice(1)).join('<br>')}</p><strong class="preco">${c.preco ?? 'Consulte o valor'}</strong><a class="bt" href="${zap(`Olá! Tenho interesse no ${nome} ${c.anos} que vi no site. Qual o valor?`)}" target="_blank" rel="noopener">Tenho interesse</a></div></article>`; }).join('');
const VENDIDOS = carros.filter(c => c.vendido).map(c => { const nome = `${c.marca} ${c.modelo}`; return `<li class="item" ${attr(c)}>${foto(c.fotos[0], nome, c.tinta)}<strong>${nome}</strong><span>${c.anos}, vendido</span><a href="${zap(`Olá! Procuro um carro parecido com o ${nome} ${c.anos} que vi no site.`)}" target="_blank" rel="noopener">Quero um parecido</a></li>`; }).join('');
const marcas = [...new Set(carros.map(c => c.marca))].sort();
const OPM = marcas.map(m => `<option>${m}</option>`).join('');
const MARCAS = marcas.map(m => `<button type="button" data-m="${m}">${m}</button>`).join('');
const FAZ = [['Financia', 'Em até 60 meses. A simulação é sem compromisso.', 'Olá! Quero simular um financiamento.'], ['Vende', 'Deixe o seu com a loja, que ela faz a corretagem.', 'Olá! Quero vender o meu carro com a loja.'], ['Consulta', 'Débitos, sinistro, leilão, roubo e furto, gravame e chassi.', 'Olá! Quero saber mais sobre a consulta veicular.'], ['Consórcio', 'Pelo Porto Bank, sem juros e sem entrada.', 'Olá! Quero simular um consórcio.'], ['Crédito', 'Com o seu carro de garantia, e você continua rodando.', 'Olá! Quero saber do crédito com o meu carro em garantia.']].map(([t, d, m]) => `<a href="${zap(m)}" target="_blank" rel="noopener"><span class="g">${t}</span><p>${d}</p></a>`).join('');
const v = { FONTES, VENDA, VENDIDOS, OPM, MARCAS, FAZ, ZAPNUM: ZAP, LOGO: `data:image/png;base64,${b64('src/img/logo.png')}`, FUNDO: webp('fundo'), R_MOBI: webp('r-mobi'), R_HB20: webp('r-hb20'), R_ONIX: webp('r-onix'), R_COROLLA: webp('r-corolla'), R_CROSS: webp('r-cross'),
  LOJA: foto(['mobi-traseira', 1080, 810, ''], 'Porta da Carlim Veículos com um Fiat Mobi preto'),
  ZG: zap('Olá! Vim pelo site da Carlim Veículos.'), ZFIN: zap('Olá! Quero simular um financiamento.'), ZCONS: zap('Olá! Quero saber mais sobre a consulta veicular.'), ZHB: zap('Olá! Tenho interesse no HB20 Vision 2021/2022 que vi no site. Qual o valor?'), ZMOBI: zap('Olá! Tenho interesse no Fiat Mobi 2024 que vi no site. Qual o valor?'),
  MAPA: 'https://www.google.com/maps/search/?api=1&query=Rua%20Aar%C3%A3o%20Reis%202089%2C%20Caxias%20MA%2C%2065604-060' };
v.FOTOS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${[...usadas].map(([n, [w, h]]) => `<image id="i-${n}" href="${webp(n)}" width="${w}" height="${h}"/>`).join('')}</defs></svg>`;
fs.writeFileSync('index.html', fs.readFileSync('src/index.html', 'utf8').replace(/\{\{ic:([\w-]+)\}\}/g, (_, n) => ic(n)).replace(/\{\{(\w+)\}\}/g, (_, k) => { if (!(k in v)) throw Error(k); return v[k]; }));
console.log((fs.statSync('index.html').size / 1e6).toFixed(2) + ' MB');
