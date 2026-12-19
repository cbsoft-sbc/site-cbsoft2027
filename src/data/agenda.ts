import type { Lang, Localized } from '@/lib/localized';
import type { SymposiumId } from './symposia';

export type AgendaKind = 'abstract' | 'full' | 'notification' | 'camera';

export interface AgendaEvent {
  symposium: SymposiumId;
  kind: AgendaKind;
  /** ISO 'YYYY-MM-DD' all-day deadline, or `null` while the date is
   *  still to be announced. */
  date: string | null;
  title: Localized;
  description: Localized;
  displayDesc: Localized;
  url: string;
}

const TEMPLATES: Record<AgendaKind, { title: Localized; desc: Localized; displayDesc: Localized }> = {
  abstract: {
    title: {
      pt: '{A} — Registro de artigos (Trilha de Pesquisa)',
      en: '{A} — Abstract registration (Research Track)',
    },
    desc: {
      pt: 'Prazo para registro de artigos (resumo) na Trilha de Pesquisa do {A}.',
      en: 'Abstract registration deadline for the {A} Research Track.',
    },
    displayDesc: {
      pt: 'Trilha de Pesquisa — Registro de artigos',
      en: 'Research Track — Abstract registration',
    },
  },
  full: {
    title: {
      pt: '{A} — Submissão de artigos completos',
      en: '{A} — Full paper submission',
    },
    desc: {
      pt: 'Prazo para submissão dos artigos completos na Trilha de Pesquisa do {A}.',
      en: 'Full paper submission deadline for the {A} Research Track.',
    },
    displayDesc: {
      pt: 'Trilha de Pesquisa — Submissão de artigos completos',
      en: 'Research Track — Full paper submission',
    },
  },
  notification: {
    title: {
      pt: '{A} — Notificação de aceite',
      en: '{A} — Acceptance notification',
    },
    desc: {
      pt: 'Divulgação dos resultados da avaliação dos artigos do {A}.',
      en: 'Release of the review results for {A} papers.',
    },
    displayDesc: {
      pt: 'Notificação de aceite',
      en: 'Acceptance notification',
    },
  },
  camera: {
    title: {
      pt: '{A} — Versão camera-ready',
      en: '{A} — Camera-ready version',
    },
    desc: {
      pt: 'Prazo para envio da versão final dos artigos aceitos no {A}.',
      en: 'Deadline to submit the final version of accepted {A} papers.',
    },
    displayDesc: {
      pt: 'Versão camera-ready',
      en: 'Camera-ready version',
    },
  },
};

function fill(value: Localized, acronym: string): Localized {
  return {
    pt: value.pt.replaceAll('{A}', acronym),
    en: value.en.replaceAll('{A}', acronym),
  };
}

function event(
  symposium: SymposiumId,
  acronym: string,
  kind: AgendaKind,
  date: string | null = null,
): AgendaEvent {
  const tpl = TEMPLATES[kind];
  return {
    symposium,
    kind,
    date,
    title: fill(tpl.title, acronym),
    description: fill(tpl.desc, acronym),
    displayDesc: tpl.displayDesc,
    url: '#agenda',
  };
}

/** Key dates per symposium, in program order. Dates are still to be
 *  announced — every entry currently renders as "a definir". */
export const AGENDA: Record<SymposiumId, AgendaEvent[]> = {
  sbes: [
    event('sbes', 'SBES', 'abstract', '2027-04-09'),
    event('sbes', 'SBES', 'full', '2027-04-16'),
    event('sbes', 'SBES', 'notification', '2027-06-24'),
    event('sbes', 'SBES', 'camera', '2027-07-08'),
  ],
  sblp: [
    event('sblp', 'SBLP', 'full', '2027-05-19'),
    event('sblp', 'SBLP', 'notification', '2027-07-07'),
    event('sblp', 'SBLP', 'camera', '2027-08-02'),
  ],
  sbcars: [
    event('sbcars', 'SBCARS', 'abstract'),
    event('sbcars', 'SBCARS', 'full'),
    event('sbcars', 'SBCARS', 'notification'),
    event('sbcars', 'SBCARS', 'camera'),
  ],
  sast: [
    event('sast', 'SAST', 'abstract'),
    event('sast', 'SAST', 'full'),
    event('sast', 'SAST', 'notification'),
    event('sast', 'SAST', 'camera'),
  ],
};

const DATE_FORMATTERS: Record<Lang, Intl.DateTimeFormat> = {
  pt: new Intl.DateTimeFormat('pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }),
  en: new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }),
};

/** "8 de março de 2027" / "March 8, 2027" from an ISO date. */
export function formatAgendaDate(iso: string, lang: Lang): string {
  return DATE_FORMATTERS[lang].format(new Date(iso));
}

/** Formats a single ISO date or an inclusive ISO date range. */
export function formatAgendaDateRange(startIso: string, endIso: string | undefined, lang: Lang): string {
  if (!endIso) return formatAgendaDate(startIso, lang);
  const start = new Date(startIso);
  const end = new Date(endIso);
  if (
    start.getUTCFullYear() === end.getUTCFullYear() &&
    start.getUTCMonth() === end.getUTCMonth()
  ) {
    const startDay = start.getUTCDate();
    const endDay = end.getUTCDate();
    if (lang === 'pt') {
      const monthYear = new Intl.DateTimeFormat('pt-BR', {
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC',
      }).format(end);
      return `${startDay} a ${endDay} de ${monthYear}`;
    }
    const month = new Intl.DateTimeFormat('en-US', { month: 'long', timeZone: 'UTC' }).format(end);
    return `${month} ${startDay}–${endDay}, ${end.getUTCFullYear()}`;
  }
  const sep = lang === 'pt' ? ' a ' : ' – ';
  return `${formatAgendaDate(startIso, lang)}${sep}${formatAgendaDate(endIso, lang)}`;
}
