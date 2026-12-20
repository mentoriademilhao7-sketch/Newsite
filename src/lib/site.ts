import heroNavyBlazer from '../assets/images/869847620_1747814540685637_4922999068561515695_n_8345b84d.jpg';
import aboutWhiteBlouse from '../assets/images/724782988_122097031353365871_6124753637375975941_n_1cc87641.jpg';
import resultDress from '../assets/images/942517177_18653098090045460_1518381203291471633_n_014d53a4.jpg';
import resultCyclist from '../assets/images/944551209_18653098066045460_3869072248711594754_n_43dd6b1b.jpg';
import resultCore from '../assets/images/943680193_18653098051045460_6690527560480150943_n_3d8aecc7.jpg';
import resultFullBody from '../assets/images/942208785_18653098213045460_7923098434141295674_n_369dbe59.jpg';

export const WHATSAPP_NUMBER = '244928464665';

export function buildWhatsAppUrl(message?: string): string {
  const text = encodeURIComponent(
    message ||
      'Olá Dra. Sara, gostaria de saber mais sobre o acompanhamento e agendar uma consulta.',
  );
  const digits = WHATSAPP_NUMBER.replace(/\D/g, '');
  return digits.length >= 9
    ? `https://wa.me/${digits}?text=${text}`
    : `https://api.whatsapp.com/send?text=${text}`;
}

export const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/dra_sara_/',
  threads: 'https://www.threads.com/@dra_sara_',
  linktree: 'https://linktr.ee/sara_bernardo',
} as const;

export const SITE_IMAGES = {
  heroNavyBlazer,
  aboutWhiteBlouse,
  resultDress,
  resultCyclist,
  resultCore,
  resultFullBody,
} as const;

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Resultados', href: '#resultados' },
  { label: 'Contactos', href: '#contactos' },
];

export interface ServiceItem {
  numeral: string;
  title: string;
  description: string;
  focus: string;
  whatsappMessage: string;
}

export const SERVICES: ServiceItem[] = [
  {
    numeral: 'I',
    title: 'Acompanhamento nutricional',
    description:
      'Estratégia clínica personalizada construída sobre o seu metabolismo, exames, rotina e preferências reais — sem restrições extremas.',
    focus: 'Protocolo clínico individual',
    whatsappMessage:
      'Olá Dra. Sara, gostaria de saber mais sobre o Acompanhamento nutricional.',
  },
  {
    numeral: 'II',
    title: 'Educação alimentar e hábitos',
    description:
      'Autonomia prática para planear refeições, interpretar os sinais de saciedade e manter consistência mesmo em semanas exigentes.',
    focus: 'Rotina e autonomia diária',
    whatsappMessage:
      'Olá Dra. Sara, gostaria de saber mais sobre Educação alimentar e hábitos.',
  },
  {
    numeral: 'III',
    title: 'Psicologia e comportamento alimentar',
    description:
      'Ferramentas comportamentais para gerir gatilhos emocionais, reduzir a ansiedade alimentar e eliminar o ciclo de culpa.',
    focus: 'Comportamento e longevidade',
    whatsappMessage:
      'Olá Dra. Sara, gostaria de saber mais sobre Psicologia e comportamento alimentar.',
  },
];

export type ResultCategory = 'todos' | 'nutricao' | 'habitos' | 'comportamento';

export interface ResultItem {
  id: string;
  category: Exclude<ResultCategory, 'todos'>;
  categoryLabel: string;
  title: string;
  summary: string;
  tag: string;
  image: string;
  imageAlt: string;
}

export const RESULTS: ResultItem[] = [
  {
    id: 'protocolo-silhueta',
    category: 'nutricao',
    categoryLabel: 'Protocolo 3D · Acompanhamento nutricional',
    title: 'Redefinição corporal e leveza sustentável',
    summary:
      'Evolução expressiva da silhueta e redução consistente de medidas com plano nutricional personalizado à rotina real.',
    tag: 'Antes & Depois · Protocolo 3D',
    image: SITE_IMAGES.resultDress,
    imageAlt:
      'Transformação Antes e Depois no Protocolo 3D by Dra Sara com redefinição da silhueta',
  },
  {
    id: 'protocolo-performance',
    category: 'nutricao',
    categoryLabel: 'Nutrição metabólica & performance',
    title: 'Redução abdominal e energia no desporto',
    summary:
      'Estratégia clínica focada em perda de gordura abdominal e preservação da massa magra para mais rendimento no ciclismo.',
    tag: 'Antes & Depois · Saúde Masculina',
    image: SITE_IMAGES.resultCyclist,
    imageAlt:
      'Transformação Antes e Depois de praticante de ciclismo no Protocolo 3D by Dra Sara',
  },
  {
    id: 'protocolo-habitos',
    category: 'habitos',
    categoryLabel: 'Educação alimentar & hábitos',
    title: 'Desinflamação e recomposição abdominal',
    summary:
      'Organização prática das refeições diárias que promove redução de volume abdominal sem restrições extremas.',
    tag: 'Antes & Depois · Rotina Consistente',
    image: SITE_IMAGES.resultCore,
    imageAlt:
      'Transformação Antes e Depois focada em redução abdominal no Protocolo 3D by Dra Sara',
  },
  {
    id: 'protocolo-comportamento',
    category: 'comportamento',
    categoryLabel: 'Comportamento alimentar & longevidade',
    title: 'Emagrecimento global e mudança de estilo de vida',
    summary:
      'Acompanhamento integrado que une nutrição e comportamento para resultados duradouros da cabeça aos pés.',
    tag: 'Antes & Depois · Transformação Global',
    image: SITE_IMAGES.resultFullBody,
    imageAlt:
      'Transformação corporal global Antes e Depois no Protocolo 3D by Dra Sara',
  },
];

export const RESULT_FILTERS: Array<{ id: ResultCategory; label: string }> = [
  { id: 'todos', label: 'Todos' },
  { id: 'nutricao', label: 'Nutrição' },
  { id: 'habitos', label: 'Hábitos' },
  { id: 'comportamento', label: 'Comportamento' },
];

export const ASSISTANT_SUGGESTIONS: string[] = [
  'O que oferece a Dra. Sara?',
  'Como funciona o Protocolo 3D?',
  'O que é a Dieta Metabólica?',
  'Atende homens e praticantes de desporto?',
  'Vou passar fome ou ter restrições?',
  'Como marcar consulta e valores?',
];
