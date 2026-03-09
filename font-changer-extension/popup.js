// ─── 104 FONTS ACROSS 8 CATEGORIES ───────────────────────────────────────────
const CATEGORIES = [
  { id: 'all',         label: 'All' },
  { id: 'sans',        label: 'Sans-Serif' },
  { id: 'serif',       label: 'Serif' },
  { id: 'display',     label: 'Display' },
  { id: 'mono',        label: 'Monospace' },
  { id: 'handwriting', label: 'Handwriting' },
  { id: 'slab',        label: 'Slab Serif' },
  { id: 'condensed',   label: 'Condensed' },
  { id: 'retro',       label: 'Retro / Vintage' },
];

const FONTS = [
  // SANS-SERIF (16)
  { name: 'DM Sans',           family: 'DM Sans',            cat: 'sans' },
  { name: 'Inter',             family: 'Inter',              cat: 'sans' },
  { name: 'Nunito',            family: 'Nunito',             cat: 'sans' },
  { name: 'Poppins',           family: 'Poppins',            cat: 'sans' },
  { name: 'Raleway',           family: 'Raleway',            cat: 'sans' },
  { name: 'Josefin Sans',      family: 'Josefin Sans',       cat: 'sans' },
  { name: 'IBM Plex Sans',     family: 'IBM Plex Sans',      cat: 'sans' },
  { name: 'Outfit',            family: 'Outfit',             cat: 'sans' },
  { name: 'Plus Jakarta',      family: 'Plus Jakarta Sans',  cat: 'sans' },
  { name: 'Manrope',           family: 'Manrope',            cat: 'sans' },
  { name: 'Figtree',           family: 'Figtree',            cat: 'sans' },
  { name: 'Jost',              family: 'Jost',               cat: 'sans' },
  { name: 'Kanit',             family: 'Kanit',              cat: 'sans' },
  { name: 'Work Sans',         family: 'Work Sans',          cat: 'sans' },
  { name: 'Mulish',            family: 'Mulish',             cat: 'sans' },
  { name: 'Quicksand',         family: 'Quicksand',          cat: 'sans' },
  // SERIF (14)
  { name: 'Playfair',          family: 'Playfair Display',   cat: 'serif' },
  { name: 'Lora',              family: 'Lora',               cat: 'serif' },
  { name: 'Merriweather',      family: 'Merriweather',       cat: 'serif' },
  { name: 'Crimson Pro',       family: 'Crimson Pro',        cat: 'serif' },
  { name: 'EB Garamond',       family: 'EB Garamond',        cat: 'serif' },
  { name: 'Cormorant',         family: 'Cormorant Garamond', cat: 'serif' },
  { name: 'Source Serif 4',    family: 'Source Serif 4',     cat: 'serif' },
  { name: 'Libre Baskerville', family: 'Libre Baskerville',  cat: 'serif' },
  { name: 'Spectral',          family: 'Spectral',           cat: 'serif' },
  { name: 'Bitter',            family: 'Bitter',             cat: 'serif' },
  { name: 'Domine',            family: 'Domine',             cat: 'serif' },
  { name: 'Neuton',            family: 'Neuton',             cat: 'serif' },
  { name: 'Cardo',             family: 'Cardo',              cat: 'serif' },
  { name: 'Sorts Mill Goudy',  family: 'Sorts Mill Goudy',   cat: 'serif' },
  // DISPLAY (14)
  { name: 'Bebas Neue',        family: 'Bebas Neue',         cat: 'display' },
  { name: 'Syne',              family: 'Syne',               cat: 'display' },
  { name: 'Righteous',         family: 'Righteous',          cat: 'display' },
  { name: 'Pacifico',          family: 'Pacifico',           cat: 'display' },
  { name: 'Lilita One',        family: 'Lilita One',         cat: 'display' },
  { name: 'Fredoka One',       family: 'Fredoka One',        cat: 'display' },
  { name: 'Boogaloo',          family: 'Boogaloo',           cat: 'display' },
  { name: 'Alfa Slab One',     family: 'Alfa Slab One',      cat: 'display' },
  { name: 'Abril Fatface',     family: 'Abril Fatface',      cat: 'display' },
  { name: 'Lobster',           family: 'Lobster',            cat: 'display' },
  { name: 'Comfortaa',         family: 'Comfortaa',          cat: 'display' },
  { name: 'Baloo 2',           family: 'Baloo 2',            cat: 'display' },
  { name: 'Yeseva One',        family: 'Yeseva One',         cat: 'display' },
  { name: 'Poiret One',        family: 'Poiret One',         cat: 'display' },
  // MONOSPACE (12)
  { name: 'Fira Code',         family: 'Fira Code',          cat: 'mono' },
  { name: 'Space Mono',        family: 'Space Mono',         cat: 'mono' },
  { name: 'Courier Prime',     family: 'Courier Prime',      cat: 'mono' },
  { name: 'IBM Plex Mono',     family: 'IBM Plex Mono',      cat: 'mono' },
  { name: 'Roboto Mono',       family: 'Roboto Mono',        cat: 'mono' },
  { name: 'Source Code Pro',   family: 'Source Code Pro',    cat: 'mono' },
  { name: 'Inconsolata',       family: 'Inconsolata',        cat: 'mono' },
  { name: 'JetBrains Mono',    family: 'JetBrains Mono',     cat: 'mono' },
  { name: 'Overpass Mono',     family: 'Overpass Mono',      cat: 'mono' },
  { name: 'Share Tech Mono',   family: 'Share Tech Mono',    cat: 'mono' },
  { name: 'Nanum Gothic Cod',  family: 'Nanum Gothic Coding',cat: 'mono' },
  { name: 'Cutive Mono',       family: 'Cutive Mono',        cat: 'mono' },
  // HANDWRITING (12)
  { name: 'Caveat',            family: 'Caveat',             cat: 'handwriting' },
  { name: 'Dancing Script',    family: 'Dancing Script',     cat: 'handwriting' },
  { name: 'Indie Flower',      family: 'Indie Flower',       cat: 'handwriting' },
  { name: 'Satisfy',           family: 'Satisfy',            cat: 'handwriting' },
  { name: 'Patrick Hand',      family: 'Patrick Hand',       cat: 'handwriting' },
  { name: 'Kalam',             family: 'Kalam',              cat: 'handwriting' },
  { name: 'Shadows Into Light',family: 'Shadows Into Light', cat: 'handwriting' },
  { name: 'Amatic SC',         family: 'Amatic SC',          cat: 'handwriting' },
  { name: 'Homemade Apple',    family: 'Homemade Apple',     cat: 'handwriting' },
  { name: 'Courgette',         family: 'Courgette',          cat: 'handwriting' },
  { name: 'Parisienne',        family: 'Parisienne',         cat: 'handwriting' },
  { name: 'Yellowtail',        family: 'Yellowtail',         cat: 'handwriting' },
  // SLAB SERIF (10)
  { name: 'Roboto Slab',       family: 'Roboto Slab',        cat: 'slab' },
  { name: 'Zilla Slab',        family: 'Zilla Slab',         cat: 'slab' },
  { name: 'Arvo',              family: 'Arvo',               cat: 'slab' },
  { name: 'Crete Round',       family: 'Crete Round',        cat: 'slab' },
  { name: 'Bree Serif',        family: 'Bree Serif',         cat: 'slab' },
  { name: 'Rokkitt',           family: 'Rokkitt',            cat: 'slab' },
  { name: 'Slabo 27px',        family: 'Slabo 27px',         cat: 'slab' },
  { name: 'Enriqueta',         family: 'Enriqueta',          cat: 'slab' },
  { name: 'Kameron',           family: 'Kameron',            cat: 'slab' },
  { name: 'Ultra',             family: 'Ultra',              cat: 'slab' },
  // CONDENSED (10)
  { name: 'Barlow Cond.',      family: 'Barlow Condensed',   cat: 'condensed' },
  { name: 'Roboto Cond.',      family: 'Roboto Condensed',   cat: 'condensed' },
  { name: 'Source Sans 3',     family: 'Source Sans 3',      cat: 'condensed' },
  { name: 'Oswald',            family: 'Oswald',             cat: 'condensed' },
  { name: 'Anton',             family: 'Anton',              cat: 'condensed' },
  { name: 'Fjalla One',        family: 'Fjalla One',         cat: 'condensed' },
  { name: 'Yanone Kaffeesatz', family: 'Yanone Kaffeesatz',  cat: 'condensed' },
  { name: 'Saira Cond.',       family: 'Saira Condensed',    cat: 'condensed' },
  { name: 'Changa',            family: 'Changa',             cat: 'condensed' },
  { name: 'Teko',              family: 'Teko',               cat: 'condensed' },
  // RETRO / VINTAGE (10)
  { name: 'Press Start 2P',    family: 'Press Start 2P',     cat: 'retro' },
  { name: 'VT323',             family: 'VT323',              cat: 'retro' },
  { name: 'Bangers',           family: 'Bangers',            cat: 'retro' },
  { name: 'Permanent Marker',  family: 'Permanent Marker',   cat: 'retro' },
  { name: 'Black Ops One',     family: 'Black Ops One',      cat: 'retro' },
  { name: 'Bungee',            family: 'Bungee',             cat: 'retro' },
  { name: 'Russo One',         family: 'Russo One',          cat: 'retro' },
  { name: 'Monoton',           family: 'Monoton',            cat: 'retro' },
  { name: 'Audiowide',         family: 'Audiowide',          cat: 'retro' },
  { name: 'Tourney',           family: 'Tourney',            cat: 'retro' },
];

