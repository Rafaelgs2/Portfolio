// Textos do estudo de caso do Portal da Turma SI (/projetos/portal-turma-si).
// Os links de demo e código vêm da carta do projeto em `projects.ts`
// (`live` e `github`): preencha lá e os botões aparecem na carta e na página.
//
// As capturas são do modo demonstração, com dados fictícios e nomes escondidos.

type Item = { title: string; text: string };

export type CaseStudy = {
  metaTitle: string;
  metaDescription: string;
  back: string;
  type: string;
  lead: string;
  demoHint: string;
  code: string;
  mainAlt: string;
  mainCaption: string;
  summary: { problem: Item; solution: Item; role: Item };
  disclaimer: string;
  featuresTitle: string;
  features: Item[];
  shots: { src: string; alt: string; caption: string; phone?: boolean }[];
  underTitle: string;
  diagram: { alt: string; browser: string; site: string; backend: string; mail: string; caption: string };
  problemLabel: string;
  decisionLabel: string;
  whyLabel: string;
  decisions: { title: string; problem: string; decision: string; why: string }[];
  stackTitle: string;
  qualityTitle: string;
  quality: string[];
  learnedTitle: string;
  learned: string[];
  nextTitle: string;
  next: string[];
};

export const CASE_PATH = "/projetos/portal-turma-si";

export const CASE_STACK = [
  "React 19",
  "TypeScript",
  "Vite",
  "Tailwind CSS 4",
  "shadcn/ui",
  "TanStack Query",
  "React Router",
  "Supabase",
  "PostgreSQL",
  "Auth (Google)",
  "Edge Functions",
  "n8n",
  "Web Push",
  "Vercel",
  "GitHub Actions",
  "Vitest",
  "pgTAP",
];

const IMG = "/projects/portal-turma-si";

