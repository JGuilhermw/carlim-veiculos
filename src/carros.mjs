// Edite aqui quando chegar ou sair carro. Depois rode: npm run build
// tinta = o ano pintado no vidro; x, y, tam, giro = posição sobre a foto
export const ZAP = '5599981399525';
export const disponiveis = [
  { nome: 'Hyundai HB20 Vision', titulo: 'HB20 Vision', ano: '2021/2022', km: '45.000 km',
    itens: ['Bancos em couro', 'Ótimo estado de conservação'],
    fotos: [
      { src: 'hb20-traseira', w: 1080, h: 666, alt: 'HB20 cinza visto de trás, no pátio da loja' },
      { src: 'hb20-lateral', w: 538, h: 536, alt: 'HB20 cinza de frente e de lado' },
      { src: 'hb20-frente', w: 1080, h: 810, dy: -285, ih: 1332, alt: 'HB20 cinza de frente, no pátio da loja', tinta: { t: '21/22', x: 535, y: 227, tam: 160 } },
      { src: 'hb20-interior', w: 536, h: 536, alt: 'Interior do HB20: volante, câmbio manual e bancos em couro' } ] },
  { nome: 'Fiat Mobi', titulo: 'Mobi', ano: '2024', km: 'Baixa quilometragem',
    itens: ['Econômico no dia a dia', 'Compacto, fácil de estacionar'],
    fotos: [
      { src: 'mobi-frente', w: 1080, h: 810, alt: 'Fiat Mobi preto de frente, no pátio da loja', tinta: { t: '2024', x: 575, y: 205, tam: 118, giro: 2 } },
      { src: 'mobi-traseira', w: 1080, h: 810, alt: 'Fiat Mobi preto visto de trás' } ] },
];
export const vendidos = [
  { nome: 'Toyota Corolla Cross XRX', ano: '2026/2027', src: 'cross', tinta: { t: '26/27', x: 455, y: 145, tam: 118 } },
  { nome: 'Chevrolet Onix LTZ', ano: '2018/2019', src: 'onixltz', tinta: { t: '18/19', x: 445, y: 155, tam: 122 } },
  { nome: 'Toyota Corolla XEi', ano: '2021/2021', src: 'corolla', tinta: { t: '21/21', x: 465, y: 145, tam: 112 } },
  { nome: 'Fiat Argo 1.0', ano: '2021/2022', src: 'argo', tinta: { t: '21/22', x: 425, y: 205, tam: 80, giro: 3 } },
  { nome: 'Toyota Hilux SRV', ano: '2013/2013', src: 'hilux' },
  { nome: 'Honda Pop 110', ano: '2025', src: 'pop' },
  { nome: 'Chevrolet Onix LT 1.0', ano: '2018/2019', src: 'onixlt', tinta: { t: '18/19', x: 425, y: 172, tam: 90, giro: 3 } },
  { nome: 'Volkswagen Gol Trend G4', ano: '2013/2013', src: 'gol', tinta: { t: '13/13', x: 425, y: 125, tam: 92, giro: 2 } },
  { nome: 'Chevrolet Classic LS', ano: '2011/2012', src: 'classic', tinta: { t: '11/12', x: 415, y: 142, tam: 92, giro: 2 } },
];
