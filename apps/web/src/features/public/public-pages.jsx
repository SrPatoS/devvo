import { ArrowRight, BookOpen, CheckCircle2, Code2, Mail, ShieldCheck, Sparkles, Target, Users } from "lucide-react";
import { Link } from "@tanstack/react-router";

import "./public-pages.css";

export const supportEmail = "devvosuporte@gmail.com";

export const faqItems = [
  {
    question: "Para quem o Devvo foi criado?",
    answer: "Para quem está começando em programação e para quem já conhece lógica, mas quer praticar com mais constância. Na criação da conta, você pode indicar seu nível e definir uma meta diária de XP.",
  },
  {
    question: "O que eu estudo no Devvo?",
    answer: "A trilha disponível hoje é focada em JavaScript, começando por variáveis, tipos, operadores e estruturas de controle. Depois, ela avança para funções, arrays, objetos, assincronismo, módulos e outros fundamentos importantes.",
  },
  {
    question: "Como funciona uma unidade de aprendizado?",
    answer: "Cada unidade apresenta um assunto, organiza a ideia principal em uma lição curta e termina com exercícios de múltipla escolha. Depois da resposta, você recebe uma explicação para entender o raciocínio, não apenas conferir o resultado.",
  },
  {
    question: "Posso continuar no celular e na web?",
    answer: "Sim. A conta é a mesma, então o progresso, as unidades concluídas, a ofensiva e as conquistas acompanham você entre o app e a versão web.",
  },
  {
    question: "O Devvo substitui um curso ou uma graduação?",
    answer: "Não. O Devvo é uma ferramenta de prática e revisão. Ele ajuda a criar hábito e consolidar fundamentos, mas projetos reais, documentação, cursos completos e formação profissional continuam sendo partes importantes da jornada.",
  },
  {
    question: "Como falar com a equipe?",
    answer: "Você pode enviar dúvidas, sugestões e solicitações para devvosuporte@gmail.com. Para assuntos relacionados a dados pessoais, use o mesmo endereço e escreva “Privacidade” no assunto.",
  },
];

function Brand() {
  return <Link className="brand" to="/" aria-label="Devvo, página inicial"><img src="/icon.png" alt="" /><span className="brand-word">Dev<em>vo</em></span></Link>;
}

export function PublicHeader() {
  return <header className="public-header">
    <Brand />
    <nav className="public-nav" aria-label="Navegação principal">
      <a href="/#metodo">Método</a>
      <a href="/#trilhas">Trilhas</a>
      <Link to="/guias/javascript">Guia JavaScript</Link>
      <Link to="/faq">FAQ</Link>
    </nav>
    <div className="public-header-actions">
      <Link className="public-login-link" to="/entrar">Entrar</Link>
      <Link className="nav-cta" to="/criar-conta">Criar conta</Link>
    </div>
  </header>;
}

export function PublicFooter() {
  return <footer className="public-footer">
    <div className="public-footer-main">
      <div className="public-footer-brand">
        <Brand />
        <p>Prática guiada de programação para transformar curiosidade em repertório.</p>
      </div>
      <div className="public-footer-links">
        <div><strong>Aprendizado</strong><Link to="/guias/javascript">Guia de JavaScript</Link><a href="/#metodo">Como funciona</a><Link to="/faq">Perguntas frequentes</Link></div>
        <div><strong>Devvo</strong><Link to="/sobre">Sobre o Devvo</Link><Link to="/contato">Contato</Link><Link to="/criar-conta">Criar conta</Link></div>
        <div><strong>Transparência</strong><Link to="/privacidade">Privacidade</Link><Link to="/cookies">Cookies e anúncios</Link><Link to="/termos">Termos de uso</Link></div>
      </div>
    </div>
    <div className="public-footer-bottom"><span>© {new Date().getFullYear()} Devvo. Conteúdo educativo independente.</span><a href={"mailto:" + supportEmail}>{supportEmail}</a></div>
  </footer>;
}

export function PublicPage({ children, className = "" }) {
  return <main className={"public-page " + className}><PublicHeader />{children}<PublicFooter /></main>;
}