// STATE
let selectedFont  = FONTS[0].family;
let activeCategory = 'all';
let searchQuery   = '';
let sizeScale     = 100;
let enabled       = true;

// DOM REFS
const previewText  = document.getElementById('previewText');
const previewName  = document.getElementById('previewName');
const previewCatEl = document.getElementById('previewCat');
const fontGrid     = document.getElementById('fontGrid');
const tabsEl       = document.getElementById('tabs');
const searchInput  = document.getElementById('searchInput');
const sizeSlider   = document.getElementById('sizeSlider');
const sizeVal      = document.getElementById('sizeVal');
const applyBtn     = document.getElementById('applyBtn');
const resetBtn     = document.getElementById('resetBtn');
const enableToggle = document.getElementById('enableToggle');
const visibleCount = document.getElementById('visibleCount');

// BUILD TABS
CATEGORIES.forEach(cat => {
  const count = cat.id === 'all' ? FONTS.length : FONTS.filter(f => f.cat === cat.id).length;
  const tab = document.createElement('div');
  tab.className = 'tab' + (cat.id === 'all' ? ' active' : '');
  tab.dataset.cat = cat.id;
  tab.innerHTML = cat.label + '<span class="cnt"> ' + count + '</span>';
  tab.addEventListener('click', () => {
    activeCategory = cat.id;
    searchInput.value = '';
    searchQuery = '';
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    renderFonts();
  });
  tabsEl.appendChild(tab);
});

