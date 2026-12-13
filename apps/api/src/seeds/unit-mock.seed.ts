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

  // ── EXPANSÃO DA JORNADA ────────────────────────────────────────────────
  // Cada nível passa a ter 18 unidades. Os novos blocos fecham lacunas da
  // sequência original e preparam explicitamente a transição para o próximo
  // nível — uma jornada longa, mas com passos pequenos, como no Duolingo.
  const expansionData = [
    // ── INICIANTE: escrever e depurar pequenos programas ──
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d31",
      title: "Console e DevTools",
      icon: "Terminal",
      description: "Enxergando o que seu código está fazendo",
      difficultyLevel: "BEGINNER",
      lesson: {
        title: "Seu Laboratório no Navegador",
        practiceXP: 20,
        practiceExercises: 2,
      },
      practice: {
        title: "Investigando o Código",
        questions: [
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question: "Qual comando imprime um valor no console?",
            options: ["console.log()", "print()", "log.console()", "debug()"],
            correctAnswer: 0,
            explanation:
              "console.log() é a forma padrão de inspecionar valores no console.",
            order: 1,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d32",
      title: "Template Literals",
      icon: "Quote",
      description: "Montando textos com variáveis",
      difficultyLevel: "BEGINNER",
      lesson: {
        title: "Strings Dinâmicas",
        practiceXP: 20,
        practiceExercises: 2,
      },
      practice: {
        title: "Mensagens Dinâmicas",
        questions: [
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question: "Qual caractere delimita um template literal?",
            options: ["`", "'", '"', "#"],
            correctAnswer: 0,
            explanation:
              "Template literals usam crases e permitem interpolar valores com ${...}.",
            order: 1,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d33",
      title: "Métodos de String",
      icon: "Type",
      description: "Limpando e transformando textos",
      difficultyLevel: "BEGINNER",
      lesson: {
        title: "Texto que Trabalha",
        practiceXP: 20,
        practiceExercises: 2,
      },
      practice: {
        title: "Tratando Texto",
        questions: [
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question:
              "Qual método remove espaços do começo e fim de uma string?",
            options: ["trim()", "clean()", "strip()", "slice()"],
            correctAnswer: 0,
            explanation: "trim() remove espaços nas extremidades da string.",
            order: 1,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d34",
      title: "Arrays na Prática",
      icon: "ListPlus",
      description: "Adicionar, remover e localizar itens",
      difficultyLevel: "BEGINNER",
      lesson: {
        title: "Coleções Mutáveis",
        practiceXP: 25,
        practiceExercises: 2,
      },
      practice: {
        title: "Manipulando Listas",
        questions: [
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question: "Qual método remove o último item de um array?",
            options: ["pop()", "push()", "shift()", "unshift()"],
            correctAnswer: 0,
            explanation: "pop() remove e retorna o último elemento.",
            order: 1,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d35",
      title: "Objetos na Prática",
      icon: "Boxes",
      description: "Lendo e atualizando dados estruturados",
      difficultyLevel: "BEGINNER",
      lesson: { title: "Dados com Nome", practiceXP: 25, practiceExercises: 2 },
      practice: {
        title: "Atualizando Objetos",
        questions: [
          {
            type: QuestionType.TRUE_FALSE,
            question:
              "Podemos adicionar uma propriedade com objeto.novaChave = valor.",
            options: ["Verdadeiro", "Falso"],
            correctAnswer: 0,
            explanation:
              "Objetos JavaScript podem ganhar propriedades dinamicamente.",
            order: 1,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d36",
      title: "JSON e Dados",
      icon: "Braces",
      description: "Convertendo dados para trocar com APIs",
      difficultyLevel: "BEGINNER",
      lesson: {
        title: "O Formato da Web",
        practiceXP: 25,
        practiceExercises: 2,
      },
      practice: {
        title: "Convertendo JSON",
        questions: [
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question: "Qual função converte texto JSON em objeto JavaScript?",
            options: [
              "JSON.parse()",
              "JSON.stringify()",
              "JSON.object()",
              "parseJSON()",
            ],
            correctAnswer: 0,
            explanation:
              "JSON.parse() lê uma string JSON e devolve seu valor JavaScript.",
            order: 1,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d37",
      title: "DOM: Selecionando Elementos",
      icon: "MousePointer2",
      description: "Conectando JavaScript à página",
      difficultyLevel: "BEGINNER",
      lesson: {
        title: "Encontrando Elementos",
        practiceXP: 30,
        practiceExercises: 2,
      },
      practice: {
        title: "Primeiro Contato com o DOM",
        questions: [
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question:
              "Qual método seleciona o primeiro elemento que corresponde a um seletor CSS?",
            options: [
              "document.querySelector()",
              "document.getAll()",
              "window.select()",
              "document.find()",
            ],
            correctAnswer: 0,
            explanation:
              "document.querySelector() retorna o primeiro elemento correspondente.",
            order: 1,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d38",
      title: "Projeto: Lista de Tarefas",
      icon: "ClipboardCheck",
      description: "Juntando lógica, listas e DOM",
      difficultyLevel: "BEGINNER",
      lesson: {
        title: "Seu Primeiro Mini Projeto",
        practiceXP: 40,
        practiceExercises: 3,
      },
      practice: {
        title: "Revisão Iniciante",
        questions: [
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question:
              "Para alterar o texto visível de um elemento usamos, normalmente:",
            options: ["textContent", "textValue", "innerValue", "setText"],
            correctAnswer: 0,
            explanation:
              "textContent atualiza o conteúdo textual de um elemento.",
            order: 1,
          },
        ],
      },
    },

    // ── INTERMEDIÁRIO: dados, browser e integração ──
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d39",
      title: "Métodos de Array: Reduce",
      icon: "Sigma",
      description: "Resumindo uma coleção em um resultado",
      difficultyLevel: "INTERMEDIATE",
      lesson: {
        title: "Acumulando Valores",
        practiceXP: 35,
        practiceExercises: 2,
      },
      practice: {
        title: "Reduzindo Listas",
        questions: [
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question: "O reduce recebe um acumulador e, normalmente, um:",
            options: ["item atual", "novo array", "DOM node", "arquivo"],
            correctAnswer: 0,
            explanation:
              "O callback de reduce trabalha com o acumulador e o item atual.",
            order: 1,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d40",
      title: "Find, Some e Every",
      icon: "SearchCheck",
      description: "Fazendo perguntas para suas coleções",
      difficultyLevel: "INTERMEDIATE",
      lesson: {
        title: "Encontrar e Validar",
        practiceXP: 35,
        practiceExercises: 2,
      },
      practice: {
        title: "Consultas em Arrays",
        questions: [
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question:
              "Qual método retorna true se pelo menos um item atende à condição?",
            options: ["some()", "every()", "find()", "filter()"],
            correctAnswer: 0,
            explanation:
              "some() verifica se existe ao menos um item compatível.",
            order: 1,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d41",
      title: "Eventos no DOM",
      icon: "MousePointerClick",
      description: "Respondendo às ações da pessoa usuária",
      difficultyLevel: "INTERMEDIATE",
      lesson: {
        title: "Interfaces que Reagem",
        practiceXP: 40,
        practiceExercises: 2,
      },
      practice: {
        title: "Eventos",
        questions: [
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question: "Qual método registra uma função para um clique?",
            options: [
              "addEventListener()",
              "onClick()",
              "watch()",
              "subscribe()",
            ],
            correctAnswer: 0,
            explanation:
              "addEventListener('click', callback) registra o manipulador do evento.",
            order: 1,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d42",
      title: "Formulários e Validação",
      icon: "ClipboardList",
      description: "Coletando entradas com segurança",
      difficultyLevel: "INTERMEDIATE",
      lesson: {
        title: "Dados que Fazem Sentido",
        practiceXP: 40,
        practiceExercises: 2,
      },
      practice: {
        title: "Validando Entradas",
        questions: [
          {
            type: QuestionType.TRUE_FALSE,
            question:
              "preventDefault() pode impedir que um formulário recarregue a página ao enviar.",
            options: ["Verdadeiro", "Falso"],
            correctAnswer: 0,
            explanation:
              "Ele cancela o comportamento padrão do evento de submit.",
            order: 1,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d43",
      title: "Consumindo APIs com Fetch",
      icon: "Globe2",
      description: "Buscando dados de serviços externos",
      difficultyLevel: "INTERMEDIATE",
      lesson: {
        title: "Dados Pela Rede",
        practiceXP: 45,
        practiceExercises: 2,
      },
      practice: {
        title: "Primeira API",
        questions: [
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question: "fetch() retorna inicialmente uma:",
            options: ["Promise", "String", "Array", "Resposta JSON pronta"],
            correctAnswer: 0,
            explanation:
              "fetch retorna uma Promise que resolve para um objeto Response.",
            order: 1,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d44",
      title: "Assincronismo Robusto",
      icon: "ShieldAlert",
      description: "Tratando falhas em requisições assíncronas",
      difficultyLevel: "INTERMEDIATE",
      lesson: { title: "Erros de Rede", practiceXP: 45, practiceExercises: 2 },
      practice: {
        title: "Promises Seguras",
        questions: [
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question: "Onde tratamos um erro com async/await?",
            options: [
              "No catch de um try/catch",
              "No setTimeout",
              "No map",
              "No JSON.parse",
            ],
            correctAnswer: 0,
            explanation:
              "try/catch captura rejeições de Promises aguardadas com await.",
            order: 1,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d45",
      title: "NPM e Dependências",
      icon: "Package",
      description: "Reutilizando código do ecossistema",
      difficultyLevel: "INTERMEDIATE",
      lesson: {
        title: "Projetos com Pacotes",
        practiceXP: 40,
        practiceExercises: 2,
      },
      practice: {
        title: "Dependências",
        questions: [
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question:
              "Qual arquivo descreve as dependências de um projeto JavaScript?",
            options: ["package.json", "index.js", "node_modules", "README.md"],
            correctAnswer: 0,
            explanation:
              "package.json registra scripts, metadados e dependências do projeto.",
            order: 1,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d46",
      title: "Projeto: Dashboard de Dados",
      icon: "ChartNoAxesCombined",
      description: "Renderizando uma API em uma interface",
      difficultyLevel: "INTERMEDIATE",
      lesson: {
        title: "Construindo uma Experiência Completa",
        practiceXP: 55,
        practiceExercises: 3,
      },
      practice: {
        title: "Revisão Intermediária",
        questions: [
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question:
              "Antes de chamar response.json(), é recomendável verificar:",
            options: [
              "response.ok",
              "response.color",
              "response.length",
              "response.node",
            ],
            correctAnswer: 0,
            explanation:
              "response.ok indica se a resposta HTTP foi bem-sucedida.",
            order: 1,
          },
        ],
      },
    },

    // ── AVANÇADO: produção, arquitetura e domínio ──
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d47",
      title: "Módulos Dinâmicos",
      icon: "Import",
      description: "Carregando código somente quando necessário",
      difficultyLevel: "ADVANCED",
      lesson: { title: "Code Splitting", practiceXP: 70, practiceExercises: 2 },
      practice: {
        title: "Carregamento Sob Demanda",
        questions: [
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question: "Qual sintaxe importa um módulo de forma dinâmica?",
            options: ["import()", "require.now()", "load()", "include()"],
            correctAnswer: 0,
            explanation:
              "import() devolve uma Promise com o módulo carregado dinamicamente.",
            order: 1,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d48",
      title: "Performance e Profiling",
      icon: "Gauge",
      description: "Medindo antes de otimizar",
      difficultyLevel: "ADVANCED",
      lesson: {
        title: "Encontrando Gargalos",
        practiceXP: 70,
        practiceExercises: 2,
      },
      practice: {
        title: "Medições",
        questions: [
          {
            type: QuestionType.TRUE_FALSE,
            question: "Devemos medir um gargalo antes de tentar otimizá-lo.",
            options: ["Verdadeiro", "Falso"],
            correctAnswer: 0,
            explanation:
              "Medições evitam otimizações prematuras e mostram o impacto real.",
            order: 1,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d49",
      title: "Segurança no Frontend",
      icon: "Shield",
      description: "Evitando vulnerabilidades comuns no navegador",
      difficultyLevel: "ADVANCED",
      lesson: {
        title: "Dados Confiáveis",
        practiceXP: 70,
        practiceExercises: 2,
      },
      practice: {
        title: "Defesa no Browser",
        questions: [
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question:
              "Qual prática reduz risco de XSS ao inserir texto de usuário?",
            options: [
              "Usar textContent",
              "Usar innerHTML",
              "Desativar validação",
              "Concatenar scripts",
            ],
            correctAnswer: 0,
            explanation:
              "textContent insere texto sem interpretá-lo como HTML.",
            order: 1,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d50",
      title: "Node.js e Event Loop",
      icon: "Server",
      description: "Entendendo JavaScript fora do navegador",
      difficultyLevel: "ADVANCED",
      lesson: {
        title: "JavaScript no Servidor",
        practiceXP: 75,
        practiceExercises: 2,
      },
      practice: {
        title: "Concorrência no Node",
        questions: [
          {
            type: QuestionType.TRUE_FALSE,
            question:
              "Node.js usa um modelo orientado a eventos para lidar com operações de I/O.",
            options: ["Verdadeiro", "Falso"],
            correctAnswer: 0,
            explanation:
              "O event loop permite coordenar I/O sem bloquear a execução principal.",
            order: 1,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d51",
      title: "Testes Automatizados",
      icon: "TestTube2",
      description: "Protegendo comportamentos com testes",
      difficultyLevel: "ADVANCED",
      lesson: {
        title: "Confiança para Mudar",
        practiceXP: 75,
        practiceExercises: 2,
      },
      practice: {
        title: "Pensando em Testes",
        questions: [
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question: "Um teste unitário verifica, idealmente:",
            options: [
              "Uma pequena unidade de comportamento",
              "Todo o sistema externo",
              "Apenas a interface",
              "Somente a cobertura",
            ],
            correctAnswer: 0,
            explanation:
              "Testes unitários isolam um comportamento pequeno e previsível.",
            order: 1,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d52",
      title: "Arquitetura de Aplicações",
      icon: "Network",
      description: "Separando responsabilidades no código",
      difficultyLevel: "ADVANCED",
      lesson: {
        title: "Código que Cresce Bem",
        practiceXP: 80,
        practiceExercises: 2,
      },
      practice: {
        title: "Decisões de Arquitetura",
        questions: [
          {
            type: QuestionType.TRUE_FALSE,
            question:
              "Separar responsabilidades torna o código mais fácil de testar e evoluir.",
            options: ["Verdadeiro", "Falso"],
            correctAnswer: 0,
            explanation:
              "Responsabilidades claras reduzem acoplamento e facilitam mudanças.",
            order: 1,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d53",
      title: "Desafio de Código",
      icon: "Trophy",
      description: "Resolvendo problemas com restrições reais",
      difficultyLevel: "ADVANCED",
      lesson: {
        title: "Raciocínio Algorítmico",
        practiceXP: 85,
        practiceExercises: 3,
      },
      practice: {
        title: "Desafio Avançado",
        questions: [
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question:
              "Antes de implementar uma solução, a melhor primeira etapa é:",
            options: [
              "Entender entradas, saídas e restrições",
              "Escrever código aleatório",
              "Otimizar tudo",
              "Instalar bibliotecas",
            ],
            correctAnswer: 0,
            explanation:
              "Definir o problema evita soluções para a coisa errada.",
            order: 1,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d54",
      title: "Projeto: Aplicação Completa",
      icon: "Rocket",
      description: "Unindo arquitetura, API, testes e performance",
      difficultyLevel: "ADVANCED",
      lesson: {
        title: "Da Ideia à Entrega",
        practiceXP: 100,
        practiceExercises: 3,
      },
      practice: {
        title: "Marco de Domínio",
        questions: [
          {
            type: QuestionType.TRUE_FALSE,
            question:
              "Um projeto completo deve ser iterado, medido e melhorado após a primeira entrega.",
            options: ["Verdadeiro", "Falso"],
            correctAnswer: 0,
            explanation:
              "Entrega é o início do ciclo de feedback e evolução do produto.",
            order: 1,
          },
        ],
      },
    },
  ];
  const courseData = [...mockData, ...expansionData];

  const previousUnitIdPerDifficulty: Record<string, string | null> = {
    BEGINNER: null,
    INTERMEDIATE: null,
    ADVANCED: null,
  };

  for (let i = 0; i < courseData.length; i++) {
    const data = courseData[i];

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
