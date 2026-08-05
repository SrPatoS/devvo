import { ArrowRight, BookOpen, CheckCircle2, Code2, Download, Flame, Layers3, LockKeyhole, MessageCircle, Users } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { faqItems, PublicFooter, PublicHeader } from "../public/public-pages";
import "./landing.css";

const methodSteps = [
  {
    number: "01",
    kicker: "CONCEITO",
    title: "Veja a ideia em contexto",
    text: "Variáveis, condições e funções aparecem em uma explicação curta, acompanhada por um exemplo de JavaScript.",
  },
  {
    number: "02",
    kicker: "TENTATIVA",
    title: "Responda antes de ver a solução",
    text: "A pergunta pede que você leia o código ou compare alternativas antes de escolher uma resposta.",
  },
  {
    number: "03",
    kicker: "FEEDBACK",
    title: "Entenda o resultado",
    text: "A explicação mostra por que uma alternativa funciona — e onde o raciocínio saiu do caminho.",
  },
  {
    number: "04",
    kicker: "CONTINUIDADE",
    title: "Retome pelo mapa",
    text: "O progresso guarda a sequência para você continuar amanhã, no celular ou na web.",
  },
];

const topics = [
  ["01", "Variáveis e tipos", "Nomeie dados e entenda as diferenças entre texto, número e valor lógico."],
  ["02", "Condições e loops", "Faça o código tomar decisões e repetir uma tarefa com intenção."],
  ["03", "Funções", "Separe responsabilidades e reutilize blocos de lógica com parâmetros e retorno."],
  ["04", "Arrays e objetos", "Organize coleções e modele informações de um jeito que o programa consiga usar."],
  ["05", "Assincronismo", "Entenda Promises e async/await para lidar com operações que levam tempo."],
  ["06", "Módulos e erros", "Divida o projeto e trate falhas para escrever código mais previsível."],
];

const mapUnits = [
  { number: "01", section: "CONTROLE DE FLUXO", title: "Tomando decisões", detail: "if, else e intenção", state: "done" },
  { number: "02", section: "CONTROLE DE FLUXO", title: "Laços de repetição", detail: "Faça uma tarefa continuar", state: "done" },
  { number: "03", section: "FUNÇÕES", title: "Blocos reutilizáveis", detail: "Código que pode ser chamado", state: "current" },
  { number: "04", section: "FUNÇÕES", title: "Parâmetros e retorno", detail: "Receba e devolva dados", state: "locked" },
];

function LearningMap({ compact = false }) {
  return <div className={"learning-map" + (compact ? " is-compact" : "")} aria-label="Mapa da trilha de JavaScript">
    {mapUnits.map((unit) => <div className={"map-unit is-" + unit.state} key={unit.number}>
      <span className="map-node" aria-hidden="true">
        {unit.state === "done" && <CheckCircle2 size={compact ? 15 : 18} strokeWidth={3} />}
        {unit.state === "current" && <Code2 size={compact ? 15 : 18} strokeWidth={2.5} />}
        {unit.state === "locked" && <LockKeyhole size={compact ? 14 : 17} />}
      </span>
      <span className="map-unit-copy">
        <small>{unit.number} / {unit.section}</small>
        <strong>{unit.title}</strong>
        <em>{unit.detail}</em>
      </span>
    </div>)}
  </div>;
}

function ProductMapPreview() {
  return <div className="product-map-preview" role="img" aria-label="Prévia em código do mapa de aprendizado de JavaScript do Devvo">
    <div className="hero-map-topbar">
      <div>
        <span>TRILHA DE ESTUDO</span>
        <strong>JavaScript</strong>
      </div>
      <b>26%</b>
    </div>
    <div className="hero-map-progress" aria-hidden="true"><span /></div>
    <div className="hero-map-grid">
      <div className="hero-map-context">
        <span className="hero-map-index">TRILHA / 01</span>
        <h3>Controle de fluxo</h3>
        <p>Do primeiro if ao laço que repete uma tarefa.</p>
        <div className="hero-map-status"><CheckCircle2 size={15} /><span><strong>2 de 6</strong> unidades concluídas</span></div>
      </div>
      <LearningMap />
    </div>
    <div className="hero-map-footer">
      <div><span>MAPA DE APRENDIZADO</span><strong>O próximo conceito fica visível.</strong></div>
      <span aria-hidden="true">↗</span>
    </div>
  </div>;
}