// LAZY LOAD GOOGLE FONTS
const loadedFonts = new Set();
function injectGoogleFontsBatch(families) {
  const toLoad = families.filter(f => !loadedFonts.has(f));
  if (!toLoad.length) return;
  toLoad.forEach(f => loadedFonts.add(f));
  const params = toLoad.map(f => 'family=' + encodeURIComponent(f) + ':wght@400;600;700').join('&');
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'https://fonts.googleapis.com/css2?' + params + '&display=swap';
  document.head.appendChild(link);
}

// RENDER FONTS
function renderFonts() {
  const q = searchQuery.toLowerCase();
  const list = FONTS.filter(f => {
    const matchCat    = activeCategory === 'all' || f.cat === activeCategory;
    const matchSearch = !q || f.name.toLowerCase().includes(q) || f.family.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  visibleCount.textContent = list.length;
  fontGrid.innerHTML = '';

  if (!list.length) {
    fontGrid.innerHTML = '<div class="no-results">No fonts found for "' + searchQuery + '"</div>';
    return;
  }

  list.forEach(font => {
    const card = document.createElement('div');
    card.className = 'font-card' + (font.family === selectedFont ? ' active' : '');
    card.dataset.family = font.family;
    card.innerHTML =
      '<div class="fc-label">' + font.name + '</div>' +
      '<div class="fc-sample" style="font-family:\'' + font.family + '\',sans-serif">Aa Bb 123</div>';
    card.addEventListener('click', () => selectFont(font, card));
    fontGrid.appendChild(card);
  });

  injectGoogleFontsBatch(list.map(f => f.family));
}

// SELECT FONT
function selectFont(font, cardEl) {
  selectedFont = font.family;
  previewText.style.fontFamily = "'" + font.family + "', sans-serif";
  previewName.textContent = font.family;
  const catLabel = CATEGORIES.find(c => c.id === font.cat);
  previewCatEl.textContent = catLabel ? catLabel.label : font.cat;
  document.querySelectorAll('.font-card').forEach(c => c.classList.remove('active'));
  cardEl.classList.add('active');
  injectGoogleFontsBatch([font.family]);
}

// SEARCH
searchInput.addEventListener('input', () => {
  searchQuery = searchInput.value;
  if (searchQuery) {
    activeCategory = 'all';
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tabsEl.querySelector('[data-cat="all"]').classList.add('active');
  }
  renderFonts();
});

// SIZE SLIDER
sizeSlider.addEventListener('input', () => {
  sizeScale = parseInt(sizeSlider.value);
  sizeVal.textContent = sizeScale + '%';
});

// TOGGLE
enableToggle.addEventListener('change', () => {
  enabled = enableToggle.checked;
});

// LOAD SAVED STATE
chrome.storage.sync.get(['fontFamily', 'sizeScale', 'enabled'], (data) => {
  if (data.fontFamily) {
    selectedFont = data.fontFamily;
    const match = FONTS.find(f => f.family === data.fontFamily);
    if (match) {
      previewText.style.fontFamily = "'" + match.family + "', sans-serif";
      previewName.textContent = match.family;
      const cl = CATEGORIES.find(c => c.id === match.cat);
      previewCatEl.textContent = cl ? cl.label : match.cat;
    }
  }
  if (data.sizeScale) {
    sizeScale = data.sizeScale;
    sizeSlider.value = sizeScale;
    sizeVal.textContent = sizeScale + '%';
  }
  if (typeof data.enabled !== 'undefined') {
    enabled = data.enabled;
    enableToggle.checked = enabled;
  }
  renderFonts();
  injectGoogleFontsBatch([selectedFont]);
});

// APPLY
applyBtn.addEventListener('click', async () => {
  await chrome.storage.sync.set({ fontFamily: selectedFont, sizeScale, enabled });
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: injectFont,
    args: [selectedFont, sizeScale, enabled]
  });
  applyBtn.textContent = '✓ Applied!';
  applyBtn.classList.add('success');
  setTimeout(() => {
    applyBtn.textContent = 'Apply to This Tab';
    applyBtn.classList.remove('success');
  }, 1600);
});

