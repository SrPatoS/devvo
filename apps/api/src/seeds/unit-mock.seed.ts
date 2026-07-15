import { v7 as uuidv7 } from "uuid";
import { LanguageModuleModel } from "../modules/language-module/language-module.schema";
import {
  UnitModuleModel,
  QuestionType,
} from "../modules/unit-module/unit-module.schema";
import { languageSeed } from "./language.seed";

const colorPalette = ["#1CB0F6", "#58CC02", "#FF9600", "#CE82FF", "#FF4B4B"];

export async function seedMockModules() {
  console.log("🌱 Starting mock unit seed...");

  console.log("Ensuring languages exist...");
  await languageSeed();

  const languageDoc = await LanguageModuleModel.findOne({ name: "JavaScript" });
  if (!languageDoc) {
    throw new Error("JavaScript language not found");
  }

  console.log("Seeding units (upsert mode)...");

  const mockData = [
    // ── INICIANTE (10 Unidades) ──
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d01",
      title: "Introdução ao JavaScript",
      icon: "FileCode",
      description: "Fundamentos básicos da linguagem",
      difficultyLevel: "BEGINNER",
      lesson: {
        title: "Variáveis e Tipos",
        practiceText: "Vamos testar o que você aprendeu?",
        practiceXP: 20,
        practiceExercises: 2,
      },
      practice: {
        title: "Praticando Variáveis",
        questions: [
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question: "Qual palavra-chave usamos para variáveis que NÃO mudam?",
            options: ["let", "const", "var", "change"],
            correctAnswer: 1,
            explanation: "const é usado para constantes.",
            order: 1,
          },
          {
            type: QuestionType.TRUE_FALSE,
            question: "JavaScript é uma linguagem de tipagem estática.",
            options: ["Verdadeiro", "Falso"],
            correctAnswer: 1,
            explanation: "JavaScript é dinamicamente tipado.",
            order: 2,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d02",
      title: "Estruturas de Controle",
      icon: "GitBranch",
      description: "Tomada de decisão e repetições",
      difficultyLevel: "BEGINNER",
      lesson: {
        title: "Condicionais e Loops",
        practiceText: "Pronto para os desafios?",
        practiceXP: 25,
        practiceExercises: 2,
      },
      practice: {
        title: "Desafio de Estruturas",
        questions: [
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question: "Qual operador completa o loop para imprimir de 0 a 4?",
            code: "for (let i = 0; i ___ 5; i++) { ... }",
            options: ["<", ">", "==", "<="],
            correctAnswer: 0,
            explanation:
              "O operador < garante que o loop pare antes de chegar a 5.",
            order: 1,
          },
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question: "Como verificamos se uma condição é verdadeira?",
            options: ["if", "for", "while", "do"],
            correctAnswer: 0,
            explanation: "Usamos if para checar condições.",
            order: 2,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d03",
      title: "Operadores Aritméticos",
      icon: "Calculator",
      description: "Fazendo cálculos matemáticos",
      difficultyLevel: "BEGINNER",
      lesson: {
        title: "Matemática no Código",
        practiceXP: 15,
        practiceExercises: 2,
      },
      practice: {
        title: "Cálculos e Lógica",
        questions: [
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question: "Qual o resultado de 10 % 3?",
            options: ["1", "3", "0", "3.33"],
            correctAnswer: 0,
            explanation: "O operador % retorna o resto da divisão.",
            order: 1,
          },
          {
            type: QuestionType.TRUE_FALSE,
            question: "O operador ++ incrementa o valor em 1.",
            options: ["Verdadeiro", "Falso"],
            correctAnswer: 0,
            explanation: "Exato, ++ aumenta o valor em uma unidade.",
            order: 2,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d04",
      title: "Strings e Texto",
      icon: "Type",
      description: "Manipulando sequências de caracteres",
      difficultyLevel: "BEGINNER",
      lesson: {
        title: "Trabalhando com Texto",
        practiceXP: 15,
        practiceExercises: 1,
      },
      practice: {
        title: "Desafio de Texto",
        questions: [
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question: "Como juntamos duas strings em JS?",
            options: ["Concatenação", "Fusão", "Linkagem", "Soma"],
            correctAnswer: 0,
            explanation: "Usamos o termo concatenação para unir textos.",
            order: 1,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d05",
      title: "Arrays Básicos",
      icon: "List",
      description: "Listas de informações",
      difficultyLevel: "BEGINNER",
      lesson: {
        title: "Minha Primeira Lista",
        practiceXP: 20,
        practiceExercises: 2,
      },
      practice: {
        title: "Organizando Dados",
        questions: [
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question: "Qual o primeiro índice de um array?",
            options: ["0", "1", "-1", "Nenhum"],
            correctAnswer: 0,
            explanation: "Arrays em JS começam no índice 0.",
            order: 1,
          },
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question: "Qual método adiciona um item ao final do array?",
            options: ["push", "pop", "shift", "add"],
            correctAnswer: 0,
            explanation: "Push adiciona ao final.",
            order: 2,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d06",
      title: "Objetos Simples",
      icon: "Box",
      description: "Estruturas de Chave e Valor",
      difficultyLevel: "BEGINNER",
      lesson: {
        title: "Dicionários e Objetos",
        practiceXP: 20,
        practiceExercises: 1,
      },
      practice: {
        title: "Entendendo Objetos",
        questions: [
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question:
              "Como acessamos a propriedade 'nome' de um objeto 'pessoa'?",
            options: [
              "pessoa.nome",
              "pessoa(nome)",
              "pessoa->nome",
              "pessoa['nome']",
            ],
            correctAnswer: 0,
            explanation: "Usamos a notação de ponto ou colchetes.",
            order: 1,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d07",
      title: "Funções Básicas",
      icon: "Zap",
      description: "Reutilizando blocos de lógica",
      difficultyLevel: "BEGINNER",
      lesson: { title: "Minhas Funções", practiceXP: 25, practiceExercises: 2 },
      practice: {
        title: "Prática de Funções",
        questions: [
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question: "Qual palavra-chave inicia uma função?",
            options: ["function", "def", "method", "func"],
            correctAnswer: 0,
            explanation: "Usamos function para declarar funções.",
            order: 1,
          },
          {
            type: QuestionType.TRUE_FALSE,
            question: "Uma função sempre deve retornar um valor.",
            options: ["Verdadeiro", "Falso"],
            correctAnswer: 1,
            explanation: "Não, funções podem apenas executar ações.",
            order: 2,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d08",
      title: "Booleanos e Lógica",
      icon: "Scale",
      description: "Trabalhando com verdadeiro ou falso",
      difficultyLevel: "BEGINNER",
      lesson: {
        title: "Lógica de Programação",
        practiceXP: 15,
        practiceExercises: 2,
      },
      practice: {
        title: "Tabela Verdade",
        questions: [
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question: "Qual o resultado de true && false?",
            options: ["true", "false", "null", "undefined"],
            correctAnswer: 1,
            explanation: "O operador && exige que ambos sejam verdadeiros.",
            order: 1,
          },
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question: "Qual o resultado de !false?",
            options: ["true", "false", "null", "error"],
            correctAnswer: 0,
            explanation: "O operador ! inverte o valor booleano.",
            order: 2,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d09",
      title: "Comentários no Código",
      icon: "MessageSquare",
      description: "Documentando seu código",
      difficultyLevel: "BEGINNER",
      lesson: {
        title: "Notas e Comentários",
        practiceXP: 10,
        practiceExercises: 1,
      },
      practice: {
        title: "Legibilidade",
        questions: [
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question: "Como fazemos um comentário de uma linha?",
            options: ["//", "/*", "##", "--"],
            correctAnswer: 0,
            explanation: "Usamos // para comentários rápidos.",
            order: 1,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d10",
      title: "Escopo Simples",
      icon: "Target",
      description: "Onde os dados ficam guardados",
      difficultyLevel: "BEGINNER",
      lesson: {
        title: "Escopo Global e Local",
        practiceXP: 20,
        practiceExercises: 1,
      },
      practice: {
        title: "Visibilidade de Dados",
        questions: [
          {
            type: QuestionType.TRUE_FALSE,
            question:
              "Variáveis dentro de uma função podem ser lidas fora dela.",
            options: ["Verdadeiro", "Falso"],
            correctAnswer: 1,
            explanation: "Variáveis locais são restritas ao seu escopo.",
            order: 1,
          },
        ],
      },
    },

    // ── INTERMEDIÁRIO (10 Unidades) ──
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d11",
      title: "Funções de Alta Ordem",
      icon: "FunctionSquare",
      description: "Funções que controlam outras funções",
      difficultyLevel: "INTERMEDIATE",
      lesson: {
        title: "Callbacks e HOFs",
        practiceXP: 30,
        practiceExercises: 2,
      },
      practice: {
        title: "Prática Intermediária",
        questions: [
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question: "Qual o símbolo usado em arrow functions?",
            options: ["->", "=>", ">>", "->>"],
            correctAnswer: 1,
            explanation: "Usamos => para arrow functions.",
            order: 1,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d12",
      title: "Assincronismo",
      icon: "Clock",
      description: "Gerenciando Promises e Async/Await",
      difficultyLevel: "INTERMEDIATE",
      lesson: {
        title: "Trabalhando com o Futuro",
        practiceXP: 35,
        practiceExercises: 2,
      },
      practice: {
        title: "Desafio Assíncrono",
        questions: [
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question: "Qual palavra-chave usamos para esperar uma Promise?",
            options: ["wait", "await", "stop", "hold"],
            correctAnswer: 1,
            explanation: "Await aguarda a resolução.",
            order: 1,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d13",
      title: "Métodos de Array: Map",
      icon: "Repeat",
      description: "Transformando listas de dados",
      difficultyLevel: "INTERMEDIATE",
      lesson: { title: "Poder do Map", practiceXP: 30, practiceExercises: 2 },
      practice: {
        title: "Transformando Listas",
        questions: [
          {
            type: QuestionType.TRUE_FALSE,
            question: "O método map altera o array original.",
            options: ["Verdadeiro", "Falso"],
            correctAnswer: 1,
            explanation: "Map retorna um NOVO array.",
            order: 1,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d14",
      title: "Métodos de Array: Filter",
      icon: "Filter",
      description: "Filtrando elementos específicos",
      difficultyLevel: "INTERMEDIATE",
      lesson: {
        title: "Lógica de Filtros",
        practiceXP: 30,
        practiceExercises: 2,
      },
      practice: {
        title: "Filtragem de Dados",
        questions: [
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question: "Filter retorna itens que resultam em...",
            options: ["true", "false", "null", "undefined"],
            correctAnswer: 0,
            explanation: "Ele mantém o que for verdadeiro.",
            order: 1,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d15",
      title: "Desestruturação",
      icon: "Scissors",
      description: "Extraindo dados de forma simples",
      difficultyLevel: "INTERMEDIATE",
      lesson: {
        title: "Atribuição Inteligente",
        practiceXP: 25,
        practiceExercises: 2,
      },
      practice: {
        title: "Extração de Dados",
        questions: [
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question: "Como desestruturamos 'x' de '{x: 10}'?",
            options: [
              "const {x} = obj",
              "const [x] = obj",
              "const x = obj.x",
              "const (x) = obj",
            ],
            correctAnswer: 0,
            explanation: "Usamos chaves para objetos.",
            order: 1,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d16",
      title: "Spread e Rest",
      icon: "Expand",
      description: "O poder dos três pontos (...)",
      difficultyLevel: "INTERMEDIATE",
      lesson: {
        title: "Expandindo Dados",
        practiceXP: 25,
        practiceExercises: 2,
      },
      practice: {
        title: "Operadores Avançados",
        questions: [
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question: "Para que serve o operador spread em arrays?",
            options: [
              "Copiar itens",
              "Apagar itens",
              "Inverter itens",
              "Soma total",
            ],
            correctAnswer: 0,
            explanation: "Spread espalha os elementos.",
            order: 1,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d17",
      title: "Classes e POO",
      icon: "Layers",
      description: "Orientação a Objetos no JS",
      difficultyLevel: "INTERMEDIATE",
      lesson: {
        title: "Classes e Objetos",
        practiceXP: 40,
        practiceExercises: 2,
      },
      practice: {
        title: "Modelagem de Código",
        questions: [
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question: "Como herdamos uma classe em JS?",
            options: ["extends", "inherits", "prototype", "using"],
            correctAnswer: 0,
            explanation: "Extends é a palavra-chave oficial.",
            order: 1,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d18",
      title: "Tratamento de Erros",
      icon: "AlertTriangle",
      description: "Lidando com falhas no código",
      difficultyLevel: "INTERMEDIATE",
      lesson: {
        title: "Try/Catch e Exceções",
        practiceXP: 30,
        practiceExercises: 2,
      },
      practice: {
        title: "Código Resiliente",
        questions: [
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question: "Onde o erro capturado é tratado?",
            options: ["try", "catch", "finally", "throw"],
            correctAnswer: 1,
            explanation: "Catch captura e trata o erro.",
            order: 1,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d19",
      title: "Armazenamento Local",
      icon: "Database",
      description: "Guardando dados no navegador",
      difficultyLevel: "INTERMEDIATE",
      lesson: { title: "LocalStorage", practiceXP: 30, practiceExercises: 2 },
      practice: {
        title: "Guardando Informações",
        questions: [
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question: "LocalStorage salva dados em qual formato?",
            options: ["String", "Objeto", "Number", "Array"],
            correctAnswer: 0,
            explanation: "Tudo no storage vira string.",
            order: 1,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d20",
      title: "Módulos (ESM)",
      icon: "Share2",
      description: "Organizando seu projeto em arquivos",
      difficultyLevel: "INTERMEDIATE",
      lesson: {
        title: "Importação e Exportação",
        practiceXP: 30,
        practiceExercises: 2,
      },
      practice: {
        title: "Arquitetura de Arquivos",
        questions: [
          {
            type: QuestionType.TRUE_FALSE,
            question: "Podemos ter vários 'export default' por arquivo.",
            options: ["Verdadeiro", "Falso"],
            correctAnswer: 1,
            explanation: "Apenas UM export default é permitido.",
            order: 1,
          },
        ],
      },
    },

    // ── AVANÇADO (10 Unidades) ──
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d21",
      title: "Arquitetura e Performance",
      icon: "Zap",
      description: "Otimizações de alto nível",
      difficultyLevel: "ADVANCED",
      lesson: {
        title: "Gestão de Memória",
        practiceXP: 50,
        practiceExercises: 2,
      },
      practice: {
        title: "Desafio de Performance",
        questions: [
          {
            type: QuestionType.TRUE_FALSE,
            question: "Vazamentos de memória causam lentidão.",
            options: ["Verdadeiro", "Falso"],
            correctAnswer: 0,
            explanation: "Sim, consomem RAM sem necessidade.",
            order: 1,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d22",
      title: "Closures e Escopo Léxico",
      icon: "ShieldCheck",
      description: "Privacidade e funções internas",
      difficultyLevel: "ADVANCED",
      lesson: {
        title: "Entendendo Closures",
        practiceXP: 55,
        practiceExercises: 2,
      },
      practice: {
        title: "Segurança de Escopo",
        questions: [
          {
            type: QuestionType.TRUE_FALSE,
            question: "Closures lembram do ambiente onde foram criadas.",
            options: ["Verdadeiro", "Falso"],
            correctAnswer: 0,
            explanation: "Correto, elas mantêm acesso ao escopo léxico.",
            order: 1,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d23",
      title: "Protótipos e Herança",
      icon: "Cpu",
      description: "O funcionamento interno do JS",
      difficultyLevel: "ADVANCED",
      lesson: {
        title: "Cadeia de Protótipos",
        practiceXP: 60,
        practiceExercises: 2,
      },
      practice: {
        title: "Engrenagens do Motor",
        questions: [
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question: "Onde o JS busca métodos não encontrados no objeto?",
            options: ["No protótipo", "No global", "No null", "No constructor"],
            correctAnswer: 0,
            explanation: "Ele sobe a cadeia de protótipos.",
            order: 1,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d24",
      title: "Event Loop e Microtasks",
      icon: "Activity",
      description: "Concorrência e ordem de execução",
      difficultyLevel: "ADVANCED",
      lesson: {
        title: "Ciclo de Vida do JS",
        practiceXP: 65,
        practiceExercises: 2,
      },
      practice: {
        title: "Ordem de Execução",
        questions: [
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question: "O que tem prioridade no Event Loop?",
            options: ["Microtasks", "Macrotasks", "Ambos", "Nenhum"],
            correctAnswer: 0,
            explanation: "Microtasks (Promises) rodam primeiro.",
            order: 1,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d25",
      title: "Generators e Iteradores",
      icon: "RefreshCw",
      description: "Controlando o fluxo de iteração",
      difficultyLevel: "ADVANCED",
      lesson: {
        title: "Funções Pausáveis",
        practiceXP: 50,
        practiceExercises: 2,
      },
      practice: {
        title: "Iteração Customizada",
        questions: [
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question: "Qual comando pausa um Generator?",
            options: ["yield", "pause", "stop", "next"],
            correctAnswer: 0,
            explanation: "Yield suspende a execução.",
            order: 1,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d26",
      title: "Proxies e Reflection",
      icon: "Shield",
      description: "Interceptando comportamentos",
      difficultyLevel: "ADVANCED",
      lesson: {
        title: "Meta-programação",
        practiceXP: 70,
        practiceExercises: 2,
      },
      practice: {
        title: "Intercepção de Objetos",
        questions: [
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question: "Proxies permitem definir 'traps' para...",
            options: [
              "Ações em objetos",
              "Erros de rede",
              "Loops infinitos",
              "DOM nodes",
            ],
            correctAnswer: 0,
            explanation: "Traps interceptam acessos e modificações.",
            order: 1,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d27",
      title: "Web Workers",
      icon: "Users",
      description: "Execução em segundo plano",
      difficultyLevel: "ADVANCED",
      lesson: {
        title: "Threads em Background",
        practiceXP: 60,
        practiceExercises: 2,
      },
      practice: {
        title: "Paralelismo",
        questions: [
          {
            type: QuestionType.TRUE_FALSE,
            question: "Web Workers acessam o DOM diretamente.",
            options: ["Verdadeiro", "Falso"],
            correctAnswer: 1,
            explanation: "Workers rodam fora da thread principal.",
            order: 1,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d28",
      title: "Currying e Composição",
      icon: "Share",
      description: "Padrões de programação funcional",
      difficultyLevel: "ADVANCED",
      lesson: {
        title: "Funcional Avançado",
        practiceXP: 55,
        practiceExercises: 2,
      },
      practice: {
        title: "Composição de Funções",
        questions: [
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question: "O que caracteriza o Currying?",
            options: [
              "Funções de um argumento",
              "Soma de arrays",
              "Recursividade",
              "Tipagem",
            ],
            correctAnswer: 0,
            explanation:
              "Divide funções de vários argumentos em funções unitárias.",
            order: 1,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d29",
      title: "Service Workers",
      icon: "WifiOff",
      description: "PWA e funcionamento offline",
      difficultyLevel: "ADVANCED",
      lesson: {
        title: "Aplicações Offline",
        practiceXP: 65,
        practiceExercises: 2,
      },
      practice: {
        title: "Desafio de Conectividade",
        questions: [
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question: "Qual evento intercepta chamadas de rede?",
            options: ["fetch", "install", "activate", "message"],
            correctAnswer: 0,
            explanation: "O evento fetch permite gerenciar o cache.",
            order: 1,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d30",
      title: "Padrões de Projeto",
      icon: "Layout",
      description: "Soluções clássicas de arquitetura",
      difficultyLevel: "ADVANCED",
      lesson: {
        title: "Singleton e Factory",
        practiceXP: 70,
        practiceExercises: 2,
      },
      practice: {
        title: "Arquitetura Profissional",
        questions: [
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question: "O que o Singleton garante?",
            options: [
              "Única instância global",
              "Múltiplas cópias",
              "Nenhuma instância",
              "Instância estática",
            ],
            correctAnswer: 0,
            explanation: "Ele mantém apenas uma instância ativa.",
            order: 1,
          },
        ],
      },
    },
  ];

  const previousUnitIdPerDifficulty: Record<string, string | null> = {
    BEGINNER: null,
    INTERMEDIATE: null,
    ADVANCED: null,
  };

  for (let i = 0; i < mockData.length; i++) {
    const data = mockData[i];

    const unit = {
      title: data.title,
      icon: data.icon,
      description: data.description,
      difficultyLevel: data.difficultyLevel as any,
      color: colorPalette[i % colorPalette.length],
      prerequisiteUnitId: previousUnitIdPerDifficulty[data.difficultyLevel],
      order: i + 1,
      language: "JavaScript",
      languageId: languageDoc._id,
      isActive: true,
      lesson: data.lesson,
      practice: data.practice,
    };

    await UnitModuleModel.updateOne(
      { _id: data._id },
      { $set: unit },
      { upsert: true }
    );

    previousUnitIdPerDifficulty[data.difficultyLevel] = data._id;
    console.log(
      `✅ Mock Unit "${unit.title}" updated/created (${unit.difficultyLevel}).`
    );
  }

  console.log("🏁 Mock seeding completed successfully!");
}
