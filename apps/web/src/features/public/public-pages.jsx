import { ArrowRight, Mail } from "lucide-react";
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

function PublicHero({ title, children }) {
  return (
    <section className="public-hero public-container">
      <h1>{title}</h1>
      {children}
    </section>
  );
}

function DocumentPage({ title, intro, children }) {
  return (
    <PublicPage className="document-page">
      <PublicHero title={title}>
        <p>{intro}</p>
      </PublicHero>
      <article className="public-document public-container">{children}</article>
    </PublicPage>
  );
}

export function AboutPage() {
  return (
    <PublicPage className="about-page">
      <PublicHero title="Prática constante para dominar lógica e código.">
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
        <div className="about-open-columns">
          <div className="about-col">
            <span className="about-col-num">01</span>
            <h2>Explicações diretas ao ponto</h2>
            <p>
              Sem rodeios acadêmicos. Cada módulo introduz um conceito de forma objetiva e mostra imediatamente como ele
              se comporta no código real.
            </p>
          </div>
          <div className="about-col">
            <span className="about-col-num">02</span>
            <h2>Exercícios com justificativa</h2>
            <p>
              Saber qual alternativa está certa não basta. Nossos exercícios explicam passo a passo como o interpretador
              avalia a expressão ou função.
            </p>
          </div>
          <div className="about-col">
            <span className="about-col-num">03</span>
            <h2>Hábito diário sustentável</h2>
            <p>
              Quinze minutos bem aproveitados todos os dias constroem mais base do que maratonas esporádicas. A ofensiva
              e as metas diárias ajudam a manter a constância.
            </p>
          </div>
        </div>
      </section>

      <section className="public-container public-section about-platform-section">
        <h2>Na web ou no aplicativo Android</h2>
        <p>
          A trilha de JavaScript conta com 50 módulos progressivos. Além das lições e práticas, você conta com histórico
          completo de estudo, sistema de ligas semanais, lista de amigos, conquistas e personalização de perfil.
        </p>
        <div className="public-hero-actions">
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
      <PublicHero title="Como podemos ajudar você?">
        <p>
          Se você encontrou algum erro em uma questão, teve problemas de acesso na conta ou quer sugerir melhorias para
          a plataforma, fale diretamente com a nossa equipe.
        </p>
      </PublicHero>

      <section className="public-container public-section">
        <div className="contact-open-columns">
          <div className="contact-col">
            <h2>Suporte geral e sugestões</h2>
            <p>
              Dúvidas sobre funcionamento das trilhas, sincronização de progresso entre web e app, relato de bugs ou
              feedback sobre exercícios.
            </p>
            <a className="text-link" href={"mailto:" + supportEmail}>
              {supportEmail} <ArrowRight size={16} />
            </a>
          </div>

          <div className="contact-col">
            <h2>Privacidade e dados da conta</h2>
            <p>
              Solicitações relacionadas à LGPD, esclarecimentos sobre dados armazenados, alteração cadastral ou pedidos
              de exclusão definitiva de conta.
            </p>
            <a className="text-link" href={"mailto:" + supportEmail + "?subject=Privacidade%20-%20Devvo"}>
              Solicitar atendimento sobre dados <ArrowRight size={16} />
            </a>
          </div>
        </div>

        <p className="contact-plain-note">
          Ao relatar um problema técnico, informe o e-mail da sua conta e se o erro ocorreu no navegador ou no
          aplicativo Android. Nunca envie sua senha por e-mail.
        </p>
      </section>
    </PublicPage>
  );
}

export function FaqPage() {
  return (
    <PublicPage className="faq-page">
      <PublicHero title="Perguntas frequentes">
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

      <section className="public-container public-section">
        <h2>Não encontrou o que procurava?</h2>
        <p className="public-cta-text">Envie uma mensagem para nossa equipe de suporte e responderemos o mais rápido possível.</p>
        <div className="public-hero-actions">
          <a className="primary-button" href={"mailto:" + supportEmail}>
            Enviar e-mail <Mail size={17} />
          </a>
        </div>
      </section>
    </PublicPage>
  );
}

export function GuidePage() {
  return (
    <PublicPage className="guide-page">
      <PublicHero title="Guia prático de fundamentos de JavaScript">
        <p>
          Uma leitura direta para você entender variáveis, estruturas de decisão e funções antes de partir para os
          exercícios práticos.
        </p>
      </PublicHero>

      <article className="guide-document public-container">
        <aside className="guide-summary">
          <strong>Capítulos</strong>
          <a href="#variaveis">01. Dados e variáveis</a>
          <a href="#decisoes">02. Condições (if / else)</a>
          <a href="#funcoes">03. Funções e retorno</a>
          <a href="#proximo-passo">04. Praticar na trilha</a>
        </aside>

        <div className="guide-body">
          <p>
            Programar consiste em receber informações, aplicar regras lógicas e devolver um resultado. Em JavaScript,
            toda aplicação apoia-se em três pilares iniciais: armazenar dados, tomar decisões e organizar tarefas em
            funções.
          </p>

          <section id="variaveis">
            <h2>1. Dados e variáveis</h2>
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
            <h2>2. Decisões com condições</h2>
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
            <h2>3. Funções, parâmetros e retorno</h2>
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

          <section id="proximo-passo">
            <h2>Coloque esses conceitos em prática</h2>
            <p>
              No Devvo, você resolve questões interativas sobre cada um desses temas e acompanha sua evolução módulo a
              módulo.
            </p>
            <div className="public-hero-actions">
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