// RESET
resetBtn.addEventListener('click', async () => {
  await chrome.storage.sync.set({ fontFamily: null, sizeScale: 100, enabled: false });
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  chrome.scripting.executeScript({ target: { tabId: tab.id }, func: removeFont });
  resetBtn.textContent = '✓ Done';
  setTimeout(() => { resetBtn.textContent = 'Reset'; }, 1400);
});

// PAGE-INJECTED FUNCTIONS
function injectFont(fontFamily, sizeScale, enabled) {
  var STYLE_ID = 'fontcraft-style';
  var LINK_ID  = 'fontcraft-link';
  var old = document.getElementById(STYLE_ID);
  if (old) old.remove();
  if (!enabled) return;
  var link = document.getElementById(LINK_ID);
  if (!link) {
    link = document.createElement('link');
    link.id = LINK_ID;
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }
  link.href = 'https://fonts.googleapis.com/css2?family=' + encodeURIComponent(fontFamily) + ':wght@300;400;600;700&display=swap';
  var style = document.createElement('style');
  style.id = STYLE_ID;
  style.textContent = '*, *::before, *::after { font-family: \'' + fontFamily + '\', sans-serif !important; } html { font-size: ' + sizeScale + '% !important; }';
  document.head.appendChild(style);
}

function removeFont() {
  ['fontcraft-style','fontcraft-link'].forEach(function(id) {
    var el = document.getElementById(id);
    if (el) el.remove();
  });
}
