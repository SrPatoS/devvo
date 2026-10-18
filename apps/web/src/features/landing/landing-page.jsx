import { ArrowRight, Download } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { faqItems } from "../public/public-content";
import { PublicFooter, PublicHeader } from "../public/public-pages";
import "./landing.css";

const curriculumModules = [
  {
    number: "01",
    title: "Variáveis, tipos e operadores",
    summary: "Como guardar valores com const e let, diferenciar strings, números e booleanos e combinar expressões.",
  },
  {
    number: "02",
    title: "Condições e controle de fluxo",
    summary: "Estruturas if/else, operadores lógicos e tomada de decisão no código.",
  },
  {
    number: "03",
    title: "Laços de repetição",
    summary: "Como repetir tarefas com for e while, percorrer sequências e controlar iterações.",
  },
  {
    number: "04",
    title: "Funções, parâmetros e escopo",
    summary: "Criação de blocos reutilizáveis, passagem de argumentos, return e visibilidade de variáveis.",
  },
  {
    number: "05",
    title: "Arrays e objetos",
    summary: "Modelagem de listas e estruturas de dados, acesso a propriedades e métodos essenciais.",
  },
  {
    number: "06",
    title: "Assincronismo, módulos e erros",
    summary: "Promises, async/await, tratamento com try/catch e organização do código em arquivos.",
  },
];

const appScreens = [
  {
    image: "/screenshots/3dae3d68-fa9e-4f70-a7d9-88e2b18f9735.jpg",
    title: "Painel e meta diária",
    description: "Acompanhe sua ofensiva, desafios do dia e o progresso na trilha.",
  },
  {
    image: "/screenshots/d41e2b88-f993-4e0d-b349-d3da2b675597.jpg",
    title: "Mapa de unidades",
    description: "Avance módulo por módulo em uma sequência clara.",
  },
  {
    image: "/screenshots/da36b56f-9b85-4558-88e4-c937b409e29f.jpg",
    title: "Prática com explicação",
    description: "Entenda o porquê de cada resposta antes de ir para a próxima questão.",
  },
];

export function LandingPage() {
  return (
    <main className="landing-page">
      <PublicHeader />

      <section className="landing-hero public-container" id="inicio">
        <h1>Aprenda JavaScript praticando todos os dias.</h1>

        <p className="landing-lead">
          Lições diretas, desafios de código e uma trilha estruturada do zero ao assincronismo. Estude pelo navegador
          ou no aplicativo Android com o progresso sincronizado.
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
            <Download size={17} /> Baixar no Android
          </a>
          <Link className="text-button" to="/entrar">
            Já tenho conta
          </Link>
        </div>
      </section>

      <section className="landing-section public-container" id="produto">
        <div className="section-intro">
          <h2>Feito para criar hábito, na web e no celular</h2>
          <p>
            Use a mesma conta no computador ou no aplicativo. Cada sessão leva poucos minutos e continua exatamente do
            módulo em que você parou.
          </p>
        </div>

        <div className="screenshots-showcase">
          {appScreens.map((screen) => (
            <figure className="screenshot-item" key={screen.title}>
              <div className="screenshot-image-wrap">
                <img src={screen.image} alt={screen.title} loading="lazy" />
              </div>
              <figcaption>
                <strong>{screen.title}</strong>
                <span>{screen.description}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="landing-section public-container" id="metodo">
        <div className="section-intro">
          <h2>Como funciona</h2>
          <p>
            Sem vídeos longos. Cada unidade combina leitura rápida, leitura de código e exercícios práticos.
          </p>
        </div>

        <div className="method-columns">
          <div className="method-col">
            <span className="method-num">01</span>
            <h3>Um conceito por vez</h3>
            <p>
              Variáveis, condições, loops e funções são apresentados em explicações curtas com exemplos diretos de
              JavaScript.
            </p>
          </div>

          <div className="method-col">
            <span className="method-num">02</span>
            <h3>Prática ativa</h3>
            <p>
              Você analisa trechos de código, prevê saídas e responde questões antes de avançar para o próximo módulo.
            </p>
          </div>

          <div className="method-col">
            <span className="method-num">03</span>
            <h3>Feedback imediato</h3>
            <p>
              Acertando ou errando, você vê na hora a explicação lógica da questão e acumula XP na sua meta diária.
            </p>
          </div>
        </div>
      </section>

      <section className="landing-section public-container" id="trilhas">
        <div className="section-intro">
          <h2>Currículo de JavaScript</h2>
          <p>
            São 50 módulos divididos em 6 etapas fundamentais para você ler e escrever código com segurança.
          </p>
        </div>

        <div className="curriculum-open-list">
          {curriculumModules.map((mod) => (
            <div className="curriculum-row" key={mod.number}>
              <span className="curriculum-row-num">{mod.number}</span>
              <h3>{mod.title}</h3>
              <p>{mod.summary}</p>
            </div>
          ))}
        </div>

        <div className="curriculum-footer-link">
          <Link className="text-link" to="/guias/javascript">
            Ler o guia introdutório gratuito de JavaScript <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <section className="landing-section public-container" id="faq">
        <div className="section-header-inline">
          <h2>Perguntas frequentes</h2>
          <Link className="text-link" to="/faq">
            Ver todas <ArrowRight size={16} />
          </Link>
        </div>

        <div className="open-faq-list">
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

      <section className="landing-cta-section public-container">
        <h2>Comece pelo primeiro módulo hoje.</h2>
        <p>Crie sua conta gratuita e pratique JavaScript no seu ritmo.</p>
        <div className="hero-actions">
          <Link className="primary-button" to="/criar-conta">
            Criar conta grátis <ArrowRight size={18} />
          </Link>
          <Link className="text-button" to="/entrar">
            Entrar na minha conta
          </Link>
        </div>
      </section>

      <PublicFooter />
    </main>
  );
}
