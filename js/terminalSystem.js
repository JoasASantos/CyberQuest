// ============================================
// CyberQuest - Terminal System
// Interactive command-line terminal for missions
// ============================================

import { i18n } from './i18n.js';

/**
 * TerminalSystem - Full interactive terminal emulator
 * Players interact with simulated servers, run security tools,
 * and complete quest objectives through commands
 */
export class TerminalSystem {
  constructor() {
    this.active = false;
    this.container = null;
    this.outputEl = null;
    this.inputEl = null;
    this.currentScenario = null;
    this.currentDir = '/home/user';
    this.history = [];
    this.historyIndex = -1;
    this.completedObjectives = new Set();
    this.onComplete = null;
    this.onClose = null;
    this.audio = null;
  }

  init(audio) {
    this.audio = audio;
    this.container = document.getElementById('terminalOverlay');
    this.outputEl = document.getElementById('terminalOutput');
    this.inputEl = document.getElementById('terminalInput');

    // Close button handler
    const closeBtn = document.getElementById('terminalCloseBtn');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => this.close());
    }

    this.inputEl?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        const cmd = this.inputEl.value.trim();
        if (cmd) {
          this.history.push(cmd);
          this.historyIndex = this.history.length;
          this._processCommand(cmd);
          this.inputEl.value = '';
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (this.historyIndex > 0) {
          this.historyIndex--;
          this.inputEl.value = this.history[this.historyIndex] || '';
        }
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (this.historyIndex < this.history.length - 1) {
          this.historyIndex++;
          this.inputEl.value = this.history[this.historyIndex] || '';
        } else {
          this.historyIndex = this.history.length;
          this.inputEl.value = '';
        }
      } else if (e.key === 'Tab') {
        e.preventDefault();
        this._autocomplete();
      }
    });
  }

  /**
   * Open terminal with a scenario
   * @param {object} scenario - Terminal scenario from game data
   * @param {Function} onComplete - Called when all objectives done
   * @param {Function} onClose - Called when terminal closed
   */
  open(scenario, onComplete, onClose) {
    if (!scenario) return;
    this.active = true;
    this.currentScenario = scenario;
    this.currentDir = scenario.startDir || '/home/user';
    this.completedObjectives = new Set();
    this.onComplete = onComplete;
    this.onClose = onClose;

    this.container.classList.remove('hidden');
    this.outputEl.innerHTML = '';
    this._print(i18n.ui('terminal.welcome'), 'system');
    if (scenario.welcomeMessage) {
      this._print(i18n.t(scenario.welcomeMessage), 'info');
    }
    this._print('');
    this._printObjectives();
    this._print('');
    this.inputEl.focus();
    if (this.audio) this.audio.playSound('interact');
  }

  /** Close the terminal */
  close() {
    this.active = false;
    this.container.classList.add('hidden');
    if (this.onClose) this.onClose();
  }

  isActive() { return this.active; }

  _print(text, cls = '') {
    const line = document.createElement('div');
    line.className = `term-line ${cls}`;
    line.textContent = text;
    this.outputEl.appendChild(line);
    this.outputEl.scrollTop = this.outputEl.scrollHeight;
  }

  _printHTML(html, cls = '') {
    const line = document.createElement('div');
    line.className = `term-line ${cls}`;
    line.innerHTML = html;
    this.outputEl.appendChild(line);
    this.outputEl.scrollTop = this.outputEl.scrollHeight;
  }

  _printObjectives() {
    const s = this.currentScenario;
    if (!s?.objectives) return;
    this._print('=== OBJECTIVES ===', 'info');
    s.objectives.forEach((obj, i) => {
      const done = this.completedObjectives.has(i);
      this._print(`  ${done ? '[✓]' : '[ ]'} ${i18n.t(obj.description)}`, done ? 'success' : '');
    });
    this._print('==================', 'info');
  }

  _checkObjective(action, target) {
    const s = this.currentScenario;
    if (!s?.objectives) return;
    s.objectives.forEach((obj, i) => {
      if (this.completedObjectives.has(i)) return;
      if (obj.action === action && (!obj.target || obj.target === target)) {
        this.completedObjectives.add(i);
        this._print('');
        this._print(`★ ${i18n.ui('terminal.taskComplete', { task: i18n.t(obj.description) })}`, 'success');
        if (this.audio) this.audio.playSound('xpGain');

        // Check if all objectives are done
        if (this.completedObjectives.size >= s.objectives.length) {
          this._print('');
          this._print(`★★★ ${i18n.ui('terminal.allComplete')} ★★★`, 'success');
          if (this.audio) this.audio.playSound('questComplete');
          if (this.onComplete) this.onComplete();
        }
      }
    });
  }

  _processCommand(cmd) {
    this._print(`${i18n.ui('terminal.prompt')}:${this.currentDir}$ ${cmd}`, 'prompt');

    const parts = cmd.split(/\s+/);
    const command = parts[0].toLowerCase();
    const args = parts.slice(1);
    const fs = this.currentScenario?.filesystem || {};

    switch (command) {
      case 'help':
        this._print(i18n.ui('terminal.help'), 'system');
        break;

      case 'clear':
        this.outputEl.innerHTML = '';
        break;

      case 'exit':
        this.close();
        break;

      case 'ls': {
        const dir = this._resolveDir(args[0] || this.currentDir);
        const entries = fs[dir];
        if (entries) {
          entries.forEach(e => {
            const icon = e.type === 'dir' ? '📁' : (e.suspicious ? '⚠️' : '📄');
            this._print(`  ${icon} ${e.name}${e.type === 'dir' ? '/' : ''}  ${e.size || ''}`, e.suspicious ? 'danger' : '');
          });
          this._checkObjective('ls', dir);
        } else {
          this._print(i18n.ui('terminal.fileNotFound', { file: dir }), 'error');
        }
        break;
      }

      case 'cd': {
        if (!args[0]) { this.currentDir = '/home/user'; break; }
        const target = this._resolveDir(args[0]);
        if (fs[target]) {
          this.currentDir = target;
          this._checkObjective('cd', target);
        } else if (args[0] === '..') {
          const parts2 = this.currentDir.split('/').filter(Boolean);
          parts2.pop();
          this.currentDir = '/' + parts2.join('/') || '/';
        } else {
          this._print(i18n.ui('terminal.fileNotFound', { file: args[0] }), 'error');
        }
        break;
      }

      case 'cat': {
        if (!args[0]) { this._print('Usage: cat <filename>', 'error'); break; }
        const dir2 = this.currentDir;
        const entries2 = fs[dir2];
        const file = entries2?.find(e => e.name === args[0] && e.type === 'file');
        if (file) {
          this._print(i18n.t(file.content || '(empty)'));
          this._checkObjective('cat', args[0]);
        } else {
          this._print(i18n.ui('terminal.fileNotFound', { file: args[0] }), 'error');
        }
        break;
      }

      case 'ping': {
        if (!args[0]) { this._print('Usage: ping <host>', 'error'); break; }
        const host = args[0];
        this._print(`PING ${host}...`);
        const responses = this.currentScenario?.networkHosts?.[host];
        if (responses) {
          this._print(`${host} is reachable — ${responses.latency || '12ms'} avg`, 'success');
          this._checkObjective('ping', host);
        } else {
          this._print(`Request timed out — ${host} unreachable`, 'error');
        }
        break;
      }

      case 'nmap': {
        if (!args[0]) { this._print('Usage: nmap <target>', 'error'); break; }
        const target = args[0];
        const host = this.currentScenario?.networkHosts?.[target];
        if (host) {
          this._print(`Starting Nmap scan on ${target}...`);
          this._print('PORT     STATE   SERVICE');
          (host.ports || []).forEach(p => {
            this._print(`${p.port.toString().padEnd(8)} ${p.state.padEnd(7)} ${p.service}`,
              p.suspicious ? 'danger' : '');
          });
          this._print(`${host.ports?.length || 0} ports scanned.`);
          this._checkObjective('nmap', target);
        } else {
          this._print(`Host ${target} not found.`, 'error');
        }
        break;
      }

      case 'netstat':
        this._print('Active Internet connections:');
        this._print('Proto  Local Address      Foreign Address     State');
        (this.currentScenario?.connections || []).forEach(c => {
          this._print(
            `${c.proto.padEnd(6)} ${c.local.padEnd(18)} ${c.foreign.padEnd(19)} ${c.state}`,
            c.suspicious ? 'danger' : ''
          );
        });
        this._checkObjective('netstat', null);
        break;

      case 'passwd':
        this._print('Changing password for current user...');
        this._print('Password updated successfully.', 'success');
        this._checkObjective('passwd', null);
        break;

      case 'ssh': {
        if (!args[0]) { this._print('Usage: ssh <host>', 'error'); break; }
        const host2 = this.currentScenario?.networkHosts?.[args[0]];
        if (host2?.sshAccess) {
          this._print(i18n.ui('terminal.connected', { host: args[0] }), 'success');
          this._checkObjective('ssh', args[0]);
        } else {
          this._print(i18n.ui('terminal.accessDenied'), 'error');
        }
        break;
      }

      case 'firewall': {
        const sub = args[0] || '--status';
        if (sub === '--status') {
          const enabled = this.currentScenario?._firewallEnabled;
          this._print(`Firewall status: ${enabled ? 'ENABLED' : 'DISABLED'}`, enabled ? 'success' : 'danger');
        } else if (sub === '--enable') {
          if (this.currentScenario) this.currentScenario._firewallEnabled = true;
          this._print('Firewall ENABLED successfully.', 'success');
          this._checkObjective('firewall', '--enable');
        } else if (sub === '--disable') {
          if (this.currentScenario) this.currentScenario._firewallEnabled = false;
          this._print('Firewall DISABLED.', 'danger');
        }
        break;
      }

      case 'antivirus': {
        const sub = args[0] || '--scan';
        if (sub === '--scan') {
          this._print('Running antivirus scan...');
          const threats = this.currentScenario?.threats || [];
          if (threats.length > 0) {
            threats.forEach(t => this._print(`  ⚠️ THREAT: ${t.name} — ${t.path}`, 'danger'));
            this._print(i18n.ui('terminal.scanComplete', { count: threats.length }), 'danger');
          } else {
            this._print('No threats detected.', 'success');
          }
          this._checkObjective('antivirus', '--scan');
        } else if (sub === '--remove') {
          this._print('Removing detected threats...', 'success');
          this._print('All threats removed successfully.', 'success');
          this._checkObjective('antivirus', '--remove');
        }
        break;
      }

      case 'logs': {
        const sub = args[0] || '--check';
        if (sub === '--check') {
          this._print('=== Security Logs ===');
          (this.currentScenario?.logs || []).forEach(l => {
            this._print(`[${l.time}] ${l.level.padEnd(7)} ${l.message}`,
              l.level === 'ALERT' || l.level === 'CRIT' ? 'danger' : '');
          });
          this._checkObjective('logs', '--check');
        }
        break;
      }

      case 'encrypt': {
        if (!args[0]) { this._print('Usage: encrypt <filename>', 'error'); break; }
        this._print(`Encrypting ${args[0]} with AES-256...`);
        this._print(`File encrypted successfully: ${args[0]}.enc`, 'success');
        this._checkObjective('encrypt', args[0]);
        break;
      }

      case 'report': {
        this._print('Filing incident report...');
        this._print('Report #' + Math.floor(Math.random() * 9000 + 1000) + ' submitted.', 'success');
        this._checkObjective('report', null);
        break;
      }

      default:
        this._print(i18n.ui('terminal.notFound', { cmd: command }), 'error');
    }
    this._print('');
  }

  _resolveDir(path) {
    if (path.startsWith('/')) return path;
    if (path === '..') {
      const parts = this.currentDir.split('/').filter(Boolean);
      parts.pop();
      return '/' + parts.join('/') || '/';
    }
    return this.currentDir === '/' ? `/${path}` : `${this.currentDir}/${path}`;
  }

  _autocomplete() {
    const val = this.inputEl.value;
    const parts = val.split(/\s+/);
    if (parts.length < 2) return;
    const partial = parts[parts.length - 1];
    const entries = this.currentScenario?.filesystem?.[this.currentDir] || [];
    const matches = entries.filter(e => e.name.startsWith(partial));
    if (matches.length === 1) {
      parts[parts.length - 1] = matches[0].name;
      this.inputEl.value = parts.join(' ');
    }
  }
}
