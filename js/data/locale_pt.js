// ============================================
// CyberQuest - Locale Português (BR)
// ============================================

export const LOCALE_PT = {
  menu: {
    title: 'CYBERQUEST',
    subtitle: 'RPG de Conscientização em Segurança',
    newGame: 'NOVO JOGO',
    continue: 'CONTINUAR',
    ranking: 'RANKING',
    settings: 'CONFIGURAÇÕES',
    controls: 'WASD: Mover | E: Interagir | TAB: Inventário | ESC: Menu',
    back: 'VOLTAR',
  },
  charSelect: {
    title: 'ESCOLHA SEU AGENTE',
    enterName: 'Digite seu codinome:',
    defaultName: 'Agente',
    start: 'INICIAR MISSÃO',
    char1: { name: 'Agente Cyber', desc: 'Operativo equilibrado. Bom em tudo, mestre em nada. +5 em todos.' },
    char2: { name: 'Guardião de Rede', desc: 'Especialista em defesa. Expert em firewalls e proteção. +15 Defesa.' },
    char3: { name: 'Analista de Dados', desc: 'Expert em detecção. Encontra ameaças que outros não veem. +15 Detecção.' },
    char4: { name: 'Hacker Ético', desc: 'Segurança ofensiva. Encontra vulnerabilidades antes dos atacantes. +15 Ataque.' },
  },
  hud: {
    level: 'NVL',
    xp: 'XP',
    security: 'SEG',
    phase: 'FASE',
    mission: 'MISSÃO ATIVA',
    mainQuest: 'PRINCIPAL',
    sideQuest: 'SECUNDÁRIA',
    explore: 'Explore CyberCity',
    talk: 'Falar com {name}',
    enter: 'Entrar em {name}',
    useTerminal: 'Usar Terminal',
    inventory: 'INVENTÁRIO',
    stats: 'ATRIBUTOS',
    defense: 'Defesa',
    detection: 'Detecção',
    attack: 'Ataque',
    crypto: 'Cripto',
    stealth: 'Furtividade',
  },
  dialogue: {
    continuePrompt: 'ESPAÇO para continuar',
    choice: 'Escolha',
  },
  settings: {
    title: 'CONFIGURAÇÕES',
    language: 'Idioma',
    english: 'English',
    portuguese: 'Português',
    musicVol: 'Volume da Música',
    sfxVol: 'Volume dos Efeitos',
    textSize: 'Tamanho do Texto',
    small: 'Pequeno',
    medium: 'Médio',
    large: 'Grande',
    minimap: 'Mostrar Minimapa',
    camera: 'Distância da Câmera',
    on: 'LIGADO',
    off: 'DESLIGADO',
    reset: 'Restaurar Padrões',
  },
  terminal: {
    welcome: 'CyberOS Terminal v3.2 — Digite "help" para ver os comandos.',
    prompt: 'usuario@cyberos',
    help: `Comandos disponíveis:
  help          — Mostrar esta ajuda
  ls [dir]      — Listar arquivos
  cd <dir>      — Mudar diretório
  cat <file>    — Ler arquivo
  ping <host>   — Testar conectividade
  nmap <target> — Varredura de portas
  netstat       — Conexões de rede
  passwd        — Alterar senha
  ssh <host>    — Conexão remota
  firewall      — Controle do firewall
  antivirus     — Executar antivírus
  logs          — Verificar logs
  encrypt <f>   — Criptografar arquivo
  report        — Registrar incidente
  clear         — Limpar tela
  exit          — Fechar terminal`,
    notFound: 'Comando não encontrado: {cmd}. Digite "help" para ver os comandos.',
    accessDenied: 'ACESSO NEGADO — Permissões insuficientes.',
    connected: 'Conectado a {host}...',
    scanComplete: 'Varredura concluída. {count} problemas encontrados.',
    fileNotFound: 'Arquivo não encontrado: {file}',
    taskComplete: 'OBJETIVO CONCLUÍDO: {task}',
    allComplete: 'TODOS OS OBJETIVOS CONCLUÍDOS — Missão do terminal realizada!',
  },
  equipment: {
    title: 'EQUIPAMENTO',
    equip: 'Equipar',
    unequip: 'Desequipar',
    locked: 'Bloqueado — Nível {level} necessário',
    obtained: 'Obtido: {item}',
    equipped: 'Equipado: {item}',
    slot: { tool: 'Ferramenta', defense: 'Defesa', access: 'Acesso', badge: 'Distintivo' },
    empty: 'Slot vazio',
  },
  quest: {
    newMission: 'Nova Missão: {name}',
    missionComplete: 'MISSÃO CONCLUÍDA!',
    main: 'Missão Principal',
    secondary: 'Missão Secundária',
    reward: 'Recompensas',
    goTo: 'Ir até {location}',
    talkTo: 'Falar com {npc}',
    useTerminal: 'Usar terminal em {location}',
    objective: 'Objetivo {n}/{total}',
  },
  notification: {
    welcome: 'Bem-vindo a CyberCity, {name}!',
    levelUp: 'SUBIU DE NÍVEL! Nível {level} — {title}',
    xpGain: '+{amount} XP',
    xpLoss: '{amount} XP',
    secUp: '+{amount} Segurança',
    secDown: '{amount} Segurança',
    phaseUnlock: 'Fase desbloqueada: {name}!',
    saved: 'Jogo salvo!',
    loaded: 'Jogo carregado!',
    saveFail: 'Falha ao salvar!',
    entered: 'Entrou em {name}',
    exited: 'Saiu de {name}',
  },
  pause: {
    title: 'PAUSADO',
    resume: 'CONTINUAR',
    save: 'SALVAR JOGO',
    ranking: 'RANKING',
    settings: 'CONFIGURAÇÕES',
    quit: 'SAIR PARA O TÍTULO',
    noScores: 'Nenhuma pontuação ainda. Jogue para entrar no ranking!',
  },
  areas: {
    townSquare: 'Praça Central',
    officeDistrict: 'Distrito Corporativo',
    trainingCenter: 'Centro de Treinamento',
    residential: 'Área Residencial',
    digitalForest: 'Floresta Digital',
    darkAlley: 'Beco Escuro',
    dataCenter: 'Data Center',
    policeStation: 'Polícia Cibernética',
    marketplace: 'Mercado Tech',
    university: 'Universidade de Segurança',
    hospital: 'Centro de Recuperação',
    serverRoom: 'Sala de Servidores',
    wilderness: 'Região Selvagem',
  },
};