function ProductExperiencePreview() {
  return <div className="product-experience" role="img" aria-label="Prévia em código do fluxo de mapa, lição e feedback do Devvo">
    <div className="experience-topbar">
      <span className="experience-brand">devvo</span>
      <span>TRILHA / JAVASCRIPT / PROGRESSO</span>
      <b><i /> sincronizado</b>
    </div>
    <div className="experience-shell">
      <aside className="experience-sidebar">
        <span className="experience-sidebar-label">SEU ESTUDO</span>
        <div className="experience-profile"><span>V</span><div><strong>Devvo</strong><small>Nível 2 · iniciante</small></div></div>
        <nav aria-label="Prévia da navegação do produto">
          <strong className="is-active">Mapa de aprendizado</strong>
          <span>Prática rápida</span>
          <span>Conquistas</span>
        </nav>
        <div className="experience-sidebar-progress"><span>PROGRESSO DA TRILHA</span><strong>26%</strong><div><i /></div><small>2 de 6 unidades</small></div>
      </aside>
      <div className="experience-main">
        <div className="experience-heading"><div><span>BOA NOITE, VINÍCIUS</span><h3>Continue pelo ponto em que parou.</h3></div><b>2.7 <em>★</em></b></div>
        <div className="experience-panels">
          <section className="experience-map-panel">
            <div className="experience-panel-heading"><div><span>TRILHA DE JAVASCRIPT</span><strong>Mapa de aprendizado</strong></div><b>04 UNIDADES</b></div>
            <LearningMap compact />
          </section>
          <div className="experience-study-stack">
            <section className="experience-lesson-panel">
              <div className="experience-panel-heading"><span>LIÇÃO 03 / FUNÇÕES</span><b>12 MIN</b></div>
              <h4>Recebendo dados</h4>
              <p>Parâmetros deixam uma função receber informações diferentes sem reescrever sua lógica.</p>
              <div className="experience-code"><span>function saudar</span><b>(nome) {"{"}</b><small>return <em>Olá, nome</em></small><b>{"}"}</b></div>
            </section>
            <section className="experience-feedback-panel">
              <div className="experience-panel-heading"><span>PRATIQUE COM FEEDBACK</span><CheckCircle2 size={15} /></div>
              <h4>O que são parâmetros?</h4>
              <div className="experience-answer is-selected"><span>A</span><strong>Dados que entram na função</strong><CheckCircle2 size={15} /></div>
              <div className="experience-answer"><span>B</span><strong>O resultado final do programa</strong></div>
              <div className="experience-feedback"><CheckCircle2 size={15} /><span>Exatamente. Agora veja como o valor chega até o bloco.</span></div>
            </section>
          </div>
        </div>
      </div>
    </div>
    <div className="experience-caption"><span>01 / MAPA <i>→</i> LIÇÃO <i>→</i> FEEDBACK</span><strong>Um fluxo que você consegue enxergar.</strong></div>
  </div>;
}

