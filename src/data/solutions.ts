/**
 * Dados completos do portfólio de soluções 4Core
 * Base: catálogo TopData + posicionamento consultivo 4Core
 */

export interface SolutionVariant {
  slug: string
  name: string
  shortDescription: string
  image: string
  highlights: string[]
}

export interface Solution {
  slug: string
  category: 'controle-de-jornada' | 'controle-de-acesso' | 'seguranca-operacional'
  categoryLabel: string
  name: string
  tagline: string
  description: string
  image: string
  problem: string
  solution: string
  forWho: string[]
  whenToUse: string[]
  problemsSolved: string[]
  benefits: string[]
  specs: { label: string; value: string }[]
  variants?: SolutionVariant[]
  applications: string[]
  risk: string
}

// ─── SOLUÇÕES ───────────────────────────────────────────────────────────────────

export const solutions: Solution[] = [
  // ━━━ PONTO WEB ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // Textos revistos em 11/12/2026: só o que a proposta comercial confirma (TopPonto em nuvem,
  // app Android e iOS, banco de horas e hora extra). Sem "integração nativa com ERPs".
  {
    slug: 'ponto-web',
    category: 'controle-de-jornada',
    categoryLabel: 'Controle de Jornada',
    name: 'Ponto no celular e na web',
    tagline: 'O sistema de ponto em nuvem, com aplicativo para quem trabalha fora.',
    description: 'O TopPonto é o sistema de ponto em nuvem da 4Core. Junta as marcações do relógio e do aplicativo, calcula horas trabalhadas, extras, faltas, atrasos e banco de horas, gera o espelho de ponto e os arquivos da Portaria 671 e exporta o arquivo para a folha de pagamento. Você acessa pelo computador ou pelo celular, de onde estiver.',
    image: '/images/products/software-web.png',
    problem: 'Somar horas na planilha no fim do mês toma tempo e abre espaço para erro: hora extra paga a mais ou a menos, banco de horas que ninguém sabe o saldo e espelho de ponto montado às pressas.',
    solution: 'Um sistema só, em nuvem, que recebe as marcações do relógio e do celular, faz as contas e entrega o espelho de ponto e o arquivo para a folha. A implantação é guiada pelo WhatsApp.',
    forWho: [
      'Quem fecha o ponto e a folha da empresa',
      'Equipes que trabalham fora, em home office ou em mais de um lugar',
      'Empresas que querem sair da planilha',
      'Escritórios de contabilidade que recebem o ponto dos clientes',
    ],
    whenToUse: [
      'Quando o fechamento do ponto é feito à mão, na planilha',
      'Quando parte da equipe não passa pela sede para marcar o ponto',
      'Quando ninguém sabe ao certo o saldo do banco de horas',
      'Quando o espelho de ponto sai atrasado para a folha',
    ],
    problemsSolved: [
      'Calcula horas extras, faltas, atrasos e banco de horas',
      'Junta relógio e celular no mesmo espelho de ponto',
      'Gera os arquivos AFD e AEJ da Portaria 671',
      'Exporta o arquivo para a folha de pagamento',
    ],
    benefits: [
      'Em nuvem: acessa pelo computador ou pelo celular',
      'Aplicativo para Android e iPhone',
      'Banco de horas e hora extra calculados pelo sistema',
      'Implantação guiada e suporte pelo WhatsApp',
    ],
    specs: [
      { label: 'Sistema', value: 'TopPonto, em nuvem' },
      { label: 'Aplicativo', value: 'Android e iOS' },
      { label: 'Arquivos', value: 'AFD, AEJ e espelho de ponto' },
      { label: 'Norma', value: 'Portaria 671/2021' },
    ],
    applications: ['Departamento pessoal', 'Equipes externas', 'Home office', 'Mais de uma unidade', 'Contabilidades'],
    risk: 'Sem um sistema, o ponto do mês depende de planilha e de conferência à mão. Erro de conta vira hora paga errado, e sem registro confiável fica mais difícil provar a jornada num processo.',
  },

  // ━━━ RELÓGIO DE PONTO ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // Ficha do facial tirada da proposta comercial (REP-P facial 671, touch, Wi-Fi, leitor de
  // cartão, até 5.000 usuários). Sem "IA", "máscara", "milissegundos" nem "conformidade total".
  {
    slug: 'relogio-de-ponto',
    category: 'controle-de-jornada',
    categoryLabel: 'Controle de Jornada',
    name: 'Relógio de Ponto Eletrônico',
    tagline: 'Relógio facial REP-P da Portaria 671, com sistema e suporte.',
    description: 'O relógio de ponto facial da 4Core é um REP-P da Portaria 671: reconhece o rosto, tem tela touch, conecta no Wi-Fi e manda as marcações sozinho para o sistema TopPonto. Chega pronto para ligar, e a implantação é guiada pelo WhatsApp. Também há opções com digital, cartão e QR Code.',
    image: '/images/products/facial-reader.png',
    problem: 'Folha de ponto em papel e cartão dão trabalho no fim do mês, permitem que um colega marque pelo outro e, com horários sempre iguais, costumam não valer como prova num processo trabalhista.',
    solution: 'Relógio facial ligado ao sistema de ponto em nuvem: cada marcação fica guardada com data e hora, o funcionário recebe o comprovante e o sistema calcula as horas e gera os arquivos da Portaria 671.',
    forWho: [
      'Empresas com a equipe batendo ponto na sede',
      'Quem quer sair da folha de papel ou do cartão',
      'Empresas com mais de 20 funcionários, onde o registro é obrigatório',
      'Empresas menores que querem ter a jornada registrada',
    ],
    whenToUse: [
      'Quando você vai trocar a folha de papel ou o relógio de cartão',
      'Quando há suspeita de um colega marcar pelo outro',
      'Quando a empresa passa de 20 funcionários',
      'Quando o fechamento do ponto toma dias do mês',
    ],
    problemsSolved: [
      'Marcação pelo rosto: ninguém marca pelo colega',
      'Comprovante de marcação para o funcionário',
      'Arquivos AFD e AEJ da Portaria 671 gerados pelo sistema',
      'Horas, extras e banco de horas calculados pelo sistema',
    ],
    benefits: [
      'Reconhecimento facial e tela touch',
      'Wi-Fi: as marcações vão sozinhas para o sistema',
      'Até 5.000 usuários cadastrados',
      'Manutenção e troca em caso de defeito, no plano mensal',
    ],
    specs: [
      { label: 'Tipo', value: 'REP-P facial, Portaria 671' },
      { label: 'Identificação', value: 'Rosto e cartão de proximidade' },
      { label: 'Conexão', value: 'Wi-Fi' },
      { label: 'Capacidade', value: 'Até 5.000 usuários' },
    ],
    variants: [
      {
        slug: 'facial',
        name: 'Reconhecimento Facial',
        shortDescription: 'O funcionário marca o ponto pelo rosto, sem encostar em nada. Tela touch, Wi-Fi e leitor de cartão.',
        image: '/images/products/facial-reader.png',
        highlights: [
          'Marcação pelo rosto, sem contato',
          'Tela touch e leitor de cartão de proximidade',
          'Wi-Fi: as marcações vão sozinhas para o sistema',
          'Até 5.000 usuários cadastrados',
        ],
      },
      {
        slug: 'biometrico',
        name: 'Biometria Digital',
        shortDescription: 'Marcação pela impressão digital. O comercial indica o modelo certo para a sua operação.',
        image: '/images/products/rep-hardware.png',
        highlights: [
          'Marcação pela impressão digital',
          'Ligado ao mesmo sistema de ponto em nuvem',
          'Arquivos da Portaria 671 gerados pelo sistema',
          'Modelo indicado pelo comercial',
        ],
      },
      {
        slug: 'cartao',
        name: 'Cartão de Proximidade (RFID)',
        shortDescription: 'Marcação por aproximação de cartão ou crachá. Prático onde o rosto ou a digital não funcionam bem, como com luvas.',
        image: '/images/products/rep-hardware.png',
        highlights: [
          'Marcação por aproximação de cartão ou crachá',
          'Serve onde se trabalha de luva',
          'Ligado ao mesmo sistema de ponto em nuvem',
          'Modelo indicado pelo comercial',
        ],
      },
      {
        slug: 'qr-code',
        name: 'QR Code',
        shortDescription: 'Marcação pela leitura de um QR Code no crachá ou no celular.',
        image: '/images/products/rep-hardware.png',
        highlights: [
          'Leitura de QR Code no crachá ou no celular',
          'Bom para quem roda entre postos',
          'Ligado ao mesmo sistema de ponto em nuvem',
          'Modelo indicado pelo comercial',
        ],
      },
    ],
    applications: ['Clínicas e laboratórios', 'Restaurantes e padarias', 'Comércio', 'Indústria', 'Escritórios'],
    risk: 'Acima de 20 funcionários o registro de ponto é obrigatório (CLT, art. 74). E num processo, sem registro confiável, fica mais difícil a empresa provar a jornada.',
  },

  // ━━━ CATRACAS ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  {
    slug: 'catracas',
    category: 'controle-de-acesso',
    categoryLabel: 'Controle de Acesso',
    name: 'Catracas Eletrônicas',
    tagline: 'Controle de fluxo inteligente para qualquer ambiente.',
    description: 'Linha completa de catracas eletrônicas com designs modernos e diversas tecnologias de identificação. Controle rigoroso de entrada e saída com braços antipânico, integração com sistemas de recepção e acessibilidade (PNE).',
    image: '/images/products/catracas.png',
    problem: 'Acesso não autorizado de pessoas, falta de registro de entrada/saída de visitantes e funcionários e impossibilidade de auditar quem esteve nas dependências em caso de incidentes.',
    solution: 'Catracas eletrônicas com tecnologia de identificação adequada ao perfil do local, integradas a software de controle que registra todos os acessos em tempo real.',
    forWho: [
      'Empresas com portarias de alto fluxo',
      'Condomínios residenciais e empresariais',
      'Escolas e universidades',
      'Academias e clubes',
      'Hospitais e clínicas',
      'Indústrias e centros logísticos',
    ],
    whenToUse: [
      'Quando é preciso controlar o fluxo de pessoas na portaria',
      'Quando você precisa saber quem entrou e saiu em tempo real',
      'Quando visitantes e prestadores acessam as dependências',
      'Quando a segurança patrimonial é prioridade',
    ],
    problemsSolved: [
      'Elimina acesso não autorizado às dependências',
      'Registra todos os acessos com hora, data e identificação',
      'Reduz risco de invasões e incidentes de segurança',
      'Controla acesso de visitantes e prestadores',
      'Impede "carona" (duas pessoas com um único acesso)',
      'Garante acessibilidade com modelo PNE',
    ],
    benefits: [
      'Controle rigoroso de entradas e saídas',
      'Integração com sistemas de recepção e portaria',
      'Braços antipânico para segurança contra incêndio',
      'Alta durabilidade e baixo índice de manutenção',
      'Múltiplas tecnologias de identificação no mesmo equipamento',
      'Relatórios gerenciais em tempo real',
    ],
    specs: [
      { label: 'Tipo', value: 'Bloqueio físico uni/bidirecional' },
      { label: 'Tecnologia', value: 'Facial / Biometria / RFID / QR Code' },
      { label: 'Conectividade', value: 'TCP/IP / Serial' },
      { label: 'Conformidade', value: 'Normas de acessibilidade e segurança' },
    ],
    variants: [
      {
        slug: 'revolution',
        name: 'Revolution',
        shortDescription: 'Catraca que alia design sofisticado e tecnologia avançada. Ideal para ambientes de alto padrão.',
        image: '/images/products/catraca-revolution.webp',
        highlights: [
          'Design premium para lobbies corporativos',
          'Múltiplos leitores integrados',
          'Acabamento em aço inox',
          'Braço antipânico de série',
        ],
      },
      {
        slug: 'fit',
        name: 'Fit',
        shortDescription: 'Design compacto e moderno que se adapta a qualquer ambiente. Versátil e eficiente.',
        image: '/images/products/catraca-fit.webp',
        highlights: [
          'Compacta: ocupa menos espaço na portaria',
          'Design atual e discreto',
          'Ideal para academias e escolas',
          'Fácil instalação e manutenção',
        ],
      },
      {
        slug: 'box',
        name: 'Box',
        shortDescription: 'Catraca em aço inox que une elegância e confiabilidade para ambientes diferenciados.',
        image: '/images/products/catraca-box.webp',
        highlights: [
          'Gabinete 100% em aço inox',
          'Alta resistência a vandalismo',
          'Ideal para indústrias e grandes empresas',
          'Braço antipânico de série',
        ],
      },
      {
        slug: 'pne',
        name: 'Catraca PNE',
        shortDescription: 'Desenvolvida para pessoas com deficiência ou mobilidade reduzida. Acessibilidade garantida.',
        image: '/images/products/catraca-pne.webp',
        highlights: [
          'Passagem ampla para cadeiras de rodas',
          'Conformidade com normas de acessibilidade',
          'Integrada com os mesmos leitores das demais catracas',
          'Obrigatória para conformidade legal',
        ],
      },
    ],
    applications: ['Portarias industriais', 'Prédios comerciais', 'Academias e clubes', 'Escolas e universidades', 'Hospitais', 'Estádios e eventos'],
    risk: 'Sem controle de acesso automatizado, sua empresa não consegue auditar quem entrou ou saiu das dependências, ficando exposta a furtos, invasões e responsabilidades legais.',
  },

  // ━━━ CONTROLE DE ACESSO ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  {
    slug: 'controle-de-acesso',
    category: 'controle-de-acesso',
    categoryLabel: 'Controle de Acesso',
    name: 'Controle de Acesso',
    tagline: 'Gestão inteligente de quem entra e sai da sua empresa.',
    description: 'Soluções completas de controle de acesso com coletores biométricos, faciais, RFID e QR Code para portas, portões e cancelas. Software de gerenciamento em tempo real com trilha de auditoria completa.',
    image: '/images/products/facial-term.png',
    problem: 'Uso de chaves físicas e cartões que podem ser compartilhados ou perdidos, impossibilidade de saber quem acessou áreas restritas e falta de controle sobre visitantes e prestadores.',
    solution: 'Sistema de controle de acesso com coletores de identificação adequados a cada ponto, integrados a software que registra, autoriza e audita todos os acessos em tempo real.',
    forWho: [
      'Empresas com áreas restritas (TI, estoque, laboratórios)',
      'Condomínios que precisam controlar visitantes',
      'Hospitais com áreas críticas (UTI, farmácia)',
      'Indústrias com zonas de segurança',
      'Prédios comerciais com múltiplos inquilinos',
    ],
    whenToUse: [
      'Quando chaves e cartões são compartilhados entre funcionários',
      'Quando você precisa saber quem acessou cada área e quando',
      'Quando visitantes e prestadores precisam de acesso controlado',
      'Quando há perdas em estoques e áreas de valor',
    ],
    problemsSolved: [
      'Elimina compartilhamento de chaves e cartões',
      'Registra quem acessou cada área com hora e data',
      'Permite bloqueio remoto imediato de acessos',
      'Controla visitantes com cadastro e autorização prévia',
      'Reduz perdas em estoques e áreas de TI',
      'Integra ponto eletrônico com controle de acesso',
    ],
    benefits: [
      'Relatório completo de quem acessou cada área',
      'Higiene total com identificação sem contato (facial)',
      'Bloqueio remoto imediato via software',
      'Integração com catracas, portas e cancelas',
      'Múltiplas tecnologias de identificação',
      'Software on-line com monitoramento em tempo real',
    ],
    specs: [
      { label: 'Tipo', value: 'Coletores autônomos ou em rede' },
      { label: 'Tecnologia', value: 'Facial / Biometria / RFID / QR Code' },
      { label: 'Conectividade', value: 'WiFi / TCP/IP / Bluetooth' },
      { label: 'Conformidade', value: 'Certificações de segurança eletrônica' },
    ],
    variants: [
      {
        slug: 'biometrico',
        name: 'Biométrico (Digital)',
        shortDescription: 'Controle de acesso por impressão digital. Dispensa cartões e chaves.',
        image: '/images/products/facial-term.png',
        highlights: [
          'Sensor óptico de alta resolução',
          'Impossível de compartilhar (biometria única)',
          'Ideal para áreas restritas e laboratórios',
          'Funciona online ou offline',
        ],
      },
      {
        slug: 'facial',
        name: 'Reconhecimento Facial',
        shortDescription: 'Identificação sem contato por reconhecimento facial com IA. Higiênico e seguro.',
        image: '/images/products/facial-term.png',
        highlights: [
          'Sem contato físico (higiênico)',
          'IA com detecção de rosto vivo',
          'Funciona com máscara de proteção',
          'Ideal para hospitais e ambientes limpos',
        ],
      },
      {
        slug: 'rfid',
        name: 'Cartão RFID',
        shortDescription: 'Leitura por aproximação de cartões de proximidade padrão Mifare ou RFID 125kHz.',
        image: '/images/products/facial-term.png',
        highlights: [
          'Compatível com Mifare e RFID 125kHz',
          'Ideal para visitantes e prestadores',
          'Custo reduzido por ponto de acesso',
          'Fácil de integrar com crachás existentes',
        ],
      },
      {
        slug: 'qr-code',
        name: 'QR Code',
        shortDescription: 'Identificação por leitura de QR Code. Prático para visitantes e acessos temporários.',
        image: '/images/products/facial-term.png',
        highlights: [
          'Ideal para visitantes e acessos temporários',
          'QR Code pode ser enviado por e-mail/WhatsApp',
          'Sem custo com cartões ou crachás',
          'Integração com portarias e recepções',
        ],
      },
    ],
    applications: ['Salas de servidores e TI', 'Estoques e almoxarifados', 'Hospitais e UTIs', 'Condomínios', 'Portarias industriais'],
    risk: 'Sem controle de acesso automatizado, não há como provar quem acessou áreas restritas em caso de furtos, perdas ou incidentes. Chaves compartilhadas eliminam qualquer possibilidade de auditoria.',
  },

  // ━━━ BASTÃO DE RONDA ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  {
    slug: 'bastao-de-ronda',
    category: 'seguranca-operacional',
    categoryLabel: 'Segurança Operacional',
    name: 'Bastão de Ronda – Kit Viggia',
    tagline: 'Controle total de rondas e rotas de segurança.',
    description: 'O Kit Viggia é formado por três componentes (Bastão Viggia, iButtons e Software TopRonda) que juntos formam uma solução completa para controle de rondas. Permite monitorar a equipe de vigilância para assegurar execução correta de roteiros e horários, sendo robusto, confiável e com excelente custo-benefício.',
    image: '/images/products/bastao-de-ronda.png',
    problem: 'Falta de controle efetivo sobre o percurso e os horários das rondas noturnas e de segurança patrimonial. Impossibilidade de comprovar que o vigilante realmente passou por todos os pontos no horário previsto.',
    solution: 'Bastão de leitura de botões inteligentes (iButtons) fixados nos postos de verificação, descarregando os registros de cada passagem no software TopRonda para relatórios detalhados e auditoria completa.',
    forWho: [
      'Empresas de segurança patrimonial e vigilância',
      'Condomínios residenciais e empresariais',
      'Indústrias com áreas de risco',
      'Shoppings e centros comerciais',
      'Hospitais e instituições',
    ],
    whenToUse: [
      'Quando você precisa garantir que as rondas estão sendo feitas',
      'Quando há suspeita de que vigias não estão cumprindo a rota',
      'Quando precisa de relatórios para auditoria de segurança',
      'Quando rotas de manutenção ou inspeção precisam ser controladas',
    ],
    problemsSolved: [
      'Comprova que a ronda foi realizada na rota e horário previstos',
      'Elimina a possibilidade de rondas falsificadas',
      'Gera relatórios automáticos para auditoria',
      'Monitora rotas de manutenção e inspeção',
      'Aumenta a responsabilidade da equipe de segurança',
      'Reduz riscos patrimoniais por negligência na vigilância',
    ],
    benefits: [
      'Kit completo: bastão + iButtons + software TopRonda',
      'Leitura de iButtons inteligente e ultrarrápida',
      'Relatórios detalhados com horário de cada ponto',
      'Design emborrachado para alta durabilidade',
      'Sinalização sonora e luminosa para orientar o vigia',
      'Comunicação nativa via USB – simples e confiável',
    ],
    specs: [
      { label: 'Tipo', value: 'Kit Viggia (Hardware + Software)' },
      { label: 'Tecnologia', value: 'Leitura de contato iButton' },
      { label: 'Conectividade', value: 'Comunicação nativa via USB' },
      { label: 'Conformidade', value: 'Auditoria patrimonial e segurança' },
    ],
    applications: ['Empresas de segurança', 'Condomínios', 'Indústrias', 'Shoppings', 'Hospitais', 'Rotas de manutenção'],
    risk: 'Sem controle de rondas, sua empresa não consegue comprovar que a vigilância foi executada corretamente. Em caso de incidentes (furto, vandalismo, incêndio), a responsabilidade recai sobre a gestão que não monitorou.',
  },
]

// ─── HELPERS ────────────────────────────────────────────────────────────────────

export function getSolutionBySlug(slug: string) {
  return solutions.find(s => s.slug === slug)
}

export function getSolutionsByCategory(category: string) {
  return solutions.filter(s => s.category === category)
}

export function getVariantBySlug(solutionSlug: string, variantSlug: string) {
  const solution = getSolutionBySlug(solutionSlug)
  return solution?.variants?.find(v => v.slug === variantSlug)
}
