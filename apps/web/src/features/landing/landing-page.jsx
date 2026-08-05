import { ArrowRight, BookOpen, CheckCircle2, Code2, Download, Flame, Layers3, MessageCircle, Sparkles, Users } from "lucide-react";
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
        <div className="hero-visual-label"><span>01 / PRODUTO</span><span>TRILHA DE JAVASCRIPT</span></div>
        <figure className="hero-screenshot-frame"><img src="/screenshots/d41e2b88-f993-4e0d-b349-d3da2b675597.jpg" alt="Tela real do Devvo mostrando o mapa da trilha de JavaScript." /><figcaption><span>MAPA DE APRENDIZADO</span><strong>O próximo conceito fica visível.</strong></figcaption></figure>
        <div className="hero-visual-note"><span>WEB + APP</span><strong>mesma conta,<br />mesmo progresso</strong></div>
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
