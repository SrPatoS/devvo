import { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Code2,
  Download,
  Flame,
  LockKeyhole,
  Play,
  RotateCcw,
  Trophy,
  X,
} from "lucide-react";
import { Link } from "@tanstack/react-router";

import { faqItems } from "../public/public-content";
import { PublicFooter, PublicHeader } from "../public/public-pages";
import "./landing.css";

const demoQuestions = [
  {
    unit: "Unidade 03 · Funções",
    prompt: "Qual valor será retornado pela chamada calcularXP(3)?",
    code: `function calcularXP(lições) {\n  const bonus = 10;\n  return lições * 20 + bonus;\n}\n\ncalcularXP(3);`,
    options: [
      { letter: "A", text: "60", isCorrect: false },
      { letter: "B", text: "70", isCorrect: true },
      { letter: "C", text: "30", isCorrect: false },
    ],
    explanation:
      "O parâmetro lições recebe 3. Primeiro multiplicamos 3 * 20 (60) e depois somamos o bônus de 10, retornando 70.",
  },
  {
    unit: "Unidade 02 · Condições",
    prompt: "Qual mensagem será exibida no console ao executar este trecho?",
    code: `const ofensiva = 5;\n\nif (ofensiva >= 7) {\n  console.log("Semana completa");\n} else {\n  console.log("Continue praticando");\n}`,
    options: [
      { letter: "A", text: '"Continue praticando"', isCorrect: true },
      { letter: "B", text: '"Semana completa"', isCorrect: false },
      { letter: "C", text: "Nenhuma mensagem", isCorrect: false },
    ],
    explanation:
      "Como 5 não é maior ou igual a 7, a condição do if é falsa e o programa executa o bloco else.",
  },
];

const mapPreviewUnits = [
  {
    number: "01",
    state: "complete",
    color: "#18c964",
    title: "Controle de Fluxo: Tomando Decisões",
    detail: "if, else e operadores de comparação",
  },
  {
    number: "02",
    state: "complete",
    color: "#ff9500",
    title: "Controle de Fluxo: Laços de Repetição",
    detail: "for, while e iteração controlada",
  },
  {
    number: "03",
    state: "current",
    color: "#7c5cff",
    title: "Funções: Parâmetros e Retorno",
    detail: "Entrada de dados e valores devolvidos",
  },
  {
    number: "04",
    state: "locked",
    color: "#252834",
    title: "Escopo de Variáveis e Closures",
    detail: "Conclua a unidade anterior para liberar",
  },
];

const curriculumModules = [
  {
    number: "01",
    title: "Variáveis, tipos e operadores",
    summary: "Como guardar valores com const e let, diferenciar strings, números e booleanos e combinar expressões.",
    tag: "8 lições",
  },
  {
    number: "02",
    title: "Condições e controle de fluxo",
    summary: "Estruturas if/else, operadores lógicos (&&, ||, !) e tomada de decisão clara no código.",
    tag: "8 lições",
  },
  {
    number: "03",
    title: "Laços de repetição",
    summary: "Como repetir tarefas com for e while, percorrer sequências e evitar loops infinitos.",
    tag: "8 lições",
  },
  {
    number: "04",
    title: "Funções, parâmetros e escopo",
    summary: "Criação de blocos reutilizáveis, passagem de argumentos, return e visibilidade de variáveis.",
    tag: "10 lições",
  },
  {
    number: "05",
    title: "Arrays e objetos",
    summary: "Modelagem de listas e registros estruturados, acesso a propriedades e métodos fundamentais.",
    tag: "8 lições",
  },
  {
    number: "06",
    title: "Assincronismo, módulos e erros",
    summary: "Promises, async/await, tratamento previsível com try/catch e divisão do código em arquivos.",
    tag: "8 lições",
  },
];