function PublicHero({ eyebrow, title, children }) {
  return <section className="public-hero public-container">
    <p className="eyebrow">{eyebrow}</p>
    <h1>{title}</h1>
    {children}
  </section>;
}

function DocumentPage({ eyebrow, title, intro, children }) {
  return <PublicPage className="document-page">
    <PublicHero eyebrow={eyebrow} title={title}><p>{intro}</p></PublicHero>
    <article className="public-document public-container">{children}</article>
  </PublicPage>;
}

export function AboutPage() {
  return <PublicPage className="about-page">
    <PublicHero eyebrow="SOBRE O DEVVO" title={<>Programar fica mais claro quando você <em>pratica</em>.</>}>
      <p>O Devvo é uma plataforma de aprendizado que organiza os fundamentos de programação em uma jornada curta, visual e interativa. A proposta é ajudar você a sair do “eu já vi isso” para o “eu consigo explicar e resolver”.</p>
      <div className="public-hero-actions"><Link className="primary-button" to="/criar-conta">Conhecer a trilha <ArrowRight size={18} /></Link><a className="secondary-button" href="/#metodo">Ver o método</a></div>
    </PublicHero>
    <section className="public-container public-section">
      <div className="section-heading-public"><p className="eyebrow">UMA PROPOSTA DIRETA</p><h2>Aprender não precisa ser uma sequência de abas abertas.</h2><p>O Devvo combina explicações curtas, exercícios e um mapa de progresso para que cada sessão tenha um próximo passo visível.</p></div>
      <div className="public-card-grid three-columns">
        <article className="public-card"><span className="public-icon purple"><BookOpen size={22} /></span><h3>Conteúdo em contexto</h3><p>Os conceitos aparecem ligados a perguntas e exemplos, com linguagem acessível para quem ainda está formando seu vocabulário técnico.</p></article>
        <article className="public-card"><span className="public-icon yellow"><Target size={22} /></span><h3>Prática com feedback</h3><p>Ao responder, você descobre por que uma alternativa faz sentido. O erro vira uma pista para a próxima tentativa.</p></article>
        <article className="public-card"><span className="public-icon green"><Sparkles size={22} /></span><h3>Ritmo sustentável</h3><p>Metas diárias, XP e conquistas ajudam a transformar alguns minutos de estudo em um hábito que cabe na rotina.</p></article>
      </div>
    </section>
    <section className="public-container public-section public-story-grid">
      <div><p className="eyebrow">O QUE JÁ EXISTE</p><h2>Uma trilha que começa no básico e cresce com você.</h2><p>A trilha de JavaScript percorre desde variáveis e tipos até funções, arrays, objetos, assincronismo, módulos e tratamento de erros. O mapa deixa claro o que já foi concluído e qual conceito vem a seguir.</p><p>O produto também reúne histórico de unidades, perfil, conquistas e ranking. Esses elementos são opcionais: servem para dar contexto e motivação, enquanto o centro continua sendo aprender e praticar.</p></div>
      <div className="public-proof-card"><div className="proof-card-top"><Code2 size={18} /><span>TRILHA DE JAVASCRIPT</span><b>EXEMPLO</b></div><div className="proof-bar"><span /></div><strong>Um próximo passo visível</strong><small>O mapa ajuda você a estudar com continuidade.</small></div>
    </section>
  </PublicPage>;
}

