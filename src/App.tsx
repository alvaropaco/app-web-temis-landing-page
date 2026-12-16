import { useEffect, useState, type ReactNode } from "react";
import ProductDemo from "./ProductDemo";

const paths = {
  download: (
    <>
      <path d="M12 3v12m-4-4 4 4 4-4M4 16v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4" />
    </>
  ),
  arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
  out: <path d="M6 18 18 6M8 6h10v10" />,
  play: <path d="m9 5 11 7-11 7z" />,
  chat: <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l1.6-3.2A7.5 7.5 0 1 1 20 11.5Z" />,
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="5.5" />
      <path d="m15 15 5 5" />
    </>
  ),
  shield: <path d="m12 3 7 3v5c0 5-4 8-7 10-3-2-7-5-7-10V6l7-3Zm-3 9 2 2 4-4" />,
  spark: <path d="M12 2c0 6-4 10-10 10 6 0 10 4 10 10 0-6 4-10 10-10-6 0-10-4-10-10Z" />,
  plus: <path d="M12 5v14M5 12h14" />,
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  close: <path d="m6 6 12 12M6 18 18 6" />,
  case: (
    <>
      <rect x="4" y="7" width="16" height="13" rx="2" />
      <path d="M8 7V4h8v3M4 12h16" />
    </>
  ),
  doc: <path d="M6 3h8l4 4v14H6V3Zm7 0v5h5M9 12h6m-6 4h6" />,
  check: <path d="m5 12 4 4L19 6" />,
  apple: (
    <path
      fill="currentColor"
      stroke="none"
      d="M17.8 12.2c0-2.4 2-3.6 2.1-3.7-1.2-1.8-3-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.2 1-4.1 2.4-1.7 3-.4 7.5 1.2 9.9.8 1.2 1.7 2.4 3 2.4s1.7-.8 3.4-.8c1.6 0 2 .8 3.4.8s2.2-1.2 3-2.3c.9-1.4 1.3-2.7 1.3-2.8-.1 0-2.3-.9-2.3-3.9Zm-2.7-7.4c.7-.8 1.2-1.9 1-3-.9 0-2.1.6-2.8 1.4-.6.7-1.2 1.8-1.1 2.9 1 .1 2.2-.5 2.9-1.3Z"
    />
  ),
  windows: (
    <path
      fill="currentColor"
      stroke="none"
      d="M3 3h8.4v8.4H3zM12.6 3H21v8.4h-8.4zM3 12.6h8.4V21H3zM12.6 12.6H21V21h-8.4z"
    />
  ),
};

