// Requires storage.js to be loaded first
// Patches Storage.set to trigger debounced auto-save on every data change

const AutoSave = {
  _timer: null,
  _lastSaved: null,

  captureState() {
    return {
      ts: Date.now(),
      characters: Storage.get('characters', []),
      currentCharId: Storage.get('currentCharId', null),
      combatants: Storage.get('combatants', []),
      currentTurn: Storage.get('currentTurn', -1),
      round: Storage.get('round', 0),
      turnCount: Storage.get('turnCount', 0),
      notes: Storage.get('notes', { campaigns: [] }),
      currentCampaignId: Storage.get('currentCampaignId', null),
      rollHistory: Storage.get('rollHistory', []).slice(0, 30)
    };
  },

  scheduleAuto() {
    clearTimeout(this._timer);
    this._timer = setTimeout(() => this.auto(), 3000);
  },

  auto() {
    const state = this.captureState();
    Storage.set('lastSession', state);
    this._lastSaved = Date.now();
    this._updateSaveIndicator();
  },

  saveCheckpoint(label) {
    const state = this.captureState();
    state.label = label || this._defaultLabel();
    state.id = Date.now();
    state.ts = Date.now();

    const list = Storage.get('checkpoints', []);
    list.unshift(state);
    if (list.length > 20) list.pop();
    Storage.set('checkpoints', list);
    Storage.set('lastSession', state);
    this._lastSaved = Date.now();
    this._updateSaveIndicator();
    return state;
  },

  restore(cpId) {
    const list = Storage.get('checkpoints', []);
    const cp = list.find(c => c.id === cpId);
    if (!cp) return;

    // Back up current state before restoring
    const cur = this.captureState();
    cur.label = '(สำรองก่อน Restore อัตโนมัติ)';
    cur.id = Date.now() + 1;
    list.unshift(cur);
    Storage.set('checkpoints', list);

    // Apply checkpoint
    const keys = ['characters','currentCharId','combatants','currentTurn',
                  'round','turnCount','notes','currentCampaignId','rollHistory'];
    keys.forEach(k => { if (cp[k] !== undefined) Storage.set(k, cp[k]); });

    return cp;
  },

  deleteCheckpoint(cpId) {
    const list = Storage.get('checkpoints', []).filter(c => c.id !== cpId);
    Storage.set('checkpoints', list);
  },

  getLastSession() { return Storage.get('lastSession', null); },
  getCheckpoints() { return Storage.get('checkpoints', []); },

  summary(state) {
    if (!state) return null;
    const campaigns = state.notes?.campaigns || [];
    const campaign = campaigns.find(c => c.id === state.currentCampaignId) || campaigns[0] || null;
    const combatActive = (state.round || 0) > 0 && (state.combatants || []).length > 0;
    return {
      ts: state.ts,
      label: state.label || null,
      chars: (state.characters || []).slice(0, 5).map(c => ({
        name: c.name, class: c.class, level: c.level,
        hp: c.currentHp, maxHp: c.maxHp
      })),
      campaign: campaign ? { name: campaign.name, sessions: campaign.sessions?.length || 0 } : null,
      combat: combatActive ? { round: state.round, count: state.combatants.length } : null
    };
  },

  timeAgo(ts) {
    if (!ts) return '';
    const diff = Date.now() - ts;
    const m = Math.floor(diff / 60000);
    const h = Math.floor(m / 60);
    const d = Math.floor(h / 24);
    if (d > 0) return `${d} วันที่แล้ว`;
    if (h > 0) return `${h} ชั่วโมงที่แล้ว`;
    if (m > 0) return `${m} นาทีที่แล้ว`;
    return 'เมื่อกี้';
  },

  _defaultLabel() {
    return new Date().toLocaleDateString('th-TH', { day:'numeric', month:'short', year:'numeric',
      hour:'2-digit', minute:'2-digit' });
  },

  _updateSaveIndicator() {
    const el = document.getElementById('saveIndicatorText');
    if (el && this._lastSaved) el.textContent = 'บันทึกแล้ว ' + this.timeAgo(this._lastSaved);
  },

  // ── UI Injection ────────────────────────────────────────────────────────────

  injectUI() {
    // Inject styles
    const style = document.createElement('style');
    style.textContent = `
      #floatSaveBtn {
        position: fixed;
        bottom: 1.5rem;
        left: 1.5rem;
        z-index: 400;
        display: flex;
        align-items: center;
        gap: 8px;
        background: var(--bg-panel);
        border: 1px solid var(--border-gold);
        border-radius: 30px;
        padding: 8px 14px;
        cursor: pointer;
        box-shadow: 0 4px 20px rgba(0,0,0,0.5);
        transition: all 0.2s;
        color: var(--text-secondary);
        font-family: 'Cinzel', serif;
        font-size: 0.78rem;
        user-select: none;
      }
      #floatSaveBtn:hover {
        border-color: var(--gold);
        color: var(--gold);
        box-shadow: 0 4px 24px rgba(201,168,76,0.2);
      }
      #floatSaveBtn .save-dot {
        width: 8px; height: 8px; border-radius: 50%;
        background: var(--success-light);
        animation: pulse 2s ease infinite;
        flex-shrink: 0;
      }

      #cpPanel {
        position: fixed;
        bottom: 4.5rem;
        left: 1.5rem;
        z-index: 401;
        width: 320px;
        background: var(--bg-panel);
        border: 1px solid var(--border-gold);
        border-radius: 10px;
        box-shadow: 0 8px 40px rgba(0,0,0,0.7);
        animation: slideUp 0.2s ease;
        overflow: hidden;
      }

      #cpPanel .cp-header {
        background: var(--bg-card);
        padding: 12px 16px;
        border-bottom: 1px solid var(--border-gold);
        font-family: 'Cinzel', serif;
        font-size: 0.85rem;
        color: var(--gold);
        display: flex;
        align-items: center;
        justify-content: space-between;
      }

      #cpPanel .cp-body { padding: 12px 14px; }

      #cpPanel .cp-save-row {
        display: flex;
        gap: 6px;
        margin-bottom: 12px;
      }

      #cpPanel .cp-label-input {
        flex: 1;
        background: var(--bg-input);
        border: 1px solid var(--border);
        border-radius: 4px;
        color: var(--text-primary);
        padding: 6px 10px;
        font-family: 'Crimson Text', serif;
        font-size: 0.9rem;
        outline: none;
      }
      #cpPanel .cp-label-input:focus { border-color: var(--gold); }

      #cpPanel .cp-list { max-height: 280px; overflow-y: auto; }

      #cpPanel .cp-item {
        display: flex;
        align-items: flex-start;
        gap: 8px;
        padding: 8px 4px;
        border-bottom: 1px solid var(--border);
        animation: fadeIn 0.2s ease;
      }
      #cpPanel .cp-item:last-child { border-bottom: none; }

      #cpPanel .cp-item-info { flex: 1; min-width: 0; }

      #cpPanel .cp-item-label {
        font-size: 0.85rem;
        color: var(--text-primary);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      #cpPanel .cp-item-meta {
        font-size: 0.72rem;
        color: var(--text-muted);
        margin-top: 2px;
      }

      #cpPanel .cp-item-actions { display: flex; gap: 4px; flex-shrink: 0; }

      #cpPanel .cp-empty {
        text-align: center;
        padding: 1.5rem 0;
        color: var(--text-muted);
        font-size: 0.85rem;
      }

      /* Last Session Widget on index.html */
      .ls-widget {
        background: var(--bg-panel);
        border: 1px solid var(--border-gold);
        border-radius: 10px;
        padding: 1.5rem;
        margin-bottom: 2rem;
        position: relative;
        overflow: hidden;
      }
      .ls-widget::before {
        content: '';
        position: absolute;
        top: 0; left: 0; right: 0;
        height: 2px;
        background: linear-gradient(to right, transparent, var(--gold), transparent);
      }

      .ls-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 1rem;
      }

      .ls-title {
        font-family: 'Cinzel', serif;
        font-size: 0.85rem;
        color: var(--gold);
        text-transform: uppercase;
        letter-spacing: 1px;
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .ls-time-badge {
        background: rgba(201,168,76,0.1);
        border: 1px solid var(--border-gold);
        border-radius: 12px;
        padding: 2px 10px;
        font-size: 0.75rem;
        color: var(--text-secondary);
      }

      .ls-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 1rem;
        margin-bottom: 1.25rem;
      }

      .ls-section-label {
        font-family: 'Cinzel', serif;
        font-size: 0.65rem;
        text-transform: uppercase;
        letter-spacing: 1px;
        color: var(--text-muted);
        margin-bottom: 6px;
      }

      .ls-char-row {
        display: flex;
        align-items: center;
        gap: 6px;
        margin-bottom: 4px;
        font-size: 0.85rem;
      }

      .ls-hp-mini {
        height: 4px;
        border-radius: 2px;
        flex: 1;
        background: var(--bg-secondary);
        overflow: hidden;
      }

      .ls-hp-fill { height: 100%; border-radius: 2px; }

      .ls-combat-badge {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        background: rgba(122,21,21,0.2);
        border: 1px solid var(--danger);
        border-radius: 6px;
        padding: 6px 10px;
        font-size: 0.85rem;
        color: #e08080;
      }

      .ls-combat-dot {
        width: 8px; height: 8px; border-radius: 50%;
        background: var(--danger-light);
        animation: pulse 1s ease infinite;
        flex-shrink: 0;
      }

      .ls-actions {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
      }

      .ls-no-session {
        text-align: center;
        padding: 2rem 1rem;
        color: var(--text-muted);
        font-size: 0.9rem;
      }
    `;
    document.head.appendChild(style);

    // Floating Save Button
    const btn = document.createElement('div');
    btn.id = 'floatSaveBtn';
    btn.innerHTML = `
      <div class="save-dot"></div>
      <span id="saveIndicatorText">Auto-save</span>
    `;
    btn.addEventListener('click', () => this.toggleCpPanel());
    document.body.appendChild(btn);

    // Checkpoint Panel (hidden)
    const panel = document.createElement('div');
    panel.id = 'cpPanel';
    panel.classList.add('hidden');
    panel.innerHTML = `
      <div class="cp-header">
        <span>💾 Checkpoints</span>
        <button style="background:none;border:none;color:var(--text-muted);cursor:pointer;font-size:1.1rem"
          onclick="AutoSave.closeCpPanel()">×</button>
      </div>
      <div class="cp-body">
        <div class="cp-save-row">
          <input class="cp-label-input" id="cpLabelInput" type="text" placeholder="ชื่อ checkpoint (ไม่บังคับ)"
            onkeydown="if(event.key==='Enter')AutoSave.doSaveCheckpoint()">
          <button class="btn btn-gold btn-sm" onclick="AutoSave.doSaveCheckpoint()">💾 Save</button>
        </div>
        <div class="cp-list" id="cpListContainer"></div>
      </div>
    `;
    document.body.appendChild(panel);

    // Close panel when clicking outside
    document.addEventListener('click', e => {
      if (!e.target.closest('#cpPanel') && !e.target.closest('#floatSaveBtn')) {
        this.closeCpPanel();
      }
    });

    // Initial indicator update
    const last = this.getLastSession();
    if (last) {
      this._lastSaved = last.ts;
      this._updateSaveIndicator();
    }

    // Update indicator every 30s
    setInterval(() => this._updateSaveIndicator(), 30000);
  },

  toggleCpPanel() {
    const panel = document.getElementById('cpPanel');
    if (panel.classList.contains('hidden')) {
      this.renderCpList();
      panel.classList.remove('hidden');
    } else {
      this.closeCpPanel();
    }
  },

  closeCpPanel() {
    document.getElementById('cpPanel')?.classList.add('hidden');
  },

  doSaveCheckpoint() {
    const label = document.getElementById('cpLabelInput')?.value.trim();
    this.saveCheckpoint(label || null);
    document.getElementById('cpLabelInput').value = '';
    this.renderCpList();
    if (typeof toast === 'function') toast('บันทึก Checkpoint แล้ว ✓', 'success');
  },

  renderCpList() {
    const container = document.getElementById('cpListContainer');
    if (!container) return;
    const list = this.getCheckpoints();

    if (list.length === 0) {
      container.innerHTML = `<div class="cp-empty">ยังไม่มี Checkpoint<br>กด Save เพื่อบันทึก</div>`;
      return;
    }

    container.innerHTML = list.map(cp => {
      const summ = this.summary(cp);
      const meta = [
        this.timeAgo(cp.ts),
        summ?.campaign ? summ.campaign.name : null,
        summ?.combat ? `⚔️ Round ${summ.combat.round}` : null,
        summ?.chars?.length ? `${summ.chars.length} ตัวละคร` : null
      ].filter(Boolean).join(' · ');

      return `
        <div class="cp-item">
          <div class="cp-item-info">
            <div class="cp-item-label" title="${cp.label || ''}">${cp.label || 'Checkpoint'}</div>
            <div class="cp-item-meta">${meta}</div>
          </div>
          <div class="cp-item-actions">
            <button class="btn btn-ghost btn-sm" title="Restore" onclick="AutoSave.confirmRestore(${cp.id})">↩ Load</button>
            <button class="btn btn-danger btn-sm btn-icon" title="ลบ" onclick="AutoSave.confirmDeleteCp(${cp.id})">×</button>
          </div>
        </div>`;
    }).join('');
  },

  confirmRestore(cpId) {
    const cp = this.getCheckpoints().find(c => c.id === cpId);
    if (!cp) return;
    if (!confirm(`Restore checkpoint "${cp.label}"?\n\nสถานะปัจจุบันจะถูกบันทึกไว้อัตโนมัติก่อน Restore`)) return;
    this.restore(cpId);
    if (typeof toast === 'function') toast('Restored แล้ว — กำลัง refresh...', 'success');
    setTimeout(() => location.reload(), 1000);
  },

  confirmDeleteCp(cpId) {
    const cp = this.getCheckpoints().find(c => c.id === cpId);
    if (!cp) return;
    if (!confirm(`ลบ checkpoint "${cp.label}"?`)) return;
    this.deleteCheckpoint(cpId);
    this.renderCpList();
    if (typeof toast === 'function') toast('ลบ Checkpoint แล้ว', 'info');
  },

  // ── Last Session Widget (for index.html) ────────────────────────────────────

  renderLastSessionWidget(containerId) {
    const el = document.getElementById(containerId);
    if (!el) return;

    const last = this.getLastSession();
    if (!last) {
      el.innerHTML = `
        <div class="ls-widget">
          <div class="ls-no-session">
            <p>ยังไม่มีข้อมูล Session ก่อนหน้า</p>
            <p style="font-size:0.8rem;margin-top:4px">เริ่มเล่นได้เลย — ระบบจะบันทึกอัตโนมัติ</p>
          </div>
        </div>`;
      return;
    }

    const s = this.summary(last);
    const timeAgo = this.timeAgo(last.ts);
    const isReturning = (Date.now() - last.ts) > 3600000; // > 1 hour

    // HP color helper
    const hpColor = pct => pct > 0.6 ? 'var(--success-light)' : pct > 0.3 ? 'var(--warning-light)' : 'var(--danger-light)';

    const charHtml = s.chars.length > 0
      ? s.chars.map(c => {
          const pct = c.maxHp > 0 ? c.currentHp / c.maxHp : 0;
          return `
            <div class="ls-char-row">
              <span style="min-width:110px;font-size:0.82rem;color:var(--text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${c.name}</span>
              <div class="ls-hp-mini"><div class="ls-hp-fill" style="width:${pct*100}%;background:${hpColor(pct)}"></div></div>
              <span style="font-size:0.75rem;color:${hpColor(pct)};min-width:50px;text-align:right">${c.hp}/${c.maxHp}</span>
            </div>`;
        }).join('')
      : `<span style="color:var(--text-muted);font-size:0.85rem">ยังไม่มีตัวละคร</span>`;

    const campaignHtml = s.campaign
      ? `<div style="font-size:0.9rem;color:var(--text-primary)">${s.campaign.name}</div>
         <div style="font-size:0.75rem;color:var(--text-muted);margin-top:2px">${s.campaign.sessions} sessions</div>`
      : `<span style="color:var(--text-muted);font-size:0.85rem">ยังไม่มี Campaign</span>`;

    const combatHtml = s.combat
      ? `<div class="ls-combat-badge">
           <div class="ls-combat-dot"></div>
           กำลังต่อสู้อยู่ — Round ${s.combat.round} (${s.combat.count} คน)
         </div>
         <div style="margin-top:6px"><a href="initiative-tracker.html" class="btn btn-primary btn-sm">▶ Resume Combat</a></div>`
      : `<span style="color:var(--text-muted);font-size:0.85rem">ไม่มีการต่อสู้ที่ค้างอยู่</span>`;

    // Primary resume action
    const resumeHref = s.combat ? 'initiative-tracker.html' : (s.campaign ? 'session-notes.html' : 'character-sheet.html');
    const resumeLabel = s.combat ? '▶ Resume Combat' : '▶ Continue Session';

    el.innerHTML = `
      <div class="ls-widget">
        <div class="ls-top">
          <div class="ls-title">
            ${isReturning ? '👋 ยินดีต้อนรับกลับมา!' : '⏰ เล่นต่อจากเดิม'}
          </div>
          <div class="ls-time-badge">${timeAgo}</div>
        </div>

        <div class="ls-grid">
          <div>
            <div class="ls-section-label">📜 Campaign</div>
            ${campaignHtml}
          </div>
          <div>
            <div class="ls-section-label">🧙 ตัวละคร & HP</div>
            ${charHtml}
          </div>
          <div>
            <div class="ls-section-label">⚔️ Combat Status</div>
            ${combatHtml}
          </div>
        </div>

        <div class="ls-actions">
          <a href="${resumeHref}" class="btn btn-primary">${resumeLabel}</a>
          <a href="character-sheet.html" class="btn btn-ghost">🧙 Characters</a>
          <a href="dice-roller.html" class="btn btn-ghost">🎲 Dice</a>
          <a href="session-notes.html" class="btn btn-ghost">📜 Notes</a>
        </div>
      </div>`;
  }
};

// ── Patch Storage.set to trigger auto-save ─────────────────────────────────
(function() {
  const _orig = Storage.set.bind(Storage);
  Storage.set = function(key, value) {
    _orig(key, value);
    // Don't trigger auto-save for autosave keys (avoid infinite loop)
    if (key !== 'lastSession' && key !== 'checkpoints') {
      AutoSave.scheduleAuto();
    }
  };
})();

// ── Init on DOMContentLoaded ───────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  AutoSave.injectUI();

  // Render Last Session widget if the container exists (index.html)
  if (document.getElementById('lastSessionWidget')) {
    AutoSave.renderLastSessionWidget('lastSessionWidget');
  }
});