export function ContactPage() {
  return <PublicPage className="contact-page">
    <PublicHero eyebrow="FALE COM A EQUIPE" title="Encontrou um problema ou teve uma ideia?">
      <p>O Devvo está em evolução. Relatos claros ajudam a corrigir a experiência, melhorar as explicações e priorizar o que realmente faz diferença para quem estuda.</p>
    </PublicHero>
    <section className="public-container public-section contact-grid">
      <article className="contact-card"><span className="public-icon green"><Mail size={22} /></span><p className="eyebrow">SUPORTE GERAL</p><h2>Envie uma mensagem</h2><p>Use este canal para dúvidas sobre acesso, progresso, exercícios, sugestões ou problemas encontrados no app e na web.</p><a className="contact-link" href={"mailto:" + supportEmail}>{supportEmail} <ArrowRight size={16} /></a></article>
      <article className="contact-card"><span className="public-icon purple"><ShieldCheck size={22} /></span><p className="eyebrow">DADOS E PRIVACIDADE</p><h2>Quer falar sobre seus dados?</h2><p>Escreva “Privacidade” no assunto. Você pode solicitar esclarecimentos, correção ou exclusão dos dados associados à sua conta.</p><a className="contact-link" href={"mailto:" + supportEmail + "?subject=Privacidade%20-%20Devvo"}>{supportEmail} <ArrowRight size={16} /></a></article>
    </section>
    <section className="public-container public-section contact-note"><CheckCircle2 size={20} /><p>Para agilizar o atendimento, conte o que aconteceu, em qual tela ocorreu e, se possível, inclua o dispositivo ou navegador usado. Não envie sua senha.</p></section>
  </PublicPage>;
}

export function FaqPage() {
  return <PublicPage className="faq-page">
    <PublicHero eyebrow="PERGUNTAS FREQUENTES" title="Antes de começar, tire suas dúvidas."><p>Reunimos as respostas mais importantes sobre a proposta, o conteúdo e o funcionamento do Devvo.</p></PublicHero>
    <section className="public-container public-section faq-list">{faqItems.map((item) => <details key={item.question}><summary>{item.question}<span>+</span></summary><p>{item.answer}</p></details>)}</section>
    <section className="public-container public-cta"><div><p className="eyebrow">AINDA TEM UMA PERGUNTA?</p><h2>Fale com a equipe.</h2><p>Se a sua dúvida não apareceu aqui, escreva para nós e vamos ajudar.</p></div><a className="primary-button" href={"mailto:" + supportEmail}>Enviar e-mail <Mail size={17} /></a></section>
  </PublicPage>;
}

export function GuidePage() {
  return <PublicPage className="guide-page">
    <PublicHero eyebrow="GUIA DE JAVASCRIPT · FUNDAMENTOS" title="Seu primeiro passo para entender JavaScript."><p>Um material introdutório, escrito para quem quer compreender a lógica por trás do código antes de decorar sintaxe.</p></PublicHero>
    <article className="guide-document public-container">
      <aside className="guide-summary"><strong>Neste guia</strong><a href="#variaveis">1. Dados e variáveis</a><a href="#decisoes">2. Decisões</a><a href="#funcoes">3. Funções</a><a href="#proximo-passo">Próximo passo</a></aside>
      <div className="guide-body">
        <p>Programar é descrever uma transformação: você recebe dados, aplica regras e produz um resultado. JavaScript é uma linguagem usada no navegador e em muitos outros ambientes, mas a ideia central começa bem antes de qualquer framework.</p>
        <section id="variaveis"><p className="eyebrow">01 · ORGANIZE O QUE VOCÊ SABE</p><h2>Dados e variáveis</h2><p>Uma variável dá um nome a um valor para que você possa usá-lo novamente. O nome deve explicar a intenção do dado, porque código legível é mais fácil de revisar e corrigir.</p><pre><code>{'const nome = "Devvo";\nconst minutosDeEstudo = 15;\n\nconsole.log(nome, minutosDeEstudo);'}</code></pre><p>Nesse exemplo, <code>nome</code> guarda texto e <code>minutosDeEstudo</code> guarda um número. O <code>console.log</code> apenas mostra os valores para você observar o que está acontecendo.</p></section>
        <section id="decisoes"><p className="eyebrow">02 · ESCOLHA UM CAMINHO</p><h2>Decisões com condições</h2><p>Programas raramente fazem a mesma coisa em todos os cenários. Uma condição permite que o código escolha um caminho com base em uma comparação.</p><pre><code>{'const minutos = 15;\n\nif (minutos >= 10) {\n  console.log("Sessão concluída");\n} else {\n  console.log("Mais cinco minutos");\n}'}</code></pre><p>Leia o código como uma pergunta: “minutos é maior ou igual a 10?”. Se a resposta for verdadeira, o primeiro bloco executa; caso contrário, o bloco <code>else</code> entra em ação.</p></section>
        <section id="funcoes"><p className="eyebrow">03 · REUTILIZE UMA IDEIA</p><h2>Funções para dar nome ao raciocínio</h2><p>Uma função agrupa uma tarefa que pode ser chamada sempre que necessário. Parâmetros são os dados de entrada; o retorno é o resultado que sai da função.</p><pre><code>{'function dobro(numero) {\n  return numero * 2;\n}\n\nconst resultado = dobro(8);\nconsole.log(resultado); // 16'}</code></pre><p>Quando você entende entrada, transformação e saída, começa a enxergar padrões em problemas maiores. Esse é um dos motivos pelos quais funções aparecem tão cedo em uma trilha de fundamentos.</p></section>
        <section id="proximo-passo" className="guide-callout"><Users size={22} /><div><h2>Pratique a ideia, não só a leitura.</h2><p>O Devvo transforma esses fundamentos em unidades com explicações, perguntas e feedback. Você pode começar pela trilha de JavaScript e avançar no seu ritmo.</p><Link className="primary-button" to="/criar-conta">Começar a praticar <ArrowRight size={17} /></Link></div></section>
      </div>
    </article>
  </PublicPage>;
}

