import { ArrowRight, CheckCircle2, Code2, Mail, ShieldCheck, Smartphone } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { DevvoBrand } from "../../design-system";
import { faqItems, supportEmail } from "./public-content";
import "./public-pages.css";

export function PublicHeader() {
  return (
    <header className="public-header">
      <div className="public-header-inner">
        <DevvoBrand />
        <nav className="public-nav" aria-label="Navegação principal">
          <a href="/#metodo">Como funciona</a>
          <a href="/#trilhas">Currículo</a>
          <Link to="/guias/javascript">Guia JavaScript</Link>
          <Link to="/sobre">Sobre</Link>
          <Link to="/faq">FAQ</Link>
        </nav>
        <div className="public-header-actions">
          <Link className="public-login-link" to="/entrar">
            Entrar
          </Link>
          <Link className="primary-button nav-cta-button" to="/criar-conta">
            Criar conta
          </Link>
        </div>
      </div>
    </header>
  );
}

export function PublicFooter() {
  return (
    <footer className="public-footer">
      <div className="public-footer-inner">
        <div className="public-footer-main">
          <div className="public-footer-brand">
            <DevvoBrand />
            <p>Aprendizado prático de programação com trilhas diretas, exercícios interativos e progresso sincronizado.</p>
          </div>
          <div className="public-footer-links">
            <div>
              <strong>Produto</strong>
              <a href="/#metodo">Como funciona</a>
              <a href="/#trilhas">Trilha JavaScript</a>
              <Link to="/guias/javascript">Guia gratuito de JS</Link>
              <Link to="/faq">Perguntas frequentes</Link>
            </div>
            <div>
              <strong>Institucional</strong>
              <Link to="/sobre">Sobre o Devvo</Link>
              <Link to="/contato">Fale conosco</Link>
              <Link to="/entrar">Entrar na conta</Link>
              <Link to="/criar-conta">Criar conta grátis</Link>
            </div>
            <div>
              <strong>Legal e Privacidade</strong>
              <Link to="/privacy">Política de Privacidade</Link>
              <Link to="/cookies">Cookies e anúncios</Link>
              <Link to="/termos">Termos de uso</Link>
            </div>
          </div>
        </div>
        <div className="public-footer-bottom">
          <span>© {new Date().getFullYear()} Devvo. Todos os direitos reservados.</span>
          <a href={"mailto:" + supportEmail}>{supportEmail}</a>
        </div>
      </div>
    </footer>
  );
}

export function PublicPage({ children, className = "" }) {
  return (
    <main className={"public-page" + (className ? " " + className : "")}>
      <PublicHeader />
      {children}
      <PublicFooter />
    </main>
  );
}

function PublicHero({ label, title, children }) {
  return (
    <section className="public-hero public-container">
      {label && <span className="public-page-tag">{label}</span>}
      <h1>{title}</h1>
      {children}
    </section>
  );
}

function DocumentPage({ label, title, intro, children }) {
  return (
    <PublicPage className="document-page">
      <PublicHero label={label} title={title}>
        <p>{intro}</p>
      </PublicHero>
      <article className="public-document public-container">{children}</article>
    </PublicPage>
  );
}

