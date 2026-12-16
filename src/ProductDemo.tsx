import { useEffect, useState, useRef, useLayoutEffect } from "react";

const icons = {
  case: "M4 7h16v13H4zM8 7V4h8v3M4 12h16",
  chat: "M20 5H4v12h4v4l5-4h7z",
  audio: "M3 10v4m4-7v10m5-14v18m5-14v10m4-7v4",
  scales: "M12 3v17m-5 0h10M4 7h16M6 7l-3 7h6L6 7Zm12 0-3 7h6l-3-7Z",
  date: "M4 6h16v14H4zM4 10h16M8 3v5m8-5v5",
  note: "M5 4h14v10l-6 6H5zM13 20v-6h6M8 8h8m-8 4h3",
  sign: "m4 17 1-4L16 2l4 4L9 17l-5 1Zm11-14 4 4M4 22h16",
  people: "M15 8a3 3 0 1 0-6 0 3 3 0 0 0 6 0Zm-9 12v-2a6 6 0 0 1 12 0v2",
  spark: "M12 2c0 6-4 10-10 10 6 0 10 4 10 10 0-6 4-10 10-10-6 0-10-4-10-10Z",
  arrow: "M5 12h14m-5-5 5 5-5 5",
  close: "m6 6 12 12M6 18 18 6",
  play: "m9 5 11 7-11 7z",
  pause: "M9 5v14m6-14v14",
  reset: "M4 11a8 8 0 1 1 2 6M4 5v6h6",
};

