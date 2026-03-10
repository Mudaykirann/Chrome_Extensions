// Tab Graveyard — popup.js

let graves = [];
let sortOrder = 'newest';
let searchQuery = '';
let currentTab = null;

const graveyardEl = document.getElementById('graveyard');
const buriedCountEl = document.getElementById('buriedCount');
const statsTextEl = document.getElementById('statsText');
const searchInput = document.getElementById('searchInput');
const noteInput = document.getElementById('noteInput');
const buryBtn = document.getElementById('buryBtn');
const cancelBtn = document.getElementById('cancelBtn');
const sortBtn = document.getElementById('sortBtn');
const clearAllBtn = document.getElementById('clearAllBtn');
const currentTitle = document.getElementById('currentTitle');
const currentFavicon = document.getElementById('currentFavicon');

// ── Init ──────────────────────────────────────────────────────────────────────
async function init() {
  // Load current tab info
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    currentTab = tab;
    if (tab) {
      currentTitle.textContent = tab.title || tab.url;
      currentFavicon.src = tab.favIconUrl || getFaviconUrl(tab.url);
      currentFavicon.onerror = () => { currentFavicon.style.display = 'none'; };
    }
  } catch (e) {
    currentTitle.textContent = 'Unknown tab';
  }

  // Load saved graves
  const result = await chrome.storage.local.get(['graves']);
  graves = result.graves || [];
  renderAll();

  // Check for pending bury (from keyboard shortcut)
  const pending = await chrome.storage.local.get(['pendingBury']);
  if (pending.pendingBury) {
    noteInput.focus();
    await chrome.storage.local.remove('pendingBury');
  }
}

// ── Bury ──────────────────────────────────────────────────────────────────────
buryBtn.addEventListener('click', async () => {
  if (!currentTab) return;

  const note = noteInput.value.trim();
  buryBtn.classList.add('burying');
  setTimeout(() => buryBtn.classList.remove('burying'), 400);

  const grave = {
    id: Date.now().toString(),
    url: currentTab.url,
    title: currentTab.title || currentTab.url,
    favicon: currentTab.favIconUrl || getFaviconUrl(currentTab.url),
    note: note,
    domain: extractDomain(currentTab.url),
    buriedAt: Date.now()
  };

  graves.unshift(grave);
  await saveGraves();

  // Close the tab
  try {
    await chrome.tabs.remove(currentTab.id);
  } catch (e) { /* tab might already be closed */ }

  // Reset form state — tab is gone, show confirmation
  currentTitle.textContent = '✓ Tab buried successfully';
  currentFavicon.style.display = 'none';
  noteInput.value = '';
  noteInput.placeholder = 'Bury another tab…';
  buryBtn.disabled = true;
  buryBtn.textContent = '🪦 Buried!';
  buryBtn.style.opacity = '0.5';

  renderAll();
});

cancelBtn.addEventListener('click', () => {
  window.close();
});

// ── Search & Sort ─────────────────────────────────────────────────────────────
searchInput.addEventListener('input', () => {
  searchQuery = searchInput.value.toLowerCase();
  renderGraveyard();
});

sortBtn.addEventListener('click', () => {
  sortOrder = sortOrder === 'newest' ? 'oldest' : 'newest';
  sortBtn.textContent = sortOrder === 'newest' ? 'newest ↓' : 'oldest ↑';
  renderGraveyard();
});

clearAllBtn.addEventListener('click', async () => {
  if (graves.length === 0) return;
  if (confirm(`Permanently delete all ${graves.length} buried tabs?`)) {
    graves = [];
    await saveGraves();
    renderAll();
  }
});

// ── Render ────────────────────────────────────────────────────────────────────
function renderAll() {
  buriedCountEl.textContent = graves.length;
  statsTextEl.textContent = `${graves.length} tab${graves.length !== 1 ? 's' : ''} at rest`;
  renderGraveyard();
}

