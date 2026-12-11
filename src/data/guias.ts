// Guias que respondem às dúvidas mais buscadas sobre ponto (estudo de mercado de 11/12/2026,
// autocompletar do Google). Regra geral da lei, com fonte, sem parecer jurídico e sem multa
// com valor. Cada guia termina numa conversa no WhatsApp com a pergunta pronta.

export type Guia = {
  slug: string
  titulo: string
  /** título da aba e do Google (o layout acrescenta " - 4Core") */
  tituloBusca: string
  descricao: string
  /** a resposta em duas ou três frases: é o que o Google e as IAs costumam citar */
  resposta: string
  secoes: { titulo: string; paragrafos: string[] }[]
  perguntas: { p: string; r: string }[]
  fontes: { nome: string; url: string }[]
  mensagem: string
  atualizado: string
}

const CLT = { nome: 'CLT, art. 74 (Planalto)', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm' }
const SUMULA_338 = {
  nome: 'Súmula 338 do TST (Guia Trabalhista)',
  url: 'https://www.guiatrabalhista.com.br/tematicas/sumula-338-tst-horas-extras.htm',
}
const PORTARIA_671 = {
  nome: 'Portaria 671/2021: perguntas e respostas (Guia Trabalhista)',
  url: 'https://www.guiatrabalhista.com.br/tematicas/portaria-671-2021-perguntas-e-respostas.htm',
}

export const guias: Guia[] = [
  {
    slug: 'ponto-obrigatorio-quantos-funcionarios',
    titulo: 'Ponto eletrônico é obrigatório a partir de quantos funcionários?',
    tituloBusca: 'Ponto é obrigatório a partir de quantos funcionários?',
    descricao:
      'A CLT obriga o registro de ponto acima de 20 funcionários por estabelecimento. Veja o que vale abaixo disso e por que ter ponto ajuda mesmo quando não é obrigatório.',
    resposta:
      'O registro de entrada e saída é obrigatório em estabelecimentos com mais de 20 trabalhadores (CLT, art. 74, § 2º). Pode ser manual, mecânico ou eletrônico. Abaixo disso não é obrigatório, mas sem registro confiável fica mais difícil a empresa provar a jornada num processo trabalhista.',
    secoes: [
      {
        titulo: 'A regra da CLT',
        paragrafos: [
          'Desde a Lei 13.874/2019, o artigo 74 da CLT exige o registro de entrada e saída nos estabelecimentos com mais de 20 trabalhadores. Antes de 2019 o limite era de 10.',
          'A conta é por estabelecimento, não pela empresa inteira. Uma empresa com duas lojas de 15 pessoas cada, por exemplo, tem dois estabelecimentos abaixo do limite. Na dúvida sobre o seu caso, confirme com o contador.',
          'A lei aceita registro manual (folha de ponto), mecânico (cartão) ou eletrônico. Se for eletrônico, ele precisa seguir a Portaria 671/2021.',
        ],
      },
      {
        titulo: 'Com até 20 funcionários vale a pena?',
        paragrafos: [
          'Não é obrigatório, mas costuma compensar. Num processo trabalhista, a Súmula 338 do TST diz que, quando a empresa obrigada não apresenta os registros sem justificativa, a jornada que o funcionário alega passa a ser presumida verdadeira, até prova em contrário. E folha de ponto com horários sempre iguais, o chamado ponto britânico, em geral não vale como prova.',
          'Fora do processo, o ponto eletrônico acaba com a soma de horas na planilha: o sistema calcula extras, faltas, atrasos e banco de horas e gera o espelho de ponto do mês.',
        ],
      },
      {
        titulo: 'Quando a empresa passa de 20',
        paragrafos: [
          'É um bom momento para sair do papel. Com o relógio facial e o sistema em nuvem, cada marcação fica guardada com data e hora, o funcionário recebe o comprovante e a empresa tem os arquivos que a fiscalização pede (AFD e AEJ).',
        ],
      },
    ],
    perguntas: [
      {
        p: 'Estagiário e aprendiz contam nos 20?',
        r: 'A contagem de trabalhadores tem detalhes que mudam de caso para caso. Confirme com o seu contador quem entra na conta do seu estabelecimento.',
      },
      {
        p: 'Posso usar folha de ponto em papel?',
        r: 'Pode, a CLT aceita registro manual. O cuidado é com a anotação real dos horários: folha com horários sempre iguais costuma não valer como prova.',
      },
      {
        p: 'Ponto pelo celular serve para cumprir a regra?',
        r: 'Serve, quando o aplicativo faz parte de um sistema REP-P registrado ou de um REP-A autorizado por acordo coletivo. Veja o guia sobre ponto pelo celular.',
      },
    ],
    fontes: [CLT, SUMULA_338],
    mensagem: 'Olá! Li o guia sobre ponto obrigatório. Na minha empresa são ___ pessoas e quero saber como começar com o ponto eletrônico.',
    atualizado: '2026-12-11',
  },
  {
    slug: 'rep-c-rep-a-rep-p',
    titulo: 'REP-C, REP-A ou REP-P: qual serve para a sua empresa',
    tituloBusca: 'REP-C, REP-A ou REP-P: qual a diferença',
    descricao:
      'A Portaria 671/2021 define três tipos de registro eletrônico de ponto. Entenda a diferença entre REP-C, REP-A e REP-P e qual combina com a sua empresa.',
    resposta:
      'REP-C é o relógio de ponto convencional, um equipamento fixo certificado. REP-A é um sistema alternativo que só vale com acordo ou convenção coletiva. REP-P é um programa de ponto registrado no INPI, que recebe marcações do relógio, do celular ou do computador.',
    secoes: [
      {
        titulo: 'O que é a Portaria 671',
        paragrafos: [
          'É a portaria do Ministério do Trabalho, de novembro de 2021, que reuniu as regras do ponto eletrônico. Ela substituiu a antiga Portaria 1510 e a 373 e criou os três tipos de registro: REP-C, REP-A e REP-P.',
        ],
      },
      {
        titulo: 'REP-C: o relógio convencional',
        paragrafos: [
          'É o relógio de ponto fixo na parede, com certificado de conformidade e registro. Grava as marcações no próprio equipamento e entrega o comprovante ao funcionário.',
        ],
      },
      {
        titulo: 'REP-A: o sistema alternativo',
        paragrafos: [
          'É um sistema de ponto diferente dos outros dois, que só pode ser usado se houver acordo ou convenção coletiva autorizando. Sem essa autorização, não vale como registro oficial.',
        ],
      },
      {
        titulo: 'REP-P: o programa de ponto',
        paragrafos: [
          'É um programa de ponto, em nuvem ou em servidor, com registro no INPI. As marcações podem vir de um relógio facial, do aplicativo no celular ou do computador, e tudo cai no mesmo sistema.',
          'É o que a 4Core usa: relógio facial REP-P ligado ao sistema TopPonto em nuvem, com aplicativo para quem trabalha fora.',
        ],
      },
      {
        titulo: 'O que todos precisam entregar',
        paragrafos: [
          'Qualquer que seja o tipo, o sistema precisa gerar o AFD (arquivo com todas as marcações), o AEJ (arquivo da jornada já tratada) e o espelho de ponto, e o funcionário precisa ter acesso ao comprovante da marcação.',
        ],
      },
    ],
    perguntas: [
      {
        p: 'Qual é melhor para empresa pequena?',
        r: 'Para a maioria das empresas pequenas, o REP-P costuma ser o mais prático: um relógio facial na entrada, o celular para quem trabalha fora e um sistema só para tudo.',
      },
      {
        p: 'Meu relógio antigo da Portaria 1510 ainda vale?',
        r: 'Depende do equipamento e do sistema que trata as marcações. Mande o modelo no WhatsApp que o comercial verifica.',
      },
    ],
    fontes: [PORTARIA_671],
    mensagem: 'Olá! Li o guia sobre REP-C, REP-A e REP-P e quero saber qual serve para a minha empresa. Somos ___ pessoas.',
    atualizado: '2026-12-11',
  },
  {
    slug: 'ponto-pelo-celular-e-legal',
    titulo: 'Ponto pelo celular vale como registro oficial?',
    tituloBusca: 'Ponto pelo celular é legal?',
    descricao:
      'O ponto pelo celular é aceito pela Portaria 671 quando faz parte de um REP-P registrado ou de um REP-A autorizado. Veja quando vale e para quem serve.',
    resposta:
      'Vale, quando o aplicativo faz parte de um sistema REP-P registrado no INPI ou de um REP-A autorizado por acordo ou convenção coletiva, como define a Portaria 671/2021. O aplicativo precisa guardar a marcação e dar ao funcionário o comprovante.',
    secoes: [
      {
        titulo: 'Quando o celular vale',
        paragrafos: [
          'A Portaria 671 aceita marcações feitas fora do relógio, desde que façam parte de um REP-P (programa de ponto registrado no INPI) ou de um REP-A autorizado por acordo coletivo.',
          'Um aplicativo qualquer de anotar horário, sem ligação com um desses sistemas, não serve como registro oficial.',
        ],
      },
      {
        titulo: 'Para quem é',
        paragrafos: [
          'Para quem trabalha fora da empresa: equipe externa, motorista, vendedor, quem atende no cliente, quem está em home office ou em mais de uma unidade.',
          'Dá para misturar: relógio facial na sede e celular para quem trabalha fora, tudo no mesmo sistema e no mesmo espelho de ponto.',
        ],
      },
      {
        titulo: 'Como funciona na 4Core',
        paragrafos: [
          'O funcionário marca o ponto no aplicativo do TopPonto, para Android e iPhone. A marcação cai no mesmo sistema do relógio, que calcula as horas e gera os arquivos da Portaria 671.',
        ],
      },
    ],
    perguntas: [
      {
        p: 'Preciso de acordo com o sindicato para usar o celular?',
        r: 'Para o REP-P a portaria não exige acordo coletivo; para o REP-A, exige. Se a sua convenção coletiva tiver regra própria sobre ponto, confirme com o contador.',
      },
      {
        p: 'O funcionário precisa usar o celular dele?',
        r: 'É um assunto para combinar com a equipe e, na dúvida, com o contador. O comercial explica as opções no WhatsApp.',
      },
    ],
    fontes: [PORTARIA_671],
    mensagem: 'Olá! Li o guia sobre ponto pelo celular. Tenho ___ pessoas trabalhando fora e quero entender como funciona.',
    atualizado: '2026-12-11',
  },
]

export function getGuia(slug: string) {
  return guias.find((g) => g.slug === slug)
}