function Glyph({ name, className = "size-4" }: { name: keyof typeof icons; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={`${className} shrink-0`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={icons[name]} />
    </svg>
  );
}

const views = [
  ["chat", "Chat jurídico"],
  ["case", "Meus casos"],
  ["audio", "Audiências"],
  ["scales", "Teste de tese"],
  ["date", "Agenda"],
  ["note", "Prazos"],
  ["people", "Clientes"],
  ["sign", "Assinaturas"],
  ["note", "Anotações"],
] as const;
const dialogue = [
  "Temis, o que preciso revisar antes da audiência de amanhã?",
  "No caso de rescisão contratual, há dois pontos centrais: a data da notificação e a multa prevista na cláusula 8ª.",
  "Qual é o ponto mais frágil da nossa tese?",
  "O envio da notificação está documentado, mas falta confirmar o recebimento. Confira o protocolo antes de sustentar que o prazo começou a correr.",
];
const hearings = [
  "A parte autora solicitou a devolução do sinal.",
  "A parte ré propôs o pagamento em duas parcelas.",
  "Não houve acordo. A proposta será avaliada por escrito.",
];
const cases = ["Rescisão contratual", "Revisão de aluguel", "Cobrança de honorários"];
const documents = ["Contrato de serviços", "Aditivo de locação", "Termo de quitação"];
const events: Record<number, string> = {
  5: "Conferência de documentos",
  11: "Reunião com a equipe",
  17: "Audiência de conciliação",
  22: "Revisão de contrato",
  29: "Retorno ao cliente",
};
const total = 15500;
function Chat({ time, finish }: { time: number; finish: () => void }) {
  const second = time >= 6200;
  const progress = second ? (time - 7200) / 4300 : (time - 550) / 3700;
  const history = useRef<HTMLDivElement>(null);
  const following = useRef(true);
  useLayoutEffect(() => {
    following.current = true;
  }, [second]);
  useLayoutEffect(() => {
    const box = history.current;
    if (box && following.current) box.scrollTop = box.scrollHeight;
  }, [time]);
  const writing = progress < 1;
  return (
    <div className="conversation">
      <div
        className="messages"
        ref={history}
        tabIndex={0}
        aria-label="Histórico da conversa"
        onScroll={(e) => {
          const box = e.currentTarget;
          following.current = box.scrollHeight - box.scrollTop - box.clientHeight < 24;
        }}
      >
        {[0, 1].slice(0, second ? 2 : 1).map((index) => {
          const amount = second && index === 0 ? 1 : progress;
          const answer = dialogue[index * 2 + 1];
          return (
            <div key={index} className="exchange">
              <div className="question">
                <p>{dialogue[index * 2]}</p>
                <span>AM</span>
              </div>
              <div className="answer">
                <img src="./assets/temischat-mark.svg" alt="" />
                <div>
                  <b>Temis</b>
                  <p aria-hidden="true">
                    {amount < 0 ? (
                      <i className="thinking">•••</i>
                    ) : (
                      answer.slice(0, Math.floor(answer.length * Math.min(amount, 1)))
                    )}
                    {amount >= 0 && amount < 1 && <i className="caret" />}
                  </p>
                  <span className="sr-only">{answer}</span>
                  {amount >= 1 && (
                    <small className="mt-3 flex items-center gap-2 text-bronze">
                      <Glyph name="note" />
                      {index ? "Notificação extrajudicial" : "Contrato de serviços · Cláusula 8ª"}
                    </small>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <button
        className="prompt"
        onClick={() => {
          following.current = true;
          finish();
        }}
      >
        {writing ? "Mostrar resposta completa" : second ? "Rever a conversa" : dialogue[2]}
        <span>
          <Glyph name={second && !writing ? "reset" : "arrow"} />
        </span>
      </button>
    </div>
  );
}

function Workspace({
  view,
  time,
  change,
}: {
  view: number;
  time: number;
  change: (id: number) => void;
}) {
  const [selected, setSelected] = useState(0);
  const [done, setDone] = useState<number[]>([]);
  const [search, setSearch] = useState("");
  const [summary, setSummary] = useState(true);
  const toggle = (n: number) =>
    setDone((old) => (old.includes(n) ? old.filter((v) => v !== n) : [...old, n]));
  switch (view) {
    case 1:
      return (
        <>
          <input
            className="searchbox"
            placeholder="Buscar um caso"
            aria-label="Buscar um caso"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {cases.map(
            (c, i) =>
              c.toLowerCase().includes(search.toLowerCase()) && (
                <details key={c} className="border-b border-line py-4" open={i === 0}>
                  <summary className="cursor-pointer font-bold">{c}</summary>
                  <p className="my-3">
                    {
                      [
                        "Audiência agendada. Confira a notificação de rescisão.",
                        "O novo índice de reajuste está em discussão.",
                        "O comprovante de pagamento foi juntado.",
                      ][i]
                    }
                  </p>
                  <button className="action" onClick={() => change([2, 3, 7][i])}>
                    {["Ver audiência", "Testar uma tese", "Ver assinaturas"][i]}
                  </button>
                </details>
              ),
          )}
          {!cases.some((c) => c.toLowerCase().includes(search.toLowerCase())) &&
            "Nenhum caso encontrado."}
        </>
      );
    case 2:
      return (
        <>
          <strong>Audiência de conciliação</strong>
          <div className="wave" aria-hidden="true">
            {Array.from({ length: 72 }, (_, i) => (
              <i
                key={i}
                style={{
                  height: `${12 + Math.abs(Math.sin(i * 5) * Math.cos(i / 6)) * 85}%`,
                  transform: `scaleY(${0.65 + 0.35 * Math.sin(time / 170 + i)})`,
                }}
              />
            ))}
          </div>
          {hearings.map((text, i) => (
            <p className="mb-2" key={text} style={{ opacity: time >= i * 2500 ? 1 : 0.45 }}>
              <b className="mr-3 text-bronze">0{i + 1}</b>
              {text}
            </p>
          ))}
          {summary ? (
            <div className="overlay">
              <button
                aria-label="Recolher resumo"
                className="float-right"
                onClick={() => setSummary(false)}
              >
                <Glyph name="close" />
              </button>
              <b>Resumo do Temis</b>
              <p className="mt-2">
                {time < 2500
                  ? "Pedido de devolução do sinal."
                  : time < 5000
                    ? "Proposta de devolução em duas parcelas."
                    : "Sem acordo. Próximo passo: avaliar a proposta de devolução em duas parcelas."}
              </p>
            </div>
          ) : (
            <button className="action" onClick={() => setSummary(true)}>
              Abrir resumo
            </button>
          )}
        </>
      );
    case 3:
      return (
        <>
          <label className="font-semibold">
            Escolha uma tese
            <select
              className="searchbox mt-3"
              value={selected}
              onChange={(e) => {
                setSelected(+e.target.value);
                setSummary(true);
              }}
            >
              <option value={0}>O reajuste não estava previsto.</option>
              <option value={1}>A rescisão foi comunicada a tempo.</option>
            </select>
          </label>
          <button onClick={() => setSummary(false)} className="action">
            Desafiar minha tese
          </button>
          {!summary && (
            <div className="overlay">
              <b>Possível argumento contrário</b>
              <p className="mt-2">
                {selected
                  ? "O comprovante de envio não demonstra quando a outra parte recebeu a comunicação."
                  : "A outra parte pode apontar um aditivo posterior que autorize o reajuste. Confira as versões assinadas."}
              </p>
            </div>
          )}
        </>
      );
    case 4:
      return (
        <>
          <b>Junho de 2027</b>
          <div className="calendar">
            {["D", "S", "T", "Q", "Q", "S", "S"].map((d, i) => (
              <b key={i}>{d}</b>
            ))}
            <i />
            <i />
            {Array.from({ length: 30 }, (_, i) => (
              <button
                key={i}
                aria-pressed={(selected || 17) === i + 1}
                className={events[i + 1] ? "event" : ""}
                onClick={() => setSelected(i + 1)}
              >
                {i + 1}
              </button>
            ))}
          </div>
          <p>
            {selected || 17} de junho · {events[selected || 17] || "Sem compromissos"}
          </p>
        </>
      );
    case 5:
      return (
        <>
          <b>{3 - done.length} tarefas pendentes</b>
          <progress className="my-5 block w-full accent-ink" max={3} value={done.length} />
          {["Conferir prazo na ata", "Validar data da notificação", "Revisar a proposta"].map(
            (task, i) => (
              <label key={task} className="flex gap-3 border-b border-line py-4">
                <input type="checkbox" checked={done.includes(i)} onChange={() => toggle(i)} />
                <span className={done.includes(i) ? "line-through" : ""}>{task}</span>
              </label>
            ),
          )}
        </>
      );
    case 6:
      return (
        <div className="grid gap-3 sm:grid-cols-3">
          {["Cliente A", "Cliente B", "Cliente C"].map((c, i) => (
            <button
              className="client"
              aria-pressed={selected === i}
              key={c}
              onClick={() => setSelected(i)}
            >
              <Glyph name="people" />
              {c}
            </button>
          ))}
          <div className="mt-4 sm:col-span-3">
            <p> Caso vinculado</p>
            <h3 className="my-3 text-xl font-bold">{cases[selected]}</h3>
            {documents[selected]}
          </div>
        </div>
      );
    case 7:
      return (
        <>
          <b>Documentos · {done.length + 1} de 3 concluídos</b>
          {documents.map((doc, i) => (
            <div
              key={doc}
              className="flex flex-wrap items-center justify-between gap-3 border-b border-line py-5"
            >
              {doc}
              {i === 2 || done.includes(i) ? (
                <strong className="text-emerald-800">Assinado</strong>
              ) : (
                <button className="action" onClick={() => toggle(i)}>
                  Simular assinatura
                </button>
              )}
            </div>
          ))}
        </>
      );
    default:
      return (
        <>
          <p>Selecione um lembrete para fixá-lo.</p>
          <div className="my-5 grid gap-4 sm:grid-cols-2">
            {[
              "Localizar o aviso de recebimento.",
              "Comparar o reajuste com o aditivo.",
              "Separar propostas para a audiência.",
            ].map((text, i) => (
              <button
                key={text}
                className="sticky-note"
                aria-pressed={done.includes(i)}
                style={{ order: done.includes(i) ? -1 : 0 }}
                onClick={() => toggle(i)}
              >
                {done.includes(i) && <b className="block">Fixado</b>}
                {text}
              </button>
            ))}
          </div>
        </>
      );
  }
}

export default function ProductDemo() {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [view, setView] = useState(0);
  const [time, setTime] = useState(reduced ? 5000 : 0);
  const [playing, setPlaying] = useState(!reduced);
  const [tour, setTour] = useState(false);
  const change = (id: number) => {
    setTour(false);
    setView(id);
    setTime(reduced ? 5500 : 0);
    setPlaying(!reduced && (id === 0 || id === 2));
  };
  useEffect(() => {
    function start() {
      setView(0);
      setTour(true);
      setPlaying(true);
      setTime(0);
    }
    window.addEventListener("temis-tour", start);
    return () => window.removeEventListener("temis-tour", start);
  }, []);
  const duration = view === 0 ? total : 8500;
  useEffect(() => {
    if (!playing) return;
    const tick = setInterval(() => {
      if (!document.hidden) setTime((t) => t + 50);
    }, 50);
    return () => clearInterval(tick);
  }, [playing]);
  useEffect(() => {
    if (!playing || time < duration) return;
    if (tour && view === 0) {
      setView(2);
      setTime(0);
    } else if (tour) {
      change(4);
    } else setPlaying(false);
  }, [time, playing, duration, view, tour]);
  return (
    <figure id="demonstracao" tabIndex={-1} className="demo" aria-label="Simulação interativa do TemisChat">
      <div className="desktop">
        <div className="titlebar">
          <span aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          TemisChat
          <div className="live">
            <i /> Demonstração
          </div>
        </div>
        <div className="deskbody">
          <nav aria-label="Janelas da demonstração">
            <div className="app-logo">
              <img src="./assets/temischat-mark.svg" alt="" />
              TemisChat
            </div>
            {views.map(([icon, title], i) => (
              <div key={title}>
                {(i === 0 || i === 4) && <small>{i ? "Organização" : "Espaço jurídico"}</small>}
                <button aria-pressed={view === i} onClick={() => change(i)}>
                  <Glyph name={icon} />
                  {title}
                </button>
              </div>
            ))}
          </nav>
          <div className="min-w-0">
            <div className="appheader">
              <b className="hidden md:block">
                {view === 0 ? "Conversa com o Temis" : views[view][1]}
              </b>
              <select
                className="md:hidden"
                aria-label="Escolha uma janela"
                value={view}
                onChange={(e) => change(+e.target.value)}
              >
                {views.map(([, t], i) => (
                  <option key={t} value={i}>
                    {t}
                  </option>
                ))}
              </select>
              {view === 0 || view === 2 ? (
                <div className="flex items-center gap-1">
                  <button
                    title={playing ? "Pausar" : "Reproduzir"}
                    aria-label={playing ? "Pausar" : "Reproduzir"}
                    onClick={() => {
                      if (time >= duration) setTime(0);
                      setPlaying(!playing);
                    }}
                  >
                    <Glyph name={playing ? "pause" : "play"} />
                  </button>
                  <button
                    title="Recomeçar"
                    aria-label="Recomeçar"
                    onClick={() => {
                      setPlaying(true);
                      setTime(0);
                    }}
                  >
                    <Glyph name="reset" />
                  </button>
                </div>
              ) : (
                <button onClick={() => change(0)}>
                  <Glyph name="chat" /> Chat
                </button>
              )}
            </div>
            <div className={view ? "workspace" : "chat-layout"} key={view}>
              {view === 0 ? (
                <>
                  <Chat
                    time={time}
                    finish={() => {
                      setTour(false);
                      const next =
                        time < 4250 ? 4250 : time < 6200 ? 6200 : time < 11500 ? 11500 : 0;
                      setTime(next);
                      setPlaying(next === 0 || next === 6200);
                    }}
                  />
                  <aside>
                    <small>Contexto do caso</small>
                    <div className="my-5 flex items-center gap-2 font-semibold">
                      <Glyph name="case" className="size-5 text-bronze" />
                      Rescisão contratual
                    </div>
                    <hr />
                    <p>Área do direito</p>
                    <b>Direito Civil</b>
                    <p>Próximo evento</p>
                    <button onClick={() => change(2)}>
                      Audiência de conciliação <Glyph name="arrow" />
                    </button>
                    <p>Documentos</p>
                    {["Contrato de serviços", "Notificação extrajudicial"].map((doc) => (
                      <div key={doc} className="mt-3 flex items-center gap-2">
                        <Glyph name="note" className="size-4 text-bronze" />
                        {doc}
                      </div>
                    ))}
                  </aside>
                </>
              ) : (
                <>
                  <small className="mb-4 block text-bronze">
                    {view === 2
                      ? "Resumo de audiência · ainda não disponível na versão beta"
                      : "Prévia ilustrativa"}
                  </small>
                  <Workspace view={view} time={time} change={change} />
                </>
              )}
            </div>
          </div>
        </div>
      </div>
      <figcaption>Simulação com dados fictícios. Nenhuma gravação ou consulta real.</figcaption>
    </figure>
  );
}
