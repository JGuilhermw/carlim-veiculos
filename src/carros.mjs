// Edite aqui quando chegar ou sair carro. Depois rode: npm run build
// vendido: true tira o carro da venda. preco é opcional, ex.: preco: 'R$ 69.900'
// A primeira foto é a capa. Fotos em src/img, formato .webp: [arquivo, largura, altura, descrição]
export const ZAP = '5599981399525';
export const carros = [
  { marca: 'Hyundai', modelo: 'HB20 Vision', ano: 2022, anos: '2021/2022', info: '45.000 km, bancos em couro',
    fotos: [['hb20-lateral', 538, 536, 'de frente e de lado'], ['hb20-frente', 1080, 1332, 'de frente'], ['hb20-traseira', 1080, 666, 'de trás'], ['hb20-interior', 536, 536, 'por dentro']] },
  { marca: 'Fiat', modelo: 'Mobi', ano: 2024, anos: '2024', info: 'Baixa quilometragem',
    fotos: [['mobi-frente', 1080, 810, 'de frente'], ['mobi-traseira', 1080, 810, 'de trás']] },
  { marca: 'Toyota', modelo: 'Corolla Cross XRX', ano: 2027, anos: '2026/2027', info: '2.0 flex, teto solar', vendido: true, fotos: [['cross', 888, 666, 'de frente']] },
  { marca: 'Chevrolet', modelo: 'Onix LTZ 1.4', ano: 2019, anos: '2018/2019', info: 'Automático', vendido: true, fotos: [['onixltz', 888, 666, 'de frente']] },
  { marca: 'Toyota', modelo: 'Corolla XEi 2.0', ano: 2021, anos: '2021/2021', info: 'Rodas de liga leve', vendido: true, fotos: [['corolla', 888, 666, 'de frente']] },
  { marca: 'Fiat', modelo: 'Argo 1.0', ano: 2022, anos: '2021/2022', info: 'Vermelho', vendido: true, fotos: [['argo', 888, 666, 'de lado']] },
  { marca: 'Toyota', modelo: 'Hilux SRV', ano: 2013, anos: '2013/2013', info: 'Caminhonete', vendido: true, fotos: [['hilux', 888, 666, 'de frente']] },
  { marca: 'Chevrolet', modelo: 'Onix LT 1.0', ano: 2019, anos: '2018/2019', info: 'Completo', vendido: true, fotos: [['onixlt', 888, 666, 'de lado']] },
  { marca: 'Volkswagen', modelo: 'Gol Trend G4', ano: 2013, anos: '2013/2013', info: '1.0 completo', vendido: true, fotos: [['gol', 888, 666, 'de lado']] },
  { marca: 'Chevrolet', modelo: 'Classic LS', ano: 2012, anos: '2011/2012', info: '1.0 completo', vendido: true, fotos: [['classic', 888, 666, 'de lado']] },
  { marca: 'Honda', modelo: 'Pop 110', ano: 2025, anos: '2025', info: '0 km', vendido: true, fotos: [['pop', 888, 666, 'de lado']] },
];