export const casePortal: Record<"pt" | "en", CaseStudy> = {
  pt: {
    metaTitle: "Portal da Turma SI | Estudo de caso | Rafael Silva",
    metaDescription:
      "Um site que junta os prazos da turma num lugar só e avisa antes de vencer. Problema, decisões técnicas, segurança e testes.",
    back: "← Projetos",
    type: "Estudo de caso",
    lead: "Um site que junta os prazos da turma num lugar só e avisa antes de vencer.",
    demoHint: "A demo é aberta e usa dados fictícios. Dá para entrar como estudante ou como admin.",
    code: "GitHub ↗",
    mainAlt:
      "Tela de prazos: contadores de atrasados, de hoje e a fazer, e o prazo atrasado em destaque, seguido das listas de hoje e dos próximos 7 dias",
    mainCaption: "Prazos separados por urgência. Modo demonstração, com dados fictícios.",
    summary: {
      problem: {
        title: "Problema",
        text: "Dar à turma um único lugar para ver o que vence e ser avisada antes.",
      },
      solution: {
        title: "Solução",
        text: "Um portal web com a lista de prazos, calendário e avisos por email e no celular. No portal da turma, só entram os emails cadastrados.",
      },
      role: {
        title: "Meu papel",
        text: "Fiz o projeto sozinho, impulsionado por IA, com testes automatizados.",
      },
    },
    disclaimer: "É um projeto para uma turma de Sistemas de Informação, não um sistema oficial da universidade.",
    featuresTitle: "O que dá para fazer",
    features: [
      { title: "Saber o que é urgente", text: "Os prazos aparecem separados por urgência." },
      { title: "Controlar o que já fez", text: "Cada pessoa marca o que entregou." },
      {
        title: "Ver no próprio calendário",
        text: "Há um calendário no site e um link pessoal para o Google Agenda, que pode ser revogado.",
      },
      {
        title: "Ser avisado antes",
        text: "Email e notificação no celular 30, 5, 3 e 1 dia antes, e no dia.",
      },
      { title: "Planejar a semana", text: "Um resumo semanal chega por email." },
      { title: "Ajudar a completar a lista", text: "Alunos sugerem prazos, e o admin aprova." },
      {
        title: "Achar e compartilhar",
        text: "Há links de materiais por disciplina e envio pelo WhatsApp.",
      },
      { title: "Abrir como aplicativo", text: "O site pode ser instalado na tela inicial." },
      {
        title: "Administrar a turma",
        text: "O admin cuida de prazos, sugestões, disciplinas e membros, com importação em lista.",
      },
    ],
    shots: [
      {
        src: `${IMG}/celular-prazos.png`,
        alt: "Tela de prazos no celular, com o menu na parte de baixo",
        caption: "Prazos no celular",
        phone: true,
      },
      {
        src: `${IMG}/celular-calendario.png`,
        alt: "Calendário no celular, com um ponto colorido nos dias que têm prazo",
        caption: "Calendário no celular",
        phone: true,
      },
      {
        src: `${IMG}/sugestoes.png`,
        alt: "Área de admin com duas sugestões de prazo e os botões Aprovar, Recusar e Corrigir",
        caption: "Admin: sugestões esperando aprovação",
      },
    ],
    underTitle: "Por baixo dos panos",
    diagram: {
      alt: "Diagrama: o navegador acessa o site na Vercel e o Supabase. O n8n acessa o Supabase e envia emails pelo Gmail.",
      browser: "Navegador",
      site: "Vercel (site)",
      backend: "Supabase",
      mail: "Gmail",
      caption:
        "O Supabase cuida do login, do banco e das Edge Functions. O n8n agenda os envios, e as notificações no celular saem por uma Edge Function chamada por ele.",
    },
    problemLabel: "Problema",
    decisionLabel: "Decisão",
    whyLabel: "Por quê",
    decisions: [
      {
        title: "Permissões",
        problem: "Esconder botões não impede alguém de chamar o banco direto.",
        decision: "Aplicar as regras no Postgres com Row Level Security.",
        why: "A regra vale mesmo fora da interface.",
      },
      {
        title: "Acesso da automação",
        problem: "O n8n precisa ler dados para enviar emails.",
        decision: "Ele conecta com um usuário próprio, que só executa funções específicas.",
        why: "Se essa credencial vazar, ela não dá acesso livre às tabelas.",
      },
      {
        title: "Avisos sem repetição",
        problem: "Um envio pode falhar no meio ou rodar duas vezes.",
        decision:
          "O aviso é reservado antes de sair e confirmado depois. Sem confirmação em 30 minutos, volta para a fila.",
        why: "Isso evita duplicados em execuções repetidas e recupera falhas.",
      },
      {
        title: "Backup",
        problem: "O plano gratuito do Supabase não oferece backup para baixar.",
        decision: "O n8n gera um backup toda semana e envia ao admin.",
        why: "Os dados podem ser restaurados sem pagar por outro plano.",
      },
    ],
    stackTitle: "Stack",
    qualityTitle: "Segurança e qualidade",
    quality: [
      "Login com Google, com acesso restrito aos emails cadastrados.",
      "O link do calendário é pessoal, pode ser revogado e fica fora do backup.",
      "Datas calculadas no fuso de São Paulo.",
      "94 verificações de banco com pgTAP, além de testes do app, dos emails e das funções.",
      "O CI no GitHub Actions roda lint, testes, build e testes do banco.",
      "Modo demonstração: sem as chaves do Supabase, o app usa dados falsos no navegador.",
      "Infraestrutura sem custo adicional: planos gratuitos e um n8n que já existia.",
    ],
    learnedTitle: "O que aprendi",
    learned: [
      "Permissão precisa estar no banco (Row Level Security), não só escondida na tela.",
      "Aviso automático precisa lidar com falha: reservar antes de enviar evita duplicar e permite reenviar.",
      "Datas e horários dão problema sem um fuso definido. Usei o de São Paulo em todo o projeto.",
      "Plano gratuito tem limites que mudam o projeto: sem backup para baixar, criei um backup semanal por email.",
      "Testar as regras do banco (pgTAP) e rodar tudo no CI dá segurança para mudar o código.",
    ],
    nextTitle: "Próximos passos",
    next: ["Revisar o histórico do repositório e decidir se o torno público."],
  },
  en: {
    metaTitle: "Portal da Turma SI | Case study | Rafael Silva",
    metaDescription:
      "A website that gathers a class's deadlines in one place and warns before they are due. Problem, technical decisions, security and tests.",
    back: "← Projects",
    type: "Case study",
    lead: "A website that gathers a class's deadlines in one place and warns people before they are due.",
    demoHint: "The demo is open and uses fictional data. Sign in as a student or as an admin. It is in Portuguese.",
    code: "GitHub ↗",
    mainAlt:
      "Deadlines screen: counters for overdue, today and to do, and the overdue item highlighted, followed by lists for today and the next 7 days",
    mainCaption: "Deadlines grouped by urgency. Demo mode, with fictional data. The app is in Portuguese.",
    summary: {
      problem: {
        title: "Problem",
        text: "Give the class a single place to see what is due and to be warned ahead of time.",
      },
      solution: {
        title: "Solution",
        text: "A web portal with the deadline list, a calendar, and email and phone alerts. On the class portal, only registered emails can get in.",
      },
      role: {
        title: "My role",
        text: "I built the project on my own, powered by AI, with automated tests.",
      },
    },
    disclaimer: "It is a project for an Information Systems class, not an official university system.",
    featuresTitle: "What you can do",
    features: [
      { title: "Know what is urgent", text: "Deadlines are grouped by urgency." },
      { title: "Track what is done", text: "Each person marks what they have handed in." },
      {
        title: "See it in your own calendar",
        text: "There is a calendar on the site and a personal Google Calendar link that can be revoked.",
      },
      {
        title: "Be warned ahead",
        text: "Email and phone notifications 30, 5, 3 and 1 day before, and on the day.",
      },
      { title: "Plan the week", text: "A weekly summary arrives by email." },
      { title: "Help complete the list", text: "Students suggest deadlines, and the admin approves them." },
      { title: "Find and share", text: "There are material links per subject and sharing through WhatsApp." },
      { title: "Open it like an app", text: "The site can be installed on the home screen." },
      {
        title: "Run the class",
        text: "The admin manages deadlines, suggestions, subjects and members, with bulk import.",
      },
    ],
    shots: [
      {
        src: `${IMG}/celular-prazos.png`,
        alt: "Deadlines screen on a phone, with the menu at the bottom",
        caption: "Deadlines on a phone",
        phone: true,
      },
      {
        src: `${IMG}/celular-calendario.png`,
        alt: "Calendar on a phone, with a colored dot on days that have a deadline",
        caption: "Calendar on a phone",
        phone: true,
      },
      {
        src: `${IMG}/sugestoes.png`,
        alt: "Admin area with two suggested deadlines and buttons to approve, reject or edit",
        caption: "Admin: suggestions waiting for approval",
      },
    ],
    underTitle: "Under the hood",
    diagram: {
      alt: "Diagram: the browser reaches the site on Vercel and Supabase. n8n reaches Supabase and sends email through Gmail.",
      browser: "Browser",
      site: "Vercel (site)",
      backend: "Supabase",
      mail: "Gmail",
      caption:
        "Supabase handles sign-in, the database and Edge Functions. n8n schedules the sending, and phone notifications go out through an Edge Function that it calls.",
    },
    problemLabel: "Problem",
    decisionLabel: "Decision",
    whyLabel: "Why",
    decisions: [
      {
        title: "Permissions",
        problem: "Hiding buttons does not stop someone from calling the database directly.",
        decision: "Enforce the rules in Postgres with Row Level Security.",
        why: "The rule holds even outside the interface.",
      },
      {
        title: "Automation access",
        problem: "n8n needs to read data to send emails.",
        decision: "It connects with its own database user, which can only run specific functions.",
        why: "If that credential leaks, it does not give free access to the tables.",
      },
      {
        title: "Alerts without repeats",
        problem: "A send can fail halfway or run twice.",
        decision:
          "Each alert is claimed before it goes out and confirmed afterwards. With no confirmation in 30 minutes, it returns to the queue.",
        why: "This avoids duplicates across repeated runs and recovers from failures.",
      },
      {
        title: "Backup",
        problem: "Supabase's free plan has no downloadable backup.",
        decision: "n8n generates a backup every week and emails it to the admin.",
        why: "Data can be restored without paying for another plan.",
      },
    ],
    stackTitle: "Stack",
    qualityTitle: "Security and quality",
    quality: [
      "Google sign-in, restricted to registered emails.",
      "The calendar link is personal, can be revoked and is left out of the backup.",
      "Dates are calculated in the São Paulo time zone.",
      "94 database checks with pgTAP, plus tests for the app, the emails and the functions.",
      "CI on GitHub Actions runs lint, tests, build and database tests.",
      "Demo mode: without the Supabase keys, the app uses fake data in the browser.",
      "No added infrastructure cost: free plans and an n8n instance that already existed.",
    ],
    learnedTitle: "What I learned",
    learned: [
      "Permissions have to live in the database (Row Level Security), not just be hidden on screen.",
      "Automatic alerts have to handle failure: claiming before sending avoids duplicates and allows resending.",
      "Dates and times cause trouble without a defined time zone. I used São Paulo's across the whole project.",
      "Free plans have limits that shape the project: with no downloadable backup, I built a weekly one by email.",
      "Testing database rules (pgTAP) and running everything in CI makes it safer to change the code.",
    ],
    nextTitle: "Next steps",
    next: ["Review the repository history and decide whether to make it public."],
  },
};
