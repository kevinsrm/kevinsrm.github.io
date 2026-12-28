export type ProjectIcon = "shield" | "braces" | "gauge" | "radar" | "download" | "bot";

export type Project = {
  id: string;
  name: string;
  repo: string;
  tagline: string;
  description: string;
  lang: string;
  langColor: string;
  tags: string[];
  icon: ProjectIcon;
  accent: string;
  accent2: string;
  span: "half" | "third" | "full";
  metrics?: { value: string; label: string }[];
  steps?: string[];
};

export const PROJECTS: Project[] = [
  {
    id: "pscanner",
    name: "pscanner",
    repo: "pscanner-",
    tagline: "Scanner de credenciais expostas",
    description:
      "Varredura local de segredos vazados em repositórios públicos do GitHub: coleta via /search/code, verificação read-only, armazenamento em SQLite e painel web local. Python puro, sem nenhuma dependência externa.",
    lang: "Python",
    langColor: "#3572A5",
    tags: ["Segurança", "OSINT", "CLI + Web", "SQLite"],
    icon: "shield",
    accent: "#22D3EE",
    accent2: "#A855F7",
    span: "half",
    metrics: [
      { value: "0", label: "dependências" },
      { value: "100%", label: "biblioteca padrão" },
      { value: "3.10+", label: "Python" },
    ],
  },
  {
    id: "nodesphere",
    name: "NodeSphere IDE",
    repo: "NodeSphere-IDE",
    tagline: "IDE para Node.js com agentes de IA",
    description:
      "Editor de código para Node.js com instalação de plugins, terminal embutido e agentes de IA integrados — um ambiente completo para criar, rodar e testar projetos sem sair da janela.",
    lang: "Java · Kotlin",
    langColor: "#b07219",
    tags: ["Java", "Kotlin", "Desktop", "IA"],
    icon: "braces",
    accent: "#A855F7",
    accent2: "#F472B6",
    span: "half",
  },
  {
    id: "turbo-touch",
    name: "TurboTouch",
    repo: "turbo-touch",
    tagline: "Hardware sob medida para cada app",
    description:
      "Perfis de hardware por aplicativo no Android: trava o refresh rate, ativa game mode e teto de clock, prende a GPU na frequência máxima e aplica economia agressiva — desfazendo tudo quando o app sai de primeiro plano.",
    lang: "Kotlin",
    langColor: "#A97BFF",
    tags: ["Android", "Performance", "Foreground Service"],
    icon: "gauge",
    accent: "#F472B6",
    accent2: "#A855F7",
    span: "third",
  },
  {
    id: "hunter",
    name: "Hunter Framework",
    repo: "Hunter-Framework",
    tagline: "Controle remoto de Android via ADB",
    description:
      "Ferramenta CLI em Python para gerenciar dispositivos Android remotamente: pareamento sem fio, portas dinâmicas, gerenciamento de dispositivos e espelhamento de tela.",
    lang: "Python",
    langColor: "#3572A5",
    tags: ["ADB", "Android", "CLI"],
    icon: "radar",
    accent: "#22D3EE",
    accent2: "#818CF8",
    span: "third",
  },
  {
    id: "tiktok",
    name: "TikTok Downloader",
    repo: "tiktok-downloader",
    tagline: "Vídeos do TikTok em alta resolução",
    description:
      "API em Node.js + Express que recebe a URL de um vídeo do TikTok e devolve o link em alta resolução, com rota pronta, validação de parâmetro e tratamento de erro.",
    lang: "JavaScript",
    langColor: "#f1e05a",
    tags: ["Node.js", "Express", "API"],
    icon: "download",
    accent: "#F472B6",
    accent2: "#22D3EE",
    span: "third",
  },
  {
    id: "curtipay",
    name: "Curtipay Auto",
    repo: "curtipay-automa-o",
    tagline: "Automação de tarefas no Android com Accessibility Service",
    description:
      "Macro que executa o ciclo completo das tarefas da Curtipay no Android: identifica a tarefa na lista, lê o @perfil e o valor em moedas, seleciona o perfil do Instagram conectado e conclui cada etapa sozinho, via Serviço de Acessibilidade.",
    lang: "Android",
    langColor: "#3DDC84",
    tags: ["Android", "Automação", "Accessibility Service", "Instagram"],
    icon: "bot",
    accent: "#A855F7",
    accent2: "#22D3EE",
    span: "full",
    steps: [
      "Detecta a tarefa na lista da Curtipay",
      "Lê o @perfil e o valor em moedas",
      "Seleciona o perfil do Instagram conectado",
      "Executa o ciclo completo da tarefa",
    ],
  },
];