export function AboutPage() {
  return (
    <PublicPage className="about-page">
      <PublicHero label="Sobre o projeto" title="Prática constante para quem quer dominar lógica e código.">
        <p>
          O Devvo nasceu para resolver uma dificuldade comum de quem estuda programação: assistir a horas de aulas
          teóricas, mas travar na hora de ler um trecho de código ou estruturar uma função simples.
        </p>
        <div className="public-hero-actions">
          <Link className="primary-button" to="/criar-conta">
            Começar a estudar <ArrowRight size={18} />
          </Link>
          <Link className="secondary-button" to="/guias/javascript">
            Conhecer o Guia JavaScript
          </Link>
        </div>
      </PublicHero>

      <section className="public-container public-section">
        <div className="about-principles-grid">
          <article className="about-card">
            <span className="about-card-num">01</span>
            <h2>Explicações diretas ao ponto</h2>
            <p>
              Sem rodeios acadêmicos. Cada módulo introduz um conceito de forma objetiva e mostra imediatamente como ele
              se comporta no código real.
            </p>
          </article>
          <article className="about-card">
            <span className="about-card-num">02</span>
            <h2>Exercícios com justificativa</h2>
            <p>
              Saber qual alternativa está certa não basta. Nossos exercícios explicam passo a passo como o interpretador
              avalia a expressão ou função.
            </p>
          </article>
          <article className="about-card">
            <span className="about-card-num">03</span>
            <h2>Hábito diário sustentável</h2>
            <p>
              Quinze minutos bem aproveitados todos os dias constroem mais base do que maratonas esporádicas. A ofensiva
              e as metas diárias ajudam a manter a constância.
            </p>
          </article>
        </div>
      </section>

      <section className="public-container public-section about-platform-box">
        <div>
          <h2>Na web ou no aplicativo Android</h2>
          <p>
            A trilha de JavaScript conta com 50 módulos progressivos. Além das lições e práticas, você conta com
            histórico completo de estudo, sistema de ligas semanais, lista de amigos, conquistas e personalização de
            perfil.
          </p>
          <div className="about-platform-badges">
            <span>
              <Code2 size={16} /> 50 módulos de JavaScript
            </span>
            <span>
              <Smartphone size={16} /> Sincronizado com o app Android
            </span>
          </div>
        </div>
        <div className="about-platform-action">
          <Link className="primary-button" to="/criar-conta">
            Criar minha conta <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </PublicPage>
  );
}

export function ContactPage() {
  return (
    <PublicPage className="contact-page">
      <PublicHero label="Suporte e contato" title="Como podemos ajudar você?">
        <p>
          Se você encontrou algum erro em uma questão, teve problemas de acesso na conta ou quer sugerir melhorias para
          a plataforma, fale diretamente com a nossa equipe.
        </p>
      </PublicHero>

      <section className="public-container public-section contact-grid">
        <article className="contact-card">
          <span className="public-icon green">
            <Mail size={20} />
          </span>
          <h2>Suporte geral e sugestões</h2>
          <p>
            Dúvidas sobre funcionamento das trilhas, sincronização de progresso entre web e app, relato de bugs ou
            feedback sobre exercícios.
          </p>
          <a className="secondary-button" href={"mailto:" + supportEmail}>
            {supportEmail} <ArrowRight size={16} />
          </a>
        </article>

        <article className="contact-card">
          <span className="public-icon purple">
            <ShieldCheck size={20} />
          </span>
          <h2>Privacidade e dados da conta</h2>
          <p>
            Solicitações relacionadas à LGPD, esclarecimentos sobre dados armazenados, alteração cadastral ou pedidos de
            exclusão definitiva de conta.
          </p>
          <a className="secondary-button" href={"mailto:" + supportEmail + "?subject=Privacidade%20-%20Devvo"}>
            Solicitar atendimento <ArrowRight size={16} />
          </a>
        </article>
      </section>

      <section className="public-container contact-note">
        <CheckCircle2 size={20} />
        <p>
          Dica: ao relatar um problema técnico, informe o e-mail da sua conta e se o erro ocorreu no navegador ou no
          aplicativo Android. Nunca envie sua senha por e-mail.
        </p>
      </section>
    </PublicPage>
  );
}