export function TermsPage() {
  return <DocumentPage eyebrow="TRANSPARÊNCIA" title="Termos de uso" intro="Regras simples para que o Devvo continue sendo um espaço seguro e útil para aprender.">
    <p className="document-date">Última atualização: agosto de 2026</p>
    <h2>1. O serviço</h2><p>O Devvo oferece conteúdo educativo e recursos de prática de programação na web e em aplicativo. O serviço pode receber melhorias, correções e novos conteúdos ao longo do tempo.</p>
    <h2>2. Sua conta</h2><p>Você é responsável por fornecer informações verdadeiras, manter seus dados de acesso protegidos e avisar a equipe quando suspeitar de uso indevido da conta. A conta é pessoal e não deve ser compartilhada para burlar limites ou manipular rankings.</p>
    <h2>3. Uso aceitável</h2><p>Não use o Devvo para tentar acessar contas de outras pessoas, automatizar requisições abusivas, interferir no funcionamento do serviço, publicar conteúdo ilegal ou infringir direitos de terceiros.</p>
    <h2>4. Conteúdo e aprendizado</h2><p>As explicações e exercícios são materiais de apoio. Eles não constituem certificação profissional, aconselhamento de carreira ou garantia de emprego. O resultado de cada pessoa depende de prática, contexto e continuidade.</p>
    <h2>5. Disponibilidade</h2><p>Trabalhamos para manter o serviço acessível, mas podem ocorrer pausas para manutenção, atualizações ou problemas fora do nosso controle. Quando possível, comunicaremos mudanças relevantes.</p>
    <h2>6. Encerramento e contato</h2><p>Você pode solicitar a exclusão da conta e dos dados associados. Para dúvidas sobre estes termos, escreva para <a href={"mailto:" + supportEmail}>{supportEmail}</a>.</p>
  </DocumentPage>;
}

export function CookiesPage() {
  return <DocumentPage eyebrow="TRANSPARÊNCIA" title="Cookies e tecnologias semelhantes" intro="Explicamos quais tecnologias podem ser usadas para manter o serviço funcionando e medir sua experiência.">
    <p className="document-date">Última atualização: agosto de 2026</p>
    <h2>1. O que usamos hoje</h2><p>Na versão web, o Devvo utiliza o armazenamento local do navegador para manter tokens de autenticação e permitir que você continue conectado. Também usamos tecnologias técnicas necessárias para carregar a aplicação e preservar o estado da sessão.</p>
    <h2>2. Medição e melhorias</h2><p>Podemos usar ferramentas de análise para entender quais telas carregam, onde surgem erros e quais partes do produto precisam melhorar. Essas informações devem ser tratadas de forma agregada ou com as proteções previstas na Política de Privacidade.</p>
    <h2>3. Publicidade do Google</h2><p>Se anúncios do Google forem ativados no site, o Google e seus parceiros poderão usar cookies para veicular anúncios com base em visitas anteriores ao Devvo ou a outros sites. A publicidade personalizada pode ser desativada nas <a href="https://adssettings.google.com/" target="_blank" rel="noreferrer">Configurações de anúncios do Google</a>. Também é possível consultar <a href="https://www.aboutads.info/choices/" target="_blank" rel="noreferrer">aboutads.info</a> para opções de publicidade baseada em interesses.</p>
    <h2>4. Suas escolhas</h2><p>Você pode apagar os dados armazenados pelo site nas configurações do navegador. Isso pode encerrar sua sessão e exigir um novo login. Quando houver ferramentas de consentimento para publicidade ou medição, elas serão apresentadas antes da ativação correspondente.</p>
    <h2>5. Dúvidas</h2><p>Para falar sobre privacidade, cookies ou publicidade, entre em contato pelo e-mail <a href={"mailto:" + supportEmail}>{supportEmail}</a>.</p>
  </DocumentPage>;
}

