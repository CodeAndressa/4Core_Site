/**
 * Dados centrais da empresa 4Core fundamentados no site 4core.site
 * O 'as const' garante inferência de tipos literais (ex. company.name é '4Core' e não string)
 * 
 * NÚMEROS DE CONTATO:
 * - Números comerciais (WhatsApp): ver src/data/contacts.ts
 * - Phone: número de suporte/geral da empresa (diferente dos comerciais)
 */
import { getCommercialNumber } from './contacts'

export const company = {
  name: '4Core',
  tagline: 'Relógio de ponto e controle de acesso em Curitiba.',
  description:
    'A 4Core, de Curitiba, fornece relógio de ponto (facial, digital, cartão e QR Code), ponto no celular e na web, catracas, controle de acesso e bastão de ronda. O relógio chega pronto para ligar, a equipe guia a implantação do sistema de ponto pelo WhatsApp e o suporte e a manutenção ficam incluídos, dentro da Portaria 671.',
  email: 'contato@4core.site',
  phone: '+55 41 98847-6431', // comercial (o suporte é o de src/lib/constants/contacts.ts)
  whatsapp: getCommercialNumber(), // Números comerciais alternados
  address: {
    city: 'Curitiba',
    state: 'PR',
    country: 'Brasil',
  },
  social: {
    linkedin: 'https://www.linkedin.com/company/4core-consultoria',
    instagram: 'https://www.instagram.com/4coreconsultoria/',
  },
  // sócias e área de cada uma (informado pela Andressa em 11/12/2026)
  founders: [
    'Larissa',
    'Danielle',
    'Thayane',
    'Andressa'
  ],
  team: [
    { nome: 'Larissa', area: 'Comercial' },
    { nome: 'Danielle', area: 'Comercial' },
    { nome: 'Thayane', area: 'Suporte' },
    { nome: 'Andressa', area: 'TI' },
  ]
} as const
