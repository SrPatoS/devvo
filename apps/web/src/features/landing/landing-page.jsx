import { ArrowRight, BookOpen, CheckCircle2, Code2, Download, Flame, Gamepad2, Layers3, MessageCircle, Sparkles, Target, Trophy, Users } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { faqItems, PublicFooter, PublicHeader } from "../public/public-pages";
import "./landing.css";

const methodItems = [
  {
    icon: <BookOpen size={21} />,
    kicker: "ENTENDA",
    title: "Lições que vão direto ao ponto",
    text: "Cada unidade apresenta uma ideia por vez, com exemplos que ajudam a ligar a sintaxe ao problema que ela resolve.",
    tone: "purple",
  },
  {
    icon: <Target size={21} />,
    kicker: "PRATIQUE",
    title: "Perguntas para testar o raciocínio",
    text: "Você escolhe uma resposta, recebe feedback e pode voltar ao conceito quando ainda não estiver claro.",
    tone: "yellow",
  },
  {
    icon: <Flame size={21} />,
    kicker: "CONTINUE",
    title: "Um ritmo que cabe na rotina",
    text: "Meta diária, progresso e ofensiva tornam mais fácil voltar amanhã sem precisar recomeçar do zero.",
    tone: "green",
  },
  {
    icon: <Trophy size={21} />,
    kicker: "EVOLUA",
    title: "Conquistas que mostram o caminho",
    text: "XP, níveis e conquistas dão contexto para o avanço, mas o objetivo principal continua sendo dominar os fundamentos.",
    tone: "orange",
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

const productScreens = [
  {
    src: "/screenshots/3dae3d68-fa9e-4f70-a7d9-88e2b18f9735.jpg",
    alt: "Tela do Devvo com a trilha de JavaScript e o progresso de aprendizado.",
    label: "Mapa de aprendizado",
  },
  {
    src: "/screenshots/ae36c111-ad2f-484e-8d7b-af19b482e521.jpg",
    alt: "Tela do Devvo apresentando uma lição sobre parâmetros e retorno.",
    label: "Lição guiada",
  },
  {
    src: "/screenshots/da36b56f-9b85-4558-88e4-c937b409e29f.jpg",
    alt: "Tela do Devvo com uma pergunta sobre parâmetros em uma função JavaScript.",
    label: "Prática com feedback",
  },
];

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
        <div className="hero-orbit hero-orbit-one" /><div className="hero-orbit hero-orbit-two" />
        <div className="hero-device">
          <div className="hero-device-top"><span>MINHA JORNADA</span><b>JavaScript</b><i>26%</i></div>
          <div className="hero-progress"><span /></div>
          <div className="hero-path"><span className="path-line" /><div className="path-node done"><CheckCircle2 size={20} /></div><div className="path-node current"><Code2 size={20} /></div><div className="path-node locked"><span>•••</span></div></div>
          <div className="hero-device-card"><small>PRÓXIMO DESAFIO</small><strong>Funções: parâmetros e retorno</strong><span>Aprenda com uma lição curta e pratique em seguida.</span></div>
        </div>
        <div className="hero-float-card hero-float-card-top"><Gamepad2 size={18} /><span><b>Prática ativa</b><small>Você aprende fazendo</small></span></div>
        <div className="hero-float-card hero-float-card-bottom"><Sparkles size={18} /><span><b>+25 XP</b><small>Unidade concluída</small></span></div>
      </div>
    </section>

    <section className="landing-proof-strip public-container" aria-label="O que você encontra no Devvo">
      <div><CheckCircle2 size={18} /><span>Trilha guiada</span><small>Um conceito por vez</small></div>
      <div><CheckCircle2 size={18} /><span>Feedback imediato</span><small>Entenda seus erros</small></div>
      <div><CheckCircle2 size={18} /><span>Progresso sincronizado</span><small>Web e celular juntos</small></div>
      <div><CheckCircle2 size={18} /><span>Conteúdo em evolução</span><small>Fundamentos que continuam</small></div>
    </section>

    <section className="landing-section public-container" id="metodo">
      <div className="landing-section-heading"><div><p className="eyebrow">O MÉTODO DEVVO</p><h2>Uma ideia. Uma tentativa.<br /><em>Um próximo passo.</em></h2></div><p>Aprender programação fica menos abstrato quando você alterna explicação e prática. O Devvo foi organizado para esse ciclo acontecer em cada unidade.</p></div>
      <div className="method-grid">{methodItems.map((item) => <article className="method-card" key={item.title}><span className={"public-icon " + item.tone}>{item.icon}</span><p className="card-kicker">{item.kicker}</p><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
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
      <div className="product-gallery">{productScreens.map((screen, index) => <figure className={"product-shot product-shot-" + (index + 1)} key={screen.src}><img src={screen.src} alt={screen.alt} loading={index === 0 ? "eager" : "lazy"} /><figcaption>{screen.label}</figcaption></figure>)}</div>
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
