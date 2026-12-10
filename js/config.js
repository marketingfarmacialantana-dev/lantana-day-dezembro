/* =====================================================================
   LANTANA DAY · DEZEMBRO 2026 · CONFIGURAÇÃO
   Único arquivo que precisa ser editado para trocar preços, links, frete,
   horário e rastreamento. Os preços também estão escritos no index.html
   (para quem abre sem JavaScript): ao preencher "precoPor" aqui, a página
   troca sozinha o "R$ 00,00" pelo valor certo.
   ===================================================================== */
window.LANTANA_DAY = {
  campanha: 'lantana-day-2026-12',   // identificador usado nas métricas

  /* ---------- Quando vale a promoção ----------
     Horário de Brasília. A página mostra "começa em", "termina em" ou
     "encerrada" conforme o relógio de quem está vendo.                   */
  promo: {
    inicio: '2026-12-15T08:00:00-03:00',
    fim:    '2026-12-15T18:00:00-03:00'
  },

  /* ---------- Contato ---------- */
  whatsapp: '5531992250059',         // mesmo número da LP de Natal (confirmado em 09/12/2026)
  mensagemGeral: 'Olá! Vi a página do Lantana Day (15/12) e quero saber mais sobre as ofertas.',
  site: 'https://www.farmacialantana.com.br',
  instagram: 'https://www.instagram.com/farmacialantana/',

  /* ---------- Frete ----------
     freteMinimoMG: valor mínimo (em reais) para frete grátis em MG.
     AINDA NÃO INFORMADO. Enquanto for null, a página mostra
     "em compras acima de R$ 00,00".
     Exemplo quando confirmar:  freteMinimoMG: 250,                      */
  freteFixoBrasil: 20,
  freteMinimoMG: null,

  /* ---------- Rastreamento ----------
     ga4: ID de métricas do Google Analytics 4 (ex.: 'G-ABC123XYZ').
          Vazio = GA4 desligado.
     painel: endereço do painel privado (Cloudflare Worker, ver pasta
          /painel). Ex.: 'https://lantana-day-painel.SEU-USUARIO.workers.dev'
          Vazio = painel desligado.                                       */
  analytics: {
    ga4: '',
    painel: ''
  },

  /* ---------- Produtos ----------
     precoDe:   preço normal, aparece RISCADO ("de R$ ...").
     precoPor:  preço do Lantana Day. AINDA NÃO DEFINIDO: enquanto for null,
                a página mostra "por R$ 00,00". Ex.: precoPor: 98.90,
     resumo:    frase curta que aparece no cartão do produto.
     detalhe:   parágrafos da janela "ver de perto".
     destaques: tópicos da janela "ver de perto".
     (resumo, detalhe e destaques: VALIDAR COM A FARMACÊUTICA RESPONSÁVEL)
     link vazio ('') = o botão abre o WhatsApp com a mensagem pronta.     */
  produtos: {
    'okralin': {
      nome: 'Okralin', linha: 'Manipulados', linhaCor: 'manip', spec: '600 mg · 30 cápsulas',
      precoDe: 126.90, precoPor: null,
      resumo: 'Extrato de quiabo que ajuda no equilíbrio da glicemia e na saciedade.',
      detalhe: [
        'O Okralin® é um extrato padronizado do fruto do quiabo (Abelmoschus esculentus), manipulado pela Lantana em cápsulas de 600 mg. É usado como aliado no equilíbrio da glicemia e no controle da saciedade, para quem busca uma rotina alimentar mais equilibrada.',
        'Funciona melhor junto de alimentação equilibrada e atividade física, e não substitui tratamento médico.'
      ],
      destaques: ['600 mg por cápsula · 30 cápsulas', 'Fórmula manipulada Lantana', 'Uso conforme orientação do médico ou da farmacêutica'],
      img: 'okralin', alt: 'Frasco de Okralin 600 mg, 30 doses',
      link: '', mensagem: 'Olá! Vi no Lantana Day o Okralin 600 mg (30 cápsulas) e quero fazer o pedido.'
    },
    'santenergy-30': {
      nome: 'Santenergy · 30 unidades', linha: 'Manipulados', linhaCor: 'manip', spec: 'Sant Energy Drink · 30 sachês',
      precoDe: 298.90, precoPor: null,
      resumo: 'Bebida energética em sachê para mais energia e disposição.',
      detalhe: [
        'O Sant Energy Drink é uma bebida energética manipulada pela Lantana, em sachês individuais. É só dissolver um sachê em água para ter mais energia e disposição, na correria do dia a dia ou antes do treino.',
        'O sachê individual é prático para levar na bolsa ou na mochila.'
      ],
      destaques: ['Caixa com 30 sachês individuais', 'Fórmula manipulada Lantana', 'Uso conforme orientação da farmacêutica'],
      img: 'santenergy-30', alt: 'Sachês Sant Energy Drink, embalagem com 30 sachês',
      link: '', mensagem: 'Olá! Vi no Lantana Day o Santenergy 30 unidades e quero fazer o pedido.'
    },
    'santenergy-15': {
      nome: 'Santenergy · 15 unidades', linha: 'Manipulados', linhaCor: 'manip', spec: 'Sant Energy Drink · 15 sachês',
      precoDe: 181.90, precoPor: null,
      resumo: 'Bebida energética em sachê para mais energia e disposição.',
      detalhe: [
        'O Sant Energy Drink é uma bebida energética manipulada pela Lantana, em sachês individuais. É só dissolver um sachê em água para ter mais energia e disposição, na correria do dia a dia ou antes do treino.',
        'O sachê individual é prático para levar na bolsa ou na mochila.'
      ],
      destaques: ['Caixa com 15 sachês individuais', 'Fórmula manipulada Lantana', 'Uso conforme orientação da farmacêutica'],
      img: 'santenergy-15', alt: 'Sachês Sant Energy Drink, embalagem com 15 sachês',
      link: '', mensagem: 'Olá! Vi no Lantana Day o Santenergy 15 unidades e quero fazer o pedido.'
    },
    'pool-enzimas': {
      nome: 'Pool de Enzimas', linha: 'Manipulados', linhaCor: 'manip', spec: 'Digestivas · 30 unidades',
      precoDe: 124.90, precoPor: null,
      resumo: 'Enzimas digestivas para mais leveza depois das refeições.',
      detalhe: [
        'Combinação de enzimas digestivas que auxiliam o organismo a quebrar proteínas, carboidratos e gorduras dos alimentos.',
        'Pensado para quem sente estufamento ou peso depois das refeições e quer uma digestão mais leve e confortável.'
      ],
      destaques: ['30 unidades', 'Fórmula manipulada Lantana', 'Uso conforme orientação do médico ou da farmacêutica'],
      img: 'pool-enzimas', alt: 'Frasco de Pool de Enzimas Digestivas, 30 doses',
      link: '', mensagem: 'Olá! Vi no Lantana Day o Pool de Enzimas (30 unidades) e quero fazer o pedido.'
    },
    'shot-detox': {
      nome: 'Shot Detox', linha: 'Lantana Nutrition', linhaCor: 'nutri', spec: 'Green Lanfit · sabor abacaxi com hortelã',
      precoDe: 149.90, precoPor: null,
      resumo: 'Shot verde em pó, prático para começar o dia cuidando de você.',
      detalhe: [
        'Suplemento alimentar em pó da linha Lantana Nutrition para preparar um shot verde, sabor abacaxi com hortelã.',
        'A fórmula traz ácido linoleico e beta-glucana e é um jeito prático e saboroso de incluir um cuidado a mais na rotina.'
      ],
      destaques: ['Ácido linoleico 240 mg · beta-glucana 150 mg (conforme o rótulo)', 'Pote de 150 g · sabor abacaxi com hortelã', 'Suplemento alimentar em pó'],
      img: 'shot-detox', alt: 'Pote de Shot Detox Green Lanfit',
      link: '', mensagem: 'Olá! Vi no Lantana Day o Shot Detox e quero fazer o pedido.'
    },
    'perfect-beauty': {
      nome: 'Perfect Beauty Gummy Hialuronic', linha: 'Lantana Nutrition', linhaCor: 'nutri', spec: 'Sabor frutas vermelhas · 30 gomas',
      precoDe: 155.00, precoPor: null,
      resumo: 'Gomas com ácido hialurônico para pele, cabelos e unhas.',
      detalhe: [
        'Suplemento alimentar em gomas da linha Lantana Nutrition com ácido hialurônico, para quem quer cuidar da beleza de dentro para fora: pele, cabelos e unhas.',
        'O sabor frutas vermelhas deixa o cuidado diário mais gostoso e fácil de manter.'
      ],
      destaques: ['30 gomas · 340 g', 'Com ácido hialurônico', 'Skin · hair · nails'],
      img: 'perfect-beauty', alt: 'Pote de Perfect Beauty Gummy Hyaluronic sabor frutas vermelhas',
      link: '', mensagem: 'Olá! Vi no Lantana Day o Perfect Beauty Gummy Hialuronic (frutas vermelhas) e quero fazer o pedido.'
    },
    'kit-longevite': {
      nome: 'Kit Longevité', linha: 'Lantana Longevité', linhaCor: 'longe', spec: 'Espuma Calmante + GHK-Cu + PDRN',
      precoDe: 337.00, precoPor: null,
      resumo: 'Limpar, reparar e devolver o viço à pele em três passos.',
      detalhe: [
        'O Kit Longevité reúne três produtos da linha Lantana Longevité que se completam numa rotina de cuidado com a pele: primeiro a limpeza suave, depois a reparação e, por fim, o viço e a luminosidade.',
        'Comece pela espuma para limpar e, em seguida, aplique os séruns conforme orientação da farmacêutica.'
      ],
      destaques: [
        'Espuma Calmante (150 ml): limpa a pele com suavidade, com aplicador de escovinha',
        'GHK-Cu Repair Serum (30 ml): sérum com peptídeo de cobre, de ação reparadora',
        'PDRN Glow Serum (30 ml): sérum para uma pele com mais viço e luminosidade'
      ],
      // janela "ver de perto": os três produtos se alternam, um de cada vez
      itens: [
        { img: 'espuma', nome: 'Espuma Calmante', info: '1º passo · limpeza suave · 150 ml', alt: 'Espuma calmante 150 ml com aplicador de escovinha, Lantana Longevité' },
        { img: 'ghkcu', nome: 'GHK-Cu Repair Serum', info: '2º passo · reparação · 30 ml', alt: 'Frasco de GHK-Cu repair serum 30 ml, Lantana Longevité' },
        { img: 'pdrn', nome: 'PDRN Glow Serum', info: '3º passo · viço e luminosidade · 30 ml', alt: 'Frasco de PDRN glow serum 30 ml, Lantana Longevité' }
      ],
      img: ['espuma', 'ghkcu', 'pdrn'], alt: 'Kit Longevité: espuma calmante, GHK-Cu e PDRN',
      link: '', mensagem: 'Olá! Vi no Lantana Day o Kit Longevité (Espuma Calmante + GHK-Cu + PDRN) e quero fazer o pedido.'
    }
  }
};