export function FaqPage() {
  return (
    <PublicPage className="faq-page">
      <PublicHero label="Central de dúvidas" title="Perguntas frequentes">
        <p>Tire suas dúvidas sobre a trilha de JavaScript, a sincronização com o aplicativo e o funcionamento da conta.</p>
      </PublicHero>

      <section className="public-container faq-list">
        {faqItems.map((item) => (
          <details key={item.question}>
            <summary>
              <span>{item.question}</span>
              <b aria-hidden="true">+</b>
            </summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </section>

      <section className="public-container public-cta">
        <div>
          <h2>Não encontrou o que procurava?</h2>
          <p>Envie uma mensagem para nossa equipe de suporte e responderemos o mais rápido possível.</p>
        </div>
        <a className="primary-button" href={"mailto:" + supportEmail}>
          Enviar e-mail <Mail size={17} />
        </a>
      </section>
    </PublicPage>
  );
}

export function GuidePage() {
  return (
    <PublicPage className="guide-page">
      <PublicHero label="Material de estudo aberto" title="Guia prático de fundamentos de JavaScript">
        <p>
          Uma leitura direta para você entender variáveis, estruturas de decisão e funções antes de partir para os
          exercícios práticos.
        </p>
      </PublicHero>

      <article className="guide-document public-container">
        <aside className="guide-summary">
          <strong>Capítulos do guia</strong>
          <a href="#variaveis">1. Dados e variáveis</a>
          <a href="#decisoes">2. Condições (if / else)</a>
          <a href="#funcoes">3. Funções e retorno</a>
          <a href="#proximo-passo">4. Praticar na trilha</a>
        </aside>

        <div className="guide-body">
          <p>
            Programar consiste em receber informações, aplicar regras lógicas e devolver um resultado. Em JavaScript,
            toda aplicação — da mais simples à mais complexa — apoia-se em três pilares iniciais: armazenar dados,
            tomar decisões e organizar tarefas em funções.
          </p>

          <section id="variaveis">
            <span className="guide-step-tag">Capítulo 01</span>
            <h2>Dados e variáveis</h2>
            <p>
              Uma variável serve para dar um nome legível a um valor na memória. Em JavaScript moderno, usamos{" "}
              <code>const</code> para valores que não serão reatribuídos e <code>let</code> quando o valor precisa mudar
              ao longo da execução.
            </p>
            <pre>
              <code>{`const curso = "JavaScript";\nlet modulosConcluidos = 3;\n\nmodulosConcluidos = modulosConcluidos + 1;\nconsole.log(curso, modulosConcluidos); // "JavaScript" 4`}</code>
            </pre>
            <p>
              Repare que textos (<em>strings</em>) ficam entre aspas, enquanto números são escritos diretamente para que
              possam participar de cálculos matemáticos.
            </p>
          </section>

          <section id="decisoes">
            <span className="guide-step-tag">Capítulo 02</span>
            <h2>Decisões com condições</h2>
            <p>
              Para que um programa reaja a diferentes situações, usamos estruturas condicionais como <code>if</code> e{" "}
              <code>else</code>. Elas avaliam se uma comparação é verdadeira (<code>true</code>) ou falsa (
              <code>false</code>).
            </p>
            <pre>
              <code>{`const pontuacao = 85;\n\nif (pontuacao >= 70) {\n  console.log("Unidade aprovada!");\n} else {\n  console.log("Revise a lição e tente novamente.");\n}`}</code>
            </pre>
            <p>
              Como <code>85 &gt;= 70</code> resulta em <code>true</code>, apenas o primeiro bloco dentro das chaves é
              executado.
            </p>
          </section>

          <section id="funcoes">
            <span className="guide-step-tag">Capítulo 03</span>
            <h2>Funções, parâmetros e retorno</h2>
            <p>
              Funções agrupam um conjunto de instruções para que você possa reutilizá-lo quantas vezes quiser sem
              duplicar código. Os <strong>parâmetros</strong> funcionam como variáveis de entrada, e o comando{" "}
              <code>return</code> define qual valor a função entrega de volta.
            </p>
            <pre>
              <code>{`function calcularPorcentagem(concluidos, total) {\n  return (concluidos / total) * 100;\n}\n\nconst progresso = calcularPorcentagem(13, 50);\nconsole.log(progresso); // 26`}</code>
            </pre>
            <p>
              Dominar a diferença entre apenas exibir algo no console (<code>console.log</code>) e efetivamente retornar
              um valor (<code>return</code>) é um dos passos mais importantes para avançar na linguagem.
            </p>
          </section>

          <section id="proximo-passo" className="guide-callout">
            <div>
              <h2>Coloque esses conceitos em prática</h2>
              <p>
                No Devvo, você resolve questões interativas sobre cada um desses temas e acompanha sua evolução módulo a
                módulo.
              </p>
              <Link className="primary-button" to="/criar-conta">
                Começar exercícios gratuitos <ArrowRight size={17} />
              </Link>
            </div>
          </section>
        </div>
      </article>
    </PublicPage>
  );
}

export function TermsPage() {
  return (
    <DocumentPage
      label="Documentação legal"
      title="Termos de Uso"
      intro="Regras e condições para utilização da plataforma web e do aplicativo Devvo."
    >
      <p className="document-date">Última atualização: agosto de 2026</p>
      <h2>1. O serviço</h2>
      <p>
        O Devvo oferece conteúdo educativo e recursos de prática de programação na web e em aplicativo móvel. O serviço
        pode receber melhorias, correções e novos conteúdos ao longo do tempo.
      </p>
      <h2>2. Sua conta</h2>
      <p>
        Você é responsável por fornecer informações verdadeiras, manter seus dados de acesso protegidos e avisar a
        equipe quando suspeitar de uso indevido da conta. A conta é pessoal e não deve ser compartilhada para burlar
        limites ou manipular rankings.
      </p>
      <h2>3. Uso aceitável</h2>
      <p>
        Não use o Devvo para tentar acessar contas de outras pessoas, automatizar requisições abusivas, interferir no
        funcionamento do serviço, publicar conteúdo ilegal ou infringir direitos de terceiros.
      </p>
      <h2>4. Conteúdo e aprendizado</h2>
      <p>
        As explicações e exercícios são materiais de apoio educativo. Eles não constituem certificação formal ou
        garantia de emprego. O progresso depende da dedicação e prática de cada estudante.
      </p>
      <h2>5. Disponibilidade</h2>
      <p>
        Trabalhamos para manter o serviço acessível de forma contínua, mas podem ocorrer pausas técnicas para manutenção
        ou atualização de infraestrutura.
      </p>
      <h2>6. Encerramento e contato</h2>
      <p>
        Você pode solicitar a exclusão da sua conta e dos dados associados a qualquer momento. Para dúvidas sobre estes
        termos, escreva para <a href={"mailto:" + supportEmail}>{supportEmail}</a>.
      </p>
    </DocumentPage>
  );
}

export function CookiesPage() {
  return (
    <DocumentPage
      label="Documentação legal"
      title="Política de Cookies"
      intro="Como utilizamos armazenamento local e cookies para autenticação, segurança e melhoria da plataforma."
    >
      <p className="document-date">Última atualização: agosto de 2026</p>
      <h2>1. Armazenamento essencial</h2>
      <p>
        Na versão web, o Devvo utiliza o armazenamento local do navegador (Local Storage) para manter seus tokens de
        sessão ativos e permitir que você navegue pela plataforma sem precisar fazer login a cada página.
      </p>
      <h2>2. Medição e desempenho</h2>
      <p>
        Podemos utilizar ferramentas de análise técnica para identificar erros de carregamento e entender quais módulos
        precisam de melhorias, sempre respeitando as diretrizes da nossa Política de Privacidade.
      </p>
      <h2>3. Publicidade</h2>
      <p>
        Caso anúncios do Google sejam exibidos, o Google e seus parceiros poderão utilizar cookies para apresentar
        anúncios com base em visitas anteriores. Você pode gerenciar ou desativar a personalização nas{" "}
        <a href="https://adssettings.google.com/" target="_blank" rel="noreferrer">
          Configurações de anúncios do Google
        </a>{" "}
        ou em{" "}
        <a href="https://www.aboutads.info/choices/" target="_blank" rel="noreferrer">
          aboutads.info
        </a>
        .
      </p>
      <h2>4. Gerenciamento pelo usuário</h2>
      <p>
        Você pode limpar os dados do site a qualquer momento nas configurações do seu navegador. Ao fazer isso, sua
        sessão atual será encerrada e será necessário entrar novamente.
      </p>
      <h2>5. Dúvidas</h2>
      <p>
        Para questões sobre privacidade ou cookies, entre em contato pelo endereço{" "}
        <a href={"mailto:" + supportEmail}>{supportEmail}</a>.
      </p>
    </DocumentPage>
  );
}

export function PrivacyPage() {
  return (
    <DocumentPage
      label="Documentação legal"
      title="Política de Privacidade"
      intro="Transparência sobre quais dados coletamos, por que precisamos deles e como você controla suas informações."
    >
      <p className="document-date">Última atualização: agosto de 2026</p>
      <h2>1. Quem somos</h2>
      <p>
        O Devvo é uma plataforma de ensino prático de programação disponível na web e em aplicativo Android. Para tratar
        de qualquer assunto referente aos seus dados pessoais, entre em contato pelo e-mail{" "}
        <a href={"mailto:" + supportEmail}>{supportEmail}</a>.
      </p>
      <h2>2. Dados coletados</h2>
      <p>
        Ao criar uma conta, coletamos seu nome, endereço de e-mail, credenciais de autenticação e preferências iniciais
        de estudo (como nível de experiência e meta diária). Durante o uso, registramos as unidades concluídas, XP,
        ofensiva e conquistas para sincronizar seu progresso.
      </p>
      <h2>3. Finalidade do tratamento</h2>
      <p>
        Utilizamos suas informações exclusivamente para autenticar seu acesso, salvar seu histórico de aprendizado entre
        dispositivos, exibir sua posição nos rankings e oferecer suporte técnico quando solicitado.
      </p>
      <h2>4. Compartilhamento de informações</h2>
      <p>
        Não comercializamos dados pessoais. Compartilhamos apenas o estritamente necessário com provedores de
        infraestrutura em nuvem e autenticação (como Google OAuth, quando acionado pelo usuário) para operação do
        serviço.
      </p>
      <h2>5. Perfil público e recursos sociais</h2>
      <p>
        Seu nome de exibição, foto ou iniciais de perfil, nível e pontuação de XP aparecem nas tabelas de classificação
        (Ligas e Ranking Global) e na busca de amigos dentro da plataforma.
      </p>
      <h2>6. Segurança</h2>
      <p>
        Adotamos práticas modernas de criptografia de senhas e comunicação segura via HTTPS. Recomendamos que você
        utilize uma senha exclusiva e nunca a compartilhe com terceiros.
      </p>
      <h2>7. Cookies e serviços de terceiros</h2>
      <p>
        Utilizamos armazenamento local para manter sua sessão autenticada. Quando houver exibição de anúncios via Google
        AdSense, cookies de terceiros poderão ser utilizados conforme descrito em nossa Política de Cookies. Você pode
        ajustar suas preferências nas{" "}
        <a href="https://adssettings.google.com/" target="_blank" rel="noreferrer">
          Configurações de anúncios
        </a>
        .
      </p>
      <h2>8. Seus direitos (LGPD)</h2>
      <p>
        Você tem direito de solicitar acesso, correção ou exclusão definitiva da sua conta e de todos os dados
        associados. O pedido pode ser feito diretamente pelo aplicativo ou enviando um e-mail para{" "}
        <a href={"mailto:" + supportEmail}>{supportEmail}</a>.
      </p>
    </DocumentPage>
  );
}