export function PrivacyPage() {
  return <DocumentPage eyebrow="TRANSPARÊNCIA" title="Política de Privacidade" intro="Como o Devvo coleta, usa, protege e permite que você gerencie informações relacionadas à sua conta.">
    <p className="document-date">Última atualização: agosto de 2026</p>
    <h2>1. Quem somos</h2><p>O Devvo é uma plataforma de aprendizado de programação disponível na web e em aplicativo. Para dúvidas sobre esta política ou sobre seus dados, fale com <a href={"mailto:" + supportEmail}>{supportEmail}</a>.</p>
    <h2>2. Informações que podemos receber</h2><p>Quando você cria uma conta, podemos receber nome, e-mail, preferências de aprendizado e informações necessárias para autenticação. Enquanto você usa o produto, registramos progresso, unidades concluídas, respostas, conquistas e configurações da conta para manter a experiência funcionando.</p>
    <h2>3. Como usamos essas informações</h2><p>Usamos os dados para autenticar sua conta, salvar seu progresso, personalizar a trilha, exibir recursos sociais escolhidos por você, responder a solicitações de suporte, proteger o serviço e entender como melhorar o produto.</p>
    <h2>4. Compartilhamento</h2><p>Não vendemos informações pessoais. Podemos usar fornecedores que prestam serviços de infraestrutura, autenticação, comunicação ou monitoramento técnico, sempre conforme a necessidade do serviço. Quando você escolhe entrar com uma conta externa, o provedor correspondente pode processar dados de acordo com a própria política.</p>
    <h2>5. Perfil e recursos sociais</h2><p>Alguns recursos, como nome de usuário, avatar, conquistas e ranking, podem ficar visíveis para outros participantes conforme o funcionamento do produto. Evite incluir informações sensíveis em campos públicos.</p>
    <h2>6. Armazenamento e segurança</h2><p>Adotamos medidas técnicas e organizacionais razoáveis para proteger as informações. Nenhum serviço conectado à internet é completamente imune a riscos; por isso, mantenha sua senha em segredo e avise a equipe sobre qualquer atividade suspeita.</p>
    <h2>7. Cookies, anúncios e escolhas</h2><p>O Devvo pode usar armazenamento local e tecnologias semelhantes para autenticação e funcionamento. Se exibirmos anúncios do Google, terceiros, incluindo o Google, poderão usar cookies de publicidade para veicular anúncios baseados em visitas anteriores ao Devvo ou a outros sites. Você poderá desativar a publicidade personalizada nas <a href="https://adssettings.google.com/" target="_blank" rel="noreferrer">Configurações de anúncios</a> ou consultar <a href="https://www.aboutads.info/choices/" target="_blank" rel="noreferrer">aboutads.info</a>.</p>
    <h2>8. Seus direitos</h2><p>Você pode pedir acesso, correção ou exclusão das informações associadas à sua conta. Envie a solicitação para <a href={"mailto:" + supportEmail}>{supportEmail}</a>; podemos pedir informações mínimas para confirmar a identidade antes de atender ao pedido.</p>
    <h2>9. Alterações</h2><p>Podemos atualizar esta política quando o produto ou as exigências legais mudarem. A data no início do documento indica a versão mais recente.</p>
  </DocumentPage>;
}