type IconName = keyof typeof paths;
function Icon({ name, className = "size-5" }: { name: IconName; className?: string }) {
  return (
    <svg
      className={`${className} shrink-0`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

const release = "https://temis-chat-releases.temischat.com/temischat/latest/";
const contact = "mailto:contato@temischat.com";
const container = "mx-auto w-full max-w-[1360px] px-6 sm:px-10 lg:px-16 xl:px-20";
const primary =
  "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#263e5c]";
const secondary =
  "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full border border-line bg-white/80 px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-sand";
const nav = [
  ["Demonstração", "#demonstracao"],
  ["Recursos", "#recursos"],
  ["Como funciona", "#como-funciona"],
  ["Segurança", "#seguranca"],
];

function Brand() {
  const [failed, setFailed] = useState(false);
  return (
    <a
      href="#inicio"
      className="inline-flex min-h-11 w-fit items-center gap-2.5 text-[26px] font-bold tracking-[-0.06em] text-ink"
      aria-label="TemisChat — início"
    >
      <span className="grid size-10 place-items-center">
        {failed ? (
          <Icon name="spark" className="size-5" />
        ) : (
          <img
            src="./assets/temischat-mark.svg"
            alt=""
            className="size-10 grayscale brightness-[.55]"
            onError={() => setFailed(true)}
          />
        )}
      </span>
      Temis<span className="-ml-2.5 font-semibold">Chat</span>
    </a>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-2.5 text-sm font-semibold tracking-[.13em] text-bronze uppercase">
      <span className="h-px w-5 bg-[#a4814c]" />
      {children}
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="relative z-10 border-b border-line bg-paper text-ink">
      <div className={`${container} flex min-h-[82px] items-center justify-between gap-4`}>
        <Brand />
        <nav aria-label="Navegação principal" className="hidden items-center gap-8 lg:flex">
          {nav.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="inline-flex min-h-11 items-center text-sm font-medium text-muted hover:text-ink hover:underline"
            >
              {label}
            </a>
          ))}
        </nav>
        <a className={`${primary} hidden lg:inline-flex`} href="#download" data-track="download_cta" data-track-location="header">
          <Icon name="download" className="size-4" />
          Baixar o app
        </a>
        <button
          type="button"
          className="grid size-11 place-items-center rounded-lg border border-line lg:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
      </div>
      <nav
        id="menu-mobile"
        aria-label="Navegação móvel"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-line bg-paper px-6 py-4 shadow-md lg:hidden"
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setOpen(false);
            document.querySelector<HTMLButtonElement>('[aria-controls="menu-mobile"]')?.focus();
          }
        }}
      >
        {[...nav, ["Baixar o app", "#download"]].map(([label, href]) => (
          <a
            key={href}
            href={href}
            onClick={() => {
              setOpen(false);
              document.getElementById(href.slice(1))?.focus({ preventScroll: true });
            }}
            data-track={href === "#download" ? "download_cta" : undefined}
            data-track-location="header"
            className="flex min-h-11 items-center font-medium hover:underline"
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}

function Contours({ className }: { className: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 620 510"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
    >
      {Array.from({ length: 16 }, (_, i) => (
        <ellipse
          key={i}
          cx="455"
          cy="269"
          rx={134 + i * 13}
          ry={68 + i * 12}
          transform="rotate(-34 455 269)"
          stroke="currentColor"
          strokeWidth=".75"
        />
      ))}
      <path
        d="M37 77h14m-7-7v14m522 355h14m-7-7v14M542 57h14m-7-7v14M54 467h14m-7-7v14"
        stroke="currentColor"
      />
    </svg>
  );
}

function Silk() {
  return (
    <svg
      className="silk"
      viewBox="0 0 1440 620"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="thread">
          <stop stopColor="#a06b24" />
          <stop offset=".19" stopColor="#d4ac65" />
          <stop offset=".5" stopColor="#fae4bb" />
          <stop offset=".82" stopColor="#d4ac65" />
          <stop offset="1" stopColor="#a06b24" />
        </linearGradient>
      </defs>
      {Array.from({ length: 56 }, (_, i) => (
        <path
          key={i}
          stroke="url(#thread)"
          opacity={0.38 + i * 0.005}
          strokeWidth=".78"
          style={{ animationDelay: `${-i * 0.06}s` }}
          d={`M-30 ${75 + i * 5} C180 ${140 + i * 7},225 ${500 - i * 3},540 ${436 + i * 3} S1010 ${500 + i * 3},1190 ${344 - i * 1.5} S1370 ${95 + i * 6},1480 ${85 + i * 4}`}
        />
      ))}
    </svg>
  );
}

const steps = [
  ["Faça uma pergunta", "Conte ao Temis o que você quer entender ou organizar."],
  ["Consulte o processo", "Se tiver o número CNJ, confira os dados disponíveis."],
  [
    "Revise antes de usar",
    "Confira as informações e verifique as fontes quando forem apresentadas.",
  ],
];

const installerAssets: Record<string, string> = {
  "TemisChat_aarch64.dmg": "aarch64-dmg",
  "TemisChat_x64.dmg": "x64-dmg",
  "TemisChat_x64-setup.exe": "x64-setup-exe",
  "TemisChat_x64_en-US.msi": "x64-msi",
};

const downloads: {
  icon: IconName;
  title: string;
  description: string;
  file: string;
  label: string;
  other?: string;
  otherLabel?: string;
}[] = [
  {
    icon: "apple",
    title: "Mac",
    description: "Para macOS 12.3 ou mais recente.",
    file: "TemisChat_aarch64.dmg",
    label: "Baixar para Mac com chip Apple",
    other: "TemisChat_x64.dmg",
    otherLabel: "Tenho um Mac com Intel",
  },
  {
    icon: "windows",
    title: "Windows",
    description: "Para Windows 10 ou mais recente (64 bits).",
    file: "TemisChat_x64-setup.exe",
    label: "Baixar para Windows",
    other: "TemisChat_x64_en-US.msi",
    otherLabel: "Instalador alternativo para Windows (.msi)",
  },
];

const questions = [
  [
    "Para quem é o TemisChat?",
    "Para profissionais do Direito que querem apoio para organizar perguntas, explorar questões jurídicas e consultar processos.",
  ],
  [
    "O TemisChat escreve peças jurídicas?",
    "Sim. Você pode preparar, revisar e exportar minutas. Confira os fatos e fundamentos antes de usar o texto.",
  ],
  [
    "Preciso de conta para usar o aplicativo?",
    "Sim. Depois de baixar, abra o aplicativo e entre com sua conta ou crie uma ali mesmo.",
  ],
  [
    "Quanto custa usar o TemisChat?",
    "Baixar o aplicativo não gera cobrança. Fale com a equipe para conhecer as condições de uso da versão beta.",
  ],
];

const platformFeatures = [
  [
    "Chat e pesquisa jurídica",
    "Faça perguntas de qualquer tela do app. Pesquise legislação e jurisprudência, confira as referências disponíveis e peça uma análise com os documentos do caso ou com trechos de um PDF."
  ],
  [
    "Consulta e acompanhamento processual",
    "Busque pelo número CNJ, consulte fontes públicas disponíveis e, quando autorizado, acesse o portal do tribunal pelo Chrome. Veja partes e movimentações e programe novas consultas."
  ],
  [
    "Casos, pessoas e documentos",
    "Organize clientes, partes, processos e arquivos em cada caso. Vincule a parte representada, registre providências e retome a conversa com o contexto do caso."
  ],
  [
    "Prazos e agenda",
    "Cadastre prazos ou revise as datas sugeridas a partir dos atos disponíveis. Confira o ato original, valide a data, indique quem é responsável e acompanhe os compromissos na agenda."
  ],
  [
    "Minutas e peças jurídicas",
    "Use o contexto do caso para preparar rascunhos de peças no chat. Revise o texto e salve, copie ou exporte a minuta em Word para continuar a edição."
  ],
  [
    "Advogado do Diabo",
    "Explore possíveis contrapontos antes de fechar uma tese. Peça ao Temis que aponte fragilidades, questões de prova e argumentos que a outra parte pode levantar."
  ],
  [
    "Reuniões com transcrição",
    "Acompanhe a transcrição durante a chamada e consulte o registro depois. A transcrição fica no computador. Se quiser preparar uma ata, escolha enviar o texto para gerar um rascunho."
  ],
  [
    "Assistente discreto",
    "Abra o Temis por um atalho e consulte o assistente em uma janela compacta enquanto trabalha em outro aplicativo."
  ],
  [
    "Memória do escritório",
    "Reúna modelos, documentos e orientações internas. Use esse acervo e as informações do caso como referência ao conversar com o Temis."
  ],
  [
    "Assinaturas",
    "Organize pedidos de assinatura e acompanhe o andamento de cada documento. Use um certificado digital nos fluxos compatíveis."
  ],
  [
    "E-mail, calendário e tarefas agendadas",
    "Conecte e-mail e calendário quando disponíveis para sua conta. Programe consultas recorrentes e revise as solicitações de aprovação antes de autorizar ações externas."
  ],
  [
    "Controle pelo celular",
    "Vincule o celular ao computador para conversar com o Temis, acompanhar tarefas e aprovar ou interromper ações enquanto o aplicativo estiver conectado."
  ],
  [
    "Notas e histórico",
    "Fixe post-its com lembretes, retome conversas recentes e acompanhe a atividade do escritório em um só lugar."
  ]
];

export default function App() {
  useEffect(() => {
    window.dispatchEvent(new Event("temis:landing-ready"));
    const fragment = window.location.hash.slice(1);
    if (fragment) document.getElementById(fragment)?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-20 focus:rounded focus:bg-white focus:p-3"
      >
        Ir para o conteúdo
      </a>
      <div id="inicio">
        <Header />
      </div>
      <main id="conteudo" tabIndex={-1}>
        <section
          className="relative isolate overflow-hidden bg-paper text-ink"
          aria-labelledby="hero-title"
        >
          <Silk />
          <div className="mx-auto px-4 pt-12 text-center md:pt-16">
            <h1
              id="hero-title"
              className="font-display text-[clamp(3.8rem,7.6vw,7.6rem)] leading-[1.02] tracking-[-.042em]"
            >
              Seu copiloto jurídico <em className="whitespace-nowrap text-[#a67837]">com IA.</em>
            </h1>
            <p className="mx-auto mt-5 max-w-[620px] text-[17px] leading-[1.55] text-muted md:text-[19px]">
              Consulte processos, explore argumentos e prepare suas audiências em uma conversa com o
              TemisChat.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a href="#download" className={`${primary} min-h-[52px] text-[15px]`} data-track="download_cta" data-track-location="hero">
                Comece a usar agora mesmo! <Icon name="arrow" className="size-[18px]" />
              </a>
              <a
                href="#demonstracao"
                onClick={() => window.dispatchEvent(new Event("temis-tour"))}
                className={`${secondary} min-h-[52px] text-[15px]`}
              >
                <Icon name="play" className="size-[18px] fill-current" />
                Ver demonstração
              </a>
            </div>
          </div>
          <ProductDemo />
        </section>
        <section id="recursos" tabIndex={-1} className={`${container} py-16 lg:py-24`}>
          <div id="plataforma"><Eyebrow>Recursos</Eyebrow></div>
          <div className="mt-7 grid gap-8 md:grid-cols-3">
            {(
              [
                [
                  "chat",
                  "Pergunte ao Temis",
                  "Comece com uma dúvida concreta. Peça uma segunda leitura ou aprofunde um ponto da resposta.",
                ],
                [
                  "search",
                  "Consulte pelo CNJ",
                  "Use o número do processo para conferir as partes, o tribunal e as movimentações disponíveis.",
                ],
                [
                  "case",
                  "Retome a análise",
                  "Volte à conversa com o último processo consultado à vista, sem precisar procurar o número de novo.",
                ],
              ] as const
            ).map(([icon, title, text]) => (
              <article key={title} className="border-t border-line pt-6">
                <Icon name={icon} className="size-7 text-bronze" />
                <h2 className="mt-4 font-display text-4xl">{title}</h2>
                <p className="mt-2 max-w-sm leading-relaxed text-muted">{text}</p>
              </article>
            ))}
          </div>
          <details className="mt-8 border-y border-line">
            <summary className="min-h-11 cursor-pointer py-3 font-semibold">
              Ver todos os recursos
            </summary>
            <div className="grid gap-6 pb-6 pt-3 md:grid-cols-3">
              {platformFeatures.map(([title, description]) => (
                <article key={title}>
                  <h3 className="font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
                </article>
              ))}
            </div>
            <p className="pb-5 text-sm text-muted">
              Alguns recursos dependem das permissões da sua conta, dos serviços conectados e das fontes disponíveis.
            </p>
          </details>
        </section>

        <section id="como-funciona" tabIndex={-1} className="border-y border-line bg-sand">
          <div
            className={`${container} grid gap-9 py-16 md:grid-cols-[.85fr_1.15fr] lg:gap-20 lg:py-20`}
          >
            <div>
              <Eyebrow>Como funciona</Eyebrow>
              <h2 className="mt-4 max-w-md font-display text-[clamp(2.55rem,4.3vw,3.9rem)] leading-[1.04] tracking-[-.05em]">
                Da pergunta à sua análise.
              </h2>
              <p className="mt-4 max-w-sm text-base leading-relaxed text-muted">
                Use o TemisChat para explorar uma questão jurídica e reunir as informações que você
                precisa conferir.
              </p>
            </div>
            <ol className="divide-y divide-line border-y border-line">
              {steps.map(([title, description], i) => (
                <li key={title} className="flex items-start gap-4 py-5">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line bg-paper text-sm font-semibold text-bronze">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="seguranca" tabIndex={-1} className={`${container} py-16 lg:py-20`}>
          <div className="relative isolate overflow-hidden rounded-3xl bg-ink px-6 py-10 text-white sm:px-12 sm:py-14">
            <Contours className="pointer-events-none absolute inset-y-0 right-0 -z-10 h-full w-full max-w-xl text-gold/25" />
            <span className="inline-flex items-center gap-2 text-sm font-semibold tracking-[.13em] text-gold uppercase">
              <Icon name="shield" className="size-[18px]" />
              Segurança e responsabilidade
            </span>
            <h2 className="mt-4 max-w-2xl font-display text-[clamp(2.5rem,4.2vw,3.8rem)] leading-[1.04] tracking-[-.04em]">
              A IA apoia. Você decide.
            </h2>
            <p className="mt-4 max-w-[540px] text-base leading-relaxed text-[#e2e8f1]">
              O TemisChat não substitui a avaliação profissional. Antes de usar uma resposta,
              confirme os dados do processo e confira as referências disponíveis.
            </p>
            <a
              href="./seguranca.html"
              data-track="security_click"
              data-track-location="security_panel"
              className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-gold underline underline-offset-4"
            >
              Saiba mais sobre segurança e privacidade <Icon name="out" className="size-4" />
            </a>
          </div>
        </section>

        <section id="download" tabIndex={-1} className="border-y border-line bg-sand">
          <div className={`${container} py-16 lg:py-20`}>
            <Eyebrow>TemisChat no seu computador</Eyebrow>
            <h2 className="mt-4 font-display text-[clamp(2.55rem,4.3vw,3.9rem)] leading-[1.04] tracking-[-.05em]">
              Comece a usar agora mesmo!
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
              Baixe o TemisChat para o seu computador. Abra o aplicativo e entre ou crie uma conta
              para começar.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {downloads.map(({ icon, title, description, file, label, other, otherLabel }) => (
                <article
                  key={title}
                  className="flex flex-col items-start rounded-2xl border border-line bg-white p-6"
                >
                  <div className="flex items-center gap-3">
                    <span className="grid size-11 place-items-center rounded-lg bg-sand">
                      <Icon name={icon} />
                    </span>
                    <h3 className="text-xl font-semibold">{title}</h3>
                  </div>
                  <p className="mt-4 mb-5 text-sm text-muted">{description}</p>
                  <a href={`${release}${file}`} className={primary} rel="nofollow"
                    data-asset={installerAssets[file]} data-track="app_download" data-track-location="download_section">
                    <Icon name="download" className="size-4" />
                    {label}
                  </a>
                  {other && (
                    <a
                      href={`${release}${other}`}
                      rel="nofollow"
                      data-asset={installerAssets[other]}
                      data-track="app_download"
                      data-track-location="download_section"
                      className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline underline-offset-4"
                    >
                      {otherLabel}
                      <Icon name="out" className="size-4" />
                    </a>
                  )}
                </article>
              ))}
            </div>
            <p className="mt-4 flex flex-wrap items-center gap-x-2 text-sm text-muted">
              Baixar o app não gera cobrança.{" "}
              <a
                href={contact}
                data-track="access_request"
                data-track-location="download_section"
                className="inline-flex min-h-11 items-center font-semibold text-ink underline underline-offset-4"
              >
                Consulte as condições da versão beta.
              </a>
            </p>
          </div>
        </section>

        <section
          aria-labelledby="faq-title"
          className={`${container} grid gap-6 py-16 md:grid-cols-[.7fr_1.3fr] lg:gap-12 lg:py-20`}
        >
          <div>
            <Eyebrow>Tire suas dúvidas</Eyebrow>
            <h2
              id="faq-title"
              className="mt-4 font-display text-[clamp(2.5rem,4.1vw,3.5rem)] leading-[1.05] tracking-[-.05em]"
            >
              Perguntas frequentes.
            </h2>
          </div>
          <div className="divide-y divide-line border-y border-line">
            {questions.map(([question, answer]) => (
              <details key={question} className="group">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-base font-semibold [&::-webkit-details-marker]:hidden">
                  {question}
                  <Icon name="plus" className="size-4 group-open:rotate-45" />
                </summary>
                <p className="pb-4 text-sm leading-relaxed text-muted">
                  {answer}{" "}
                  {question.startsWith("Quanto") && (
                    <a
                      href={contact}
                      className="inline-flex min-h-11 items-center font-semibold text-ink underline"
                    >
                      Entrar em contato
                    </a>
                  )}
                </p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <footer className="border-t border-line bg-sand">
        <div
          className={`${container} flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-7`}
        >
          <div>
            <Brand />
            <p className="mt-2 text-sm text-muted">© {new Date().getFullYear()} TemisChat</p>
          </div>
          <nav aria-label="Links do rodapé" className="flex flex-wrap gap-x-5">
            {[
              ["Guia", "./guia-copiloto-juridico.html", "guide_click"],
              ["Segurança", "./seguranca.html", "security_click"],
              ["Privacidade", "./privacidade.html", undefined],
              ["Termos de serviço", "./termos-de-servico.html", undefined],
              ["Versão do app", "./notas-de-versao.html", "release_notes_click"],
              ["Contato", contact, "contact_email"],
            ].map(([label, href, event]) => (
              <a
                key={label}
                href={href}
                data-track={event}
                data-track-location="footer"
                className="inline-flex min-h-11 items-center text-sm font-medium text-muted hover:underline"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </footer>
    </>
  );
}