function renderGraveyard() {
  let filtered = graves.filter(g => {
    if (!searchQuery) return true;
    return (
      g.title.toLowerCase().includes(searchQuery) ||
      g.url.toLowerCase().includes(searchQuery) ||
      (g.note && g.note.toLowerCase().includes(searchQuery)) ||
      g.domain.toLowerCase().includes(searchQuery)
    );
  });

  if (sortOrder === 'oldest') {
    filtered = [...filtered].reverse();
  }

  if (filtered.length === 0) {
    if (graves.length === 0) {
      graveyardEl.innerHTML = `
        <div class="empty-state">
          <div class="empty-skull">🪦</div>
          <div class="empty-text">The graveyard is empty.<br/>Bury your first tab above.</div>
        </div>`;
    } else {
      graveyardEl.innerHTML = `<div class="no-results">No graves match "<em>${esc(searchQuery)}</em>"</div>`;
    }
    return;
  }

  graveyardEl.innerHTML = filtered.map((g, i) => buildTombstone(g, i, searchQuery)).join('');

  // Bind action buttons
  graveyardEl.querySelectorAll('.action-resurrect').forEach(btn => {
    btn.addEventListener('click', () => resurrect(btn.dataset.id));
  });

  graveyardEl.querySelectorAll('.action-delete').forEach(btn => {
    btn.addEventListener('click', () => deleteGrave(btn.dataset.id));
  });
}

function buildTombstone(g, index, query) {
  const delay = Math.min(index * 40, 300);
  const dateStr = formatDate(g.buriedAt);
  const noteHtml = g.note
    ? `<div class="tombstone-note">${highlight(esc(g.note), query)}</div>`
    : '';

  return `
    <div class="tombstone" style="animation-delay: ${delay}ms">
      <div class="tombstone-top">
        <img class="tombstone-favicon" src="${esc(g.favicon)}" alt=""
             onerror="this.style.display='none'"/>
        <div class="tombstone-info">
          <div class="tombstone-title">${highlight(esc(g.title), query)}</div>
          <div class="tombstone-url">${highlight(esc(g.domain), query)}</div>
        </div>
        <div class="tombstone-actions">
          <a class="action-btn action-resurrect" data-id="${g.id}" title="Resurrect tab (open)" href="#">↗</a>
          <button class="action-btn delete action-delete" data-id="${g.id}" title="Delete forever">✕</button>
        </div>
      </div>
      ${noteHtml}
      <div class="tombstone-meta">
        <span class="tombstone-date">buried ${dateStr}</span>
        <span class="tombstone-rip">R.I.P.</span>
      </div>
    </div>`;
}

// ── Actions ───────────────────────────────────────────────────────────────────
async function resurrect(id) {
  const grave = graves.find(g => g.id === id);
  if (!grave) return;
  await chrome.tabs.create({ url: grave.url, active: true });
  // Remove from graveyard
  graves = graves.filter(g => g.id !== id);
  await saveGraves();
  renderAll();
}

async function deleteGrave(id) {
  graves = graves.filter(g => g.id !== id);
  await saveGraves();
  renderAll();
}

// ── Storage ───────────────────────────────────────────────────────────────────
async function saveGraves() {
  await chrome.storage.local.set({ graves });
}

// ── Helpers ───────────────────────────────────────────────────────────────────
function extractDomain(url) {
  try {
    return new URL(url).hostname.replace('www.', '');
  } catch { return url; }
}

function getFaviconUrl(url) {
  try {
    const domain = new URL(url).hostname;
    return `https://www.google.com/s2/favicons?domain=${domain}&sz=32`;
  } catch { return ''; }
}

function formatDate(ts) {
  const d = new Date(ts);
  const now = new Date();
  const diffMs = now - d;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function highlight(text, query) {
  if (!query) return text;
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return text.replace(new RegExp(`(${escaped})`, 'gi'), '<mark>$1</mark>');
}

function esc(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ── Boot ──────────────────────────────────────────────────────────────────────
init();
