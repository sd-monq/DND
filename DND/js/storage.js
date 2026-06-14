const Storage = {
  get(key, fallback = null) {
    try {
      const v = localStorage.getItem('dnd_' + key);
      return v ? JSON.parse(v) : fallback;
    } catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem('dnd_' + key, JSON.stringify(value)); } catch {}
  },
  remove(key) {
    try { localStorage.removeItem('dnd_' + key); } catch {}
  }
};

function toast(msg, type = 'info', duration = 2500) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.textContent = msg;
  container.appendChild(t);
  setTimeout(() => t.remove(), duration);
}

function openModal(id) {
  document.getElementById(id)?.classList.remove('hidden');
}

function closeModal(id) {
  document.getElementById(id)?.classList.add('hidden');
}

function abilityMod(score) {
  return Math.floor((score - 10) / 2);
}

function profBonus(level) {
  return Math.ceil(level / 4) + 1;
}

function modStr(mod) {
  return (mod >= 0 ? '+' : '') + mod;
}

function rollDie(sides) {
  return Math.floor(Math.random() * sides) + 1;
}

function getCurrentPage() {
  return window.location.pathname.split('/').pop() || 'index.html';
}

document.addEventListener('DOMContentLoaded', () => {
  const page = getCurrentPage();
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });
});