export function LandingPage() {
  return <main className="landing-page">
    <PublicHeader />

    <section className="landing-hero public-container" id="inicio">
      <div className="landing-hero-copy">
        <p className="eyebrow"><Flame size={15} /> UMA JORNADA PARA PROGRAMAR</p>
        <h1>Aprenda programação<br /><em>sem perder o fio.</em></h1>
        <p className="landing-lead">O Devvo transforma fundamentos de JavaScript em uma sequência clara de lições e desafios. Estude alguns minutos, entenda o porquê e volte exatamente de onde parou.</p>
        <div className="hero-actions"><Link className="primary-button" to="/criar-conta">Começar a estudar <ArrowRight size={19} /></Link><a className="mobile-store-button" href="https://play.google.com/store/apps/details?id=com.avizdev.devvo" target="_blank" rel="noreferrer"><Download size={18} /> Baixar o app</a><Link className="text-button" to="/entrar">Já tenho uma conta</Link></div>
        <div className="hero-note"><CheckCircle2 size={17} /><span>Uma conta para acompanhar seu progresso na web e no celular.</span></div>
      </div>

      <div className="landing-hero-visual" aria-label="Prévia da experiência do Devvo">
        <div className="hero-visual-meta"><span className="hero-visual-index">01 / PRODUTO</span><span>TRILHA DE JAVASCRIPT</span></div>
        <ProductMapPreview />
      </div>
    </section>

    <section className="landing-proof-strip public-container" aria-label="O que você encontra no Devvo">
      <div><CheckCircle2 size={18} /><span>Trilha guiada</span><small>Um conceito por vez</small></div>
      <div><CheckCircle2 size={18} /><span>Feedback imediato</span><small>Entenda seus erros</small></div>
      <div><CheckCircle2 size={18} /><span>Progresso sincronizado</span><small>Web e celular juntos</small></div>
      <div><CheckCircle2 size={18} /><span>Conteúdo em evolução</span><small>Fundamentos que continuam</small></div>
    </section>

    <section className="landing-section method-section public-container" id="metodo">
      <div className="method-intro"><p className="eyebrow">O MÉTODO DEVVO / 01</p><h2>O conteúdo não termina quando você <em>lê.</em></h2><p className="method-dek">Cada unidade segue um roteiro simples: primeiro você encontra a ideia; depois tenta responder; por fim lê uma explicação que conecta o erro ao conceito.</p><div className="method-quote"><span className="method-quote-mark" aria-hidden="true">“</span><p>O erro não fecha a unidade. Ele indica o que revisar.</p></div></div>
      <ol className="method-rail" aria-label="Etapas de uma unidade do Devvo">{methodSteps.map((step) => <li className="method-step" key={step.number}><span className="method-step-number">{step.number}</span><div><p className="method-step-kicker">{step.kicker}</p><h3>{step.title}</h3><p>{step.text}</p></div><span className="method-step-mark" aria-hidden="true">↗</span></li>)}</ol>
    </section>

    <section className="landing-section landing-curriculum public-container" id="trilhas">
      <div className="landing-section-heading"><div><p className="eyebrow">TRILHA DE JAVASCRIPT</p><h2>Comece pelos fundamentos que aparecem em todo lugar.</h2></div><p>JavaScript é a trilha disponível hoje. Ela começa com o vocabulário essencial e avança para os padrões que você encontra em projetos, exercícios e documentação.</p></div>
      <div className="curriculum-layout">
        <div className="topic-list">{topics.map(([number, title, text]) => <article key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div><ArrowRight size={17} /></article>)}</div>
        <aside className="curriculum-code-card"><div className="code-card-header"><span /><span /><span /><small>fundamentos.js</small></div><pre><code>{'function aprender(conceito) {\n  const tentativa = praticar(conceito);\n  return entender(tentativa);\n}'}</code></pre><div className="code-card-result"><CheckCircle2 size={18} /><div><strong>O código começa na lógica.</strong><span>A sintaxe vem com a prática.</span></div></div><Link className="secondary-button" to="/guias/javascript">Ler o guia introdutório <ArrowRight size={16} /></Link></aside>
      </div>
    </section>

    <section className="landing-section landing-product public-container">
      <div className="product-story"><p className="eyebrow">VEJA COMO FUNCIONA</p><h2>Não é só uma lista de tópicos.</h2><p>Você enxerga o mapa, entra em uma lição, responde perguntas e recebe uma explicação para continuar. O produto usa elementos de jogo para dar ritmo ao estudo sem esconder o conteúdo.</p><ul><li><Layers3 size={18} /><span><strong>Mapa visual</strong> para saber o que vem antes e depois.</span></li><li><MessageCircle size={18} /><span><strong>Explicações após a resposta</strong> para transformar dúvida em aprendizado.</span></li><li><Users size={18} /><span><strong>Recursos sociais opcionais</strong> como ranking, perfil e conquistas.</span></li></ul><Link className="text-link" to="/sobre">Conheça a proposta do Devvo <ArrowRight size={16} /></Link></div>
      <ProductExperiencePreview />
    </section>

    <section className="landing-section landing-learning public-container">
      <div className="learning-panel"><div><p className="eyebrow">MATERIAL DE APOIO</p><h2>Quer entender antes de começar?</h2><p>Preparamos um guia aberto sobre variáveis, condições e funções em JavaScript. Ele serve como uma primeira leitura e também como referência para revisar conceitos.</p><Link className="primary-button" to="/guias/javascript">Abrir guia JavaScript <BookOpen size={18} /></Link></div><div className="learning-panel-mark"><Code2 size={46} /><span>JS</span></div></div>
    </section>

    <section className="landing-section landing-faq public-container" id="faq">
      <div className="landing-section-heading"><div><p className="eyebrow">DÚVIDAS FREQUENTES</p><h2>Antes de começar, é bom saber.</h2></div><Link className="text-link" to="/faq">Ver todas as perguntas <ArrowRight size={16} /></Link></div>
      <div className="landing-faq-list">{faqItems.slice(0, 4).map((item) => <details key={item.question}><summary>{item.question}<span>+</span></summary><p>{item.answer}</p></details>)}</div>
    </section>

    <section className="landing-final-cta public-container"><div><p className="eyebrow">SEU PRÓXIMO PASSO</p><h2>Uma sessão curta já pode mudar o que você entende.</h2><p>Crie sua conta, escolha seu nível e comece pela primeira unidade da trilha de JavaScript.</p></div><Link className="primary-button" to="/criar-conta">Começar minha jornada <ArrowRight size={18} /></Link></section>

    <PublicFooter />
  </main>;
}
