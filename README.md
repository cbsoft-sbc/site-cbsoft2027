# CBSOFT'27 — site

Site do Congresso Brasileiro de Software 2027 (Belo Horizonte, MG).
Aplicação **Vite + React + TypeScript**, com internacionalização PT/EN
(react-i18next) e conteúdo estruturado em `src/data/`.

## Requisitos

- Node 20+

## Scripts

```bash
npm install       # instala dependências
npm run dev       # servidor de desenvolvimento (http://localhost:5173/cbsoft27/)
npm run build     # type-check + build de produção em dist/
npm run preview   # serve o build de dist/
npm run lint      # ESLint
npm test          # Vitest (lib/calendar + smoke test da App)
```

## Estrutura

```
src/
  i18n/            configuração react-i18next + locales pt/en (namespace "common")
  styles/          tokens.css (design tokens + temas), base.css, components.css
  data/            conteúdo tipado: nav, symposia, agenda, cfp, registration,
                   committee, sponsors, keynotes, config
  lib/             calendar.ts (links "adicionar ao calendário"), localized.ts
  hooks/           useCountdown, useInView, useOnClickOutside, useLang
  components/
    layout/        Header, MobileMenu, LanguageSwitcher, Footer
    ui/            Button, Reveal, SectionHeading, DataTable, Wordmark
    sections/      Hero, Countdown, Agenda, SymposiumCarousel, AddToCalendar,
                   About, Symposia, CallForPapers, Keynotes, Registration,
                   Committee, Sponsorship
```

### Editar conteúdo

- **Textos de interface** (menus, botões, títulos de seção): `src/i18n/locales/{pt,en}/common.json`.
- **Datas, valores, simpósios, comitê**: arquivos em `src/data/`. Campos
  bilíngues usam o par `{ pt, en }` (`Localized` em `src/lib/localized.ts`).
- [**Créditos e licenças das imagens**](CREDITOS-IMAGENS.md).
- **Prazo do contador regressivo**: `COUNTDOWN_DEADLINE` em `src/data/config.ts`.

## Deploy

O site oficial fica em https://icei.pucminas.br/cbsoft27/, e o `base` padrão do
Vite é `/cbsoft27/`. Para outro caminho, defina `VITE_BASE` no build.

### cbsoft.sbc.org.br/2027/

Build com `VITE_BASE=/2027/` e envio de `dist/` por rsync (com a VPN ligada):

```bash
VITE_BASE=/2027/ npm run build
rsync -avzO --delete dist/ <usuario>@www2.sbc.org.br:/wwwsbc/cbsoft/public_html/2027/
```

O build gera o `.htaccess` do fallback de rotas do Apache.

### CI

`.github/workflows/ci.yml` roda lint, testes e build a cada push na `main` e
em cada pull request. Ele não publica o site.