const appScreens = [
  {
    image: "/screenshots/3dae3d68-fa9e-4f70-a7d9-88e2b18f9735.jpg",
    label: "Painel diário",
    title: "Ofensiva, meta do dia e progresso por trilha",
    description: "Acompanhe quantos dias seguidos você estudou, sua meta diária de desafios e o percentual concluído em JavaScript.",
  },
  {
    image: "/screenshots/d41e2b88-f993-4e0d-b349-d3da2b675597.jpg",
    label: "Mapa de estudo",
    title: "Sequência visual de unidades",
    description: "Veja exatamente onde você parou, revise unidades anteriores ou comece o próximo módulo desbloqueado.",
  },
  {
    image: "/screenshots/da36b56f-9b85-4558-88e4-c937b409e29f.jpg",
    label: "Prática com explicação",
    title: "Feedback imediato em cada questão",
    description: "Ao responder um exercício, o Devvo explica o motivo técnico por trás da alternativa correta antes de avançar.",
  },
];

function InteractiveHeroDemo() {
  const [activeTab, setActiveTab] = useState("practice");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(1);

  const currentQuestion = demoQuestions[questionIndex];
  const selectedOption = selectedIndex !== null ? currentQuestion.options[selectedIndex] : null;

  function handleNextQuestion() {
    const next = (questionIndex + 1) % demoQuestions.length;
    setQuestionIndex(next);
    setSelectedIndex(null);
  }

  return (
    <div className="hero-demo-shell">
      <div className="hero-demo-topbar">
        <div className="hero-demo-tabs" role="tablist" aria-label="Demonstração do produto">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "practice"}
            className={activeTab === "practice" ? "is-active" : ""}
            onClick={() => setActiveTab("practice")}
          >
            <Code2 size={15} /> Testar exercício
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "map"}
            className={activeTab === "map" ? "is-active" : ""}
            onClick={() => setActiveTab("map")}
          >
            <Play size={14} /> Ver trilha
          </button>
        </div>
        <span className="hero-demo-badge">JavaScript · 50 módulos</span>
      </div>

      {activeTab === "practice" ? (
        <div className="hero-quiz-body">
          <div className="hero-quiz-meta">
            <span>{currentQuestion.unit}</span>
            <button type="button" className="hero-quiz-switch" onClick={handleNextQuestion}>
              <RotateCcw size={13} /> Outra questão
            </button>
          </div>

          <p className="hero-quiz-prompt">{currentQuestion.prompt}</p>

          <pre className="hero-quiz-code">
            <code>{currentQuestion.code}</code>
          </pre>

          <div className="hero-quiz-options" role="group" aria-label="Alternativas da questão">
            {currentQuestion.options.map((option, index) => {
              const isSelected = selectedIndex === index;
              const stateClass = isSelected
                ? option.isCorrect
                  ? "is-correct"
                  : "is-wrong"
                : "";

              return (
                <button
                  key={option.letter}
                  type="button"
                  className={"hero-quiz-option " + stateClass}
                  onClick={() => setSelectedIndex(index)}
                >
                  <span className="hero-quiz-letter">{option.letter}</span>
                  <span className="hero-quiz-text">{option.text}</span>
                  {isSelected && (
                    <span className="hero-quiz-icon">
                      {option.isCorrect ? <Check size={16} strokeWidth={3} /> : <X size={16} strokeWidth={3} />}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {selectedOption ? (
            <div className={"hero-quiz-feedback " + (selectedOption.isCorrect ? "is-correct" : "is-wrong")}>
              <div>
                <strong>
                  {selectedOption.isCorrect ? "Correto! +25 XP" : "Ainda não — tente outra alternativa"}
                </strong>
                <p>{currentQuestion.explanation}</p>
              </div>
            </div>
          ) : (
            <div className="hero-quiz-hint">Clique em uma alternativa acima para testar o feedback.</div>
          )}
        </div>
      ) : (
        <div className="hero-map-body">
          <div className="hero-map-header">
            <div>
              <small>Trilha principal</small>
              <strong>Fundamentos de JavaScript</strong>
            </div>
            <span className="hero-map-pct">13/50 concluídos · 26%</span>
          </div>
          <div className="hero-map-bar" aria-hidden="true">
            <span style={{ width: "26%" }} />
          </div>

          <div className="hero-map-list">
            {mapPreviewUnits.map((unit) => (
              <div key={unit.number} className={"hero-map-row is-" + unit.state}>
                <span className="hero-map-node" style={{ "--node-accent": unit.color }}>
                  {unit.state === "complete" && <Check size={18} strokeWidth={3} />}
                  {unit.state === "current" && <Play size={17} fill="currentColor" />}
                  {unit.state === "locked" && <LockKeyhole size={16} />}
                </span>
                <div className="hero-map-copy">
                  <strong>{unit.title}</strong>
                  <span>{unit.detail}</span>
                </div>
                {unit.state === "current" && (
                  <Link to="/criar-conta" className="hero-map-cta">
                    COMEÇAR
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function LandingPage() {
  return (
    <main className="landing-page">
      <PublicHeader />

      <section className="landing-hero public-container" id="inicio">
        <div className="landing-hero-copy">
          <div className="hero-status-pill">
            <span className="hero-status-dot" />
            <span>Disponível na Web e no Android</span>
          </div>

          <h1>Aprenda JavaScript praticando todos os dias.</h1>

          <p className="landing-lead">
            Lições diretas, desafios interativos de código e uma trilha estruturada do básico ao assincronismo.
            Estude pelo navegador ou no aplicativo com todo o seu progresso sincronizado.
          </p>

          <div className="hero-actions">
            <Link className="primary-button" to="/criar-conta">
              Começar gratuitamente <ArrowRight size={18} />
            </Link>
            <a
              className="secondary-button"
              href="https://play.google.com/store/apps/details?id=com.avizdev.devvo"
              target="_blank"
              rel="noreferrer"
            >
              <Download size={17} /> Google Play
            </a>
          </div>

          <div className="hero-metrics">
            <div>
              <strong>50 módulos</strong>
              <span>Trilha estruturada passo a passo</span>
            </div>
            <div>
              <strong>Feedback real</strong>
              <span>Explicação em cada resposta</span>
            </div>
            <div>
              <strong>Web + Mobile</strong>
              <span>Mesma conta em qualquer tela</span>
            </div>
          </div>
        </div>

        <div className="landing-hero-visual">
          <InteractiveHeroDemo />
        </div>
      </section>

      <section className="landing-section public-container" id="metodo">
        <div className="section-header-split">
          <div>
            <h2>Como funciona uma sessão de estudo no Devvo</h2>
          </div>
          <p>
            Em vez de vídeos longos, cada unidade divide o conteúdo em blocos curtos de leitura e prática ativa para você
            fixar a lógica escrevendo e lendo código.
          </p>
        </div>

        <div className="pillars-grid">
          <article className="pillar-card">
            <div className="pillar-top">
              <span className="pillar-step">Passo 1</span>
              <Code2 size={20} className="pillar-icon is-purple" />
            </div>
            <h3>Entenda o conceito com código real</h3>
            <p>
              Cada lição apresenta um único conceito de JavaScript por vez — como variáveis, condições ou funções — com
              exemplos curtos e diretos ao ponto.
            </p>
          </article>

          <article className="pillar-card">
            <div className="pillar-top">
              <span className="pillar-step">Passo 2</span>
              <CheckCircle2 size={20} className="pillar-icon is-green" />
            </div>
            <h3>Resolva desafios e veja o porquê</h3>
            <p>
              Você analisa trechos de código, prevê saídas e responde questões práticas. Acertando ou errando, recebe a
              explicação detalhada da lógica.
            </p>
          </article>

          <article className="pillar-card">
            <div className="pillar-top">
              <span className="pillar-step">Passo 3</span>
              <Flame size={20} className="pillar-icon is-orange" />
            </div>
            <h3>Mantenha o ritmo com metas e ligas</h3>
            <p>
              Complete seu desafio diário, mantenha sua ofensiva ativa, desbloqueie conquistas técnicas e dispute
              posições nas ligas semanais.
            </p>
          </article>
        </div>
      </section>

      <section className="landing-section public-container" id="produto">
        <div className="section-header-split">
          <div>
            <h2>A experiência real na web e no celular</h2>
          </div>
          <p>
            Comece uma unidade no computador e revise no celular. O painel guarda sua ofensiva, suas estrelas, suas
            conquistas e sua posição na liga.
          </p>
        </div>

        <div className="screenshots-grid">
          {appScreens.map((screen) => (
            <article className="screenshot-card" key={screen.title}>
              <div className="screenshot-frame">
                <img src={screen.image} alt={screen.title} loading="lazy" />
              </div>
              <div className="screenshot-copy">
                <span className="screenshot-tag">{screen.label}</span>
                <h3>{screen.title}</h3>
                <p>{screen.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="landing-section public-container" id="trilhas">
        <div className="section-header-split">
          <div>
            <h2>O que você vai aprender na trilha de JavaScript</h2>
          </div>
          <p>
            Do primeiro <code>const</code> até funções assíncronas. O currículo cobre os fundamentos essenciais usados
            no desenvolvimento web moderno.
          </p>
        </div>

        <div className="curriculum-layout">
          <div className="curriculum-list">
            {curriculumModules.map((mod) => (
              <article className="curriculum-item" key={mod.number}>
                <span className="curriculum-num">{mod.number}</span>
                <div className="curriculum-body">
                  <div className="curriculum-title-row">
                    <h3>{mod.title}</h3>
                    <span className="curriculum-tag">{mod.tag}</span>
                  </div>
                  <p>{mod.summary}</p>
                </div>
              </article>
            ))}
          </div>

          <aside className="curriculum-aside">
            <div className="aside-guide-card">
              <div className="aside-guide-top">
                <BookOpen size={20} />
                <span>Material aberto de consulta</span>
              </div>
              <h3>Guia introdutório de JavaScript</h3>
              <p>
                Quer ler uma introdução direta antes de criar sua conta? Preparamos um guia gratuito sobre variáveis,
                estruturas condicionais e funções com exemplos comentados.
              </p>
              <pre className="aside-code-sample">
                <code>{`function somarPontos(xpAtual, ganho) {\n  return xpAtual + ganho;\n}\n\nconst novoTotal = somarPontos(120, 30);\n// resultado: 150`}</code>
              </pre>
              <Link className="secondary-button" to="/guias/javascript">
                Ler o guia gratuito <ArrowRight size={16} />
              </Link>
            </div>

            <div className="aside-league-card">
              <Trophy size={22} />
              <div>
                <strong>Ligas, amigos e conquistas</strong>
                <p>Adicione outros estudantes, compare seu XP semanal e desbloqueie insígnias conforme domina cada tema.</p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="landing-section public-container" id="faq">
        <div className="section-header-inline">
          <h2>Perguntas frequentes</h2>
          <Link className="text-link" to="/faq">
            Ver todas as perguntas <ArrowRight size={16} />
          </Link>
        </div>

        <div className="landing-faq-list">
          {faqItems.slice(0, 4).map((item) => (
            <details key={item.question}>
              <summary>
                <span>{item.question}</span>
                <b aria-hidden="true">+</b>
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="public-container">
        <div className="landing-final-cta">
          <div>
            <h2>Pronto para escrever e entender código de verdade?</h2>
            <p>
              Crie sua conta gratuita em menos de um minuto, escolha sua meta diária e comece pela primeira unidade de
              JavaScript.
            </p>
          </div>
          <div className="landing-final-actions">
            <Link className="primary-button" to="/criar-conta">
              Criar conta grátis <ArrowRight size={18} />
            </Link>
            <Link className="secondary-button" to="/entrar">
              Entrar na minha conta
            </Link>
          </div>
        </div>
      </section>

      <PublicFooter />
    </main>
  );
}
