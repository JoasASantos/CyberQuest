// ============================================
// CyberQuest - English Locale
// ============================================

export const LOCALE_EN = {
  menu: {
    title: 'CYBERQUEST',
    subtitle: 'Security Awareness Training RPG',
    newGame: 'NEW GAME',
    continue: 'CONTINUE',
    ranking: 'RANKING',
    settings: 'SETTINGS',
    controls: 'WASD: Move | E: Interact | TAB: Inventory | ESC: Menu',
    back: 'BACK',
  },
  charSelect: {
    title: 'CHOOSE YOUR AGENT',
    enterName: 'Enter your codename:',
    defaultName: 'Agent',
    start: 'START MISSION',
    char1: { name: 'Cyber Agent', desc: 'Balanced operative. Good at everything, master of none. +5 all stats.' },
    char2: { name: 'Network Guardian', desc: 'Defense specialist. Expert at firewalls and protection. +15 Defense.' },
    char3: { name: 'Data Analyst', desc: 'Detection expert. Spots threats others miss. +15 Detection.' },
    char4: { name: 'Ethical Hacker', desc: 'Offensive security. Finds vulnerabilities before attackers do. +15 Attack.' },
  },
  hud: {
    level: 'LVL',
    xp: 'XP',
    security: 'SEC',
    phase: 'PHASE',
    mission: 'ACTIVE MISSION',
    mainQuest: 'MAIN',
    sideQuest: 'SIDE',
    explore: 'Explore CyberCity',
    talk: 'Talk to {name}',
    enter: 'Enter {name}',
    useTerminal: 'Use Terminal',
    inventory: 'INVENTORY',
    stats: 'STATS',
    defense: 'Defense',
    detection: 'Detection',
    attack: 'Attack',
    crypto: 'Crypto',
    stealth: 'Stealth',
  },
  dialogue: {
    continuePrompt: 'SPACE to continue',
    choice: 'Choice',
  },
  settings: {
    title: 'SETTINGS',
    language: 'Language',
    english: 'English',
    portuguese: 'Português',
    musicVol: 'Music Volume',
    sfxVol: 'SFX Volume',
    textSize: 'Text Size',
    small: 'Small',
    medium: 'Medium',
    large: 'Large',
    minimap: 'Show Minimap',
    camera: 'Camera Distance',
    on: 'ON',
    off: 'OFF',
    reset: 'Reset Defaults',
  },
  terminal: {
    welcome: 'CyberOS Terminal v3.2 — Type "help" for commands.',
    prompt: 'user@cyberos',
    help: `Available commands:
  help          — Show this help
  ls [dir]      — List files
  cd <dir>      — Change directory
  cat <file>    — Read file
  ping <host>   — Test connectivity
  nmap <target> — Port scan
  netstat       — Network connections
  passwd        — Change password
  ssh <host>    — Remote connect
  firewall      — Firewall control
  antivirus     — Run antivirus
  logs          — Check security logs
  encrypt <f>   — Encrypt file
  report        — File incident report
  clear         — Clear screen
  exit          — Close terminal`,
    notFound: 'Command not found: {cmd}. Type "help" for available commands.',
    accessDenied: 'ACCESS DENIED — Insufficient permissions.',
    connected: 'Connected to {host}...',
    scanComplete: 'Scan complete. {count} issues found.',
    fileNotFound: 'File not found: {file}',
    taskComplete: 'OBJECTIVE COMPLETE: {task}',
    allComplete: 'ALL OBJECTIVES COMPLETE — Terminal mission accomplished!',
  },
  equipment: {
    title: 'EQUIPMENT',
    equip: 'Equip',
    unequip: 'Unequip',
    locked: 'Locked — Level {level} required',
    obtained: 'Obtained: {item}',
    equipped: 'Equipped: {item}',
    slot: { tool: 'Tool', defense: 'Defense', access: 'Access', badge: 'Badge' },
    empty: 'Empty slot',
  },
  quest: {
    newMission: 'New Mission: {name}',
    missionComplete: 'MISSION COMPLETE!',
    main: 'Main Mission',
    secondary: 'Side Mission',
    reward: 'Rewards',
    goTo: 'Go to {location}',
    talkTo: 'Talk to {npc}',
    useTerminal: 'Use terminal at {location}',
    objective: 'Objective {n}/{total}',
  },
  notification: {
    welcome: 'Welcome to CyberCity, {name}!',
    levelUp: 'LEVEL UP! Level {level} — {title}',
    xpGain: '+{amount} XP',
    xpLoss: '{amount} XP',
    secUp: '+{amount} Security',
    secDown: '{amount} Security',
    phaseUnlock: 'Phase unlocked: {name}!',
    saved: 'Game saved!',
    loaded: 'Game loaded!',
    saveFail: 'Failed to save!',
    entered: 'Entered {name}',
    exited: 'Left {name}',
  },
  pause: {
    title: 'PAUSED',
    resume: 'RESUME',
    save: 'SAVE GAME',
    ranking: 'RANKING',
    settings: 'SETTINGS',
    quit: 'QUIT TO TITLE',
    noScores: 'No scores yet. Play to get ranked!',
  },
  areas: {
    townSquare: 'Town Square',
    officeDistrict: 'Office District',
    trainingCenter: 'Training Center',
    residential: 'Residential Area',
    digitalForest: 'Digital Forest',
    darkAlley: 'Dark Alley',
    dataCenter: 'Data Center',
    policeStation: 'Cyber Police HQ',
    marketplace: 'Tech Market',
    university: 'Security University',
    hospital: 'Recovery Center',
    serverRoom: 'Server Room',
    wilderness: 'Wilderness',
  },
};
