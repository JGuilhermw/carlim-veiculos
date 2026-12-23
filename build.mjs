import fs from 'node:fs';
import { ZAP, disponiveis, vendidos } from './src/carros.mjs';
const b64 = f => fs.readFileSync(f).toString('base64');
const img = n => n === 'logo' ? `data:image/png;base64,${b64('src/img/logo.png')}` : `data:image/webp;base64,${b64(`src/img/${n}.webp`)}`;
const font = (fam, file, w, x = '') => `@font-face{font-family:"${fam}";font-weight:${w};${x}font-display:swap;src:url(data:font/woff2;base64,${b64(`node_modules/${file}`)}) format("woff2")}`;
const fontes = [font('Anybody', '@fontsource-variable/anybody/files/anybody-latin-standard-normal.woff2', '100 900', 'font-stretch:50% 150%;'),
  font('Barlow', '@fontsource/barlow/files/barlow-latin-500-normal.woff2', 500), font('Barlow', '@fontsource/barlow/files/barlow-latin-700-normal.woff2', 700),
  font('Knewave', '@fontsource/knewave/files/knewave-latin-400-normal.woff2', 400)].join('');
const zap = t => `https://wa.me/${ZAP}?text=${encodeURIComponent(t)}`;
const usadas = new Map(); // cada foto é gravada uma vez e reaproveitada
const foto = (f, w = 888, h = 666) => `<svg class="foto" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${f.alt}">${(usadas.set(f.src, [w, f.ih ?? h]), `<use href="#i-${f.src}" y="${f.dy ?? 0}"/>`)}${f.tinta ? `<text class="tinta" x="${f.tinta.x}" y="${f.tinta.y}" font-size="${f.tinta.tam}" transform="rotate(${f.tinta.giro ?? 0} ${f.tinta.x} ${f.tinta.y})">${f.tinta.t}</text>` : ''}</svg>`;
const carros = disponiveis.map(c => `<article class="carro"><div class="fotos"><div class="pilha">${c.fotos.map((f, i) => foto(f, f.w, f.h).replace('class="foto"', `class="foto${i ? '' : ' on'}"`)).join('')}</div><button type="button" class="passa" aria-label="Próxima foto do ${c.nome}"><span class="conta">1/${c.fotos.length}</span> Próxima foto</button></div>
<div class="dados"><h3>${c.titulo}</h3><p>${c.ano}<br>${c.km}<br>${c.itens.join('<br>')}</p><a class="btn" href="${zap(`Olá! Vi o ${c.nome} ${c.ano} no site. Ainda está disponível? Qual o valor?`)}" target="_blank" rel="noopener">Perguntar o valor</a></div></article>`).join('');
const idos = vendidos.map(v => `<li>${foto({ ...v, alt: `${v.nome} ${v.ano}, vendido`, tinta: v.tinta && { ...v.tinta, t: 'vendido', tam: v.tinta.tam * .8 } })}<strong>${v.nome}</strong><span>${v.ano}, vendido</span></li>`).join('');
const rec = n => `data:image/webp;base64,${b64(`src/img/r-${n}.webp`)}`;
const v = { FONTES: fontes, LOGO: img('logo'), CARROS: carros, VENDIDOS: idos, ZAPNUM: ZAP, ZAPGERAL: zap('Olá! Vim pelo site da Carlim Veículos.'),
  R_ONIX: rec('onix'), R_COROLLA: rec('corolla'), R_CROSS: rec('cross'), R_HB20: rec('hb20'),
  ZAPFIN: zap('Olá! Quero simular um financiamento.'), ZAPCONS: zap('Olá! Quero saber mais sobre a consulta veicular.'), ZAPCONSORCIO: zap('Olá! Quero simular um consórcio.'),
  ZAPGAR: zap('Olá! Quero saber do crédito com o meu carro em garantia.'), ZAPVENDE: zap('Olá! Quero vender o meu carro com a loja.') };
v.FOTOS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${[...usadas].map(([n, [w, h]]) => `<image id="i-${n}" href="${img(n)}" width="${w}" height="${h}"/>`).join('')}</defs></svg>`;

fs.writeFileSync('index.html', fs.readFileSync('src/index.html', 'utf8').replace(/\{\{(\w+)\}\}/g, (_, k) => { if (!(k in v)) throw Error(k); return v[k]; }));
console.log((fs.statSync('index.html').size / 1e6).toFixed(2) + ' MB');
