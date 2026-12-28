const API_BASE = 'https://100mini.com';

function getApiBase() {
  return Promise.resolve(API_BASE);
}

function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function $(sel) { return document.querySelector(sel); }
function $$(sel) { return document.querySelectorAll(sel); }

// --- State ---
let file = null;
let loggedIn = false;
let currentUser = null;
let me = {
  pageCount: 0,
  isMember: false,
  membershipExpiresAt: null,
  limit: 0,
  points: 0,
  extraUploads: 0,
};
let expiryPreset = 'permanent';   // permanent | 1h | 1d | 7d | 30d | custom
let maxViews = null;              // null = unlimited (∞); 1 = one-time
let slugStatus = 'idle';          // idle | checking | ok | length | invalid | reserved | taken
let slugCheckTimer = null;
let slugCheckSeq = 0;
let uploading = false;
let fileBytes = null;             // billable bytes (ZIP: uncompressed total)
let fileReadSeq = 0;

// --- Tags (same behavior as website TagInput) ---
const MAX_TAGS = 10;
const MAX_TAG_SUGGESTIONS = 8;
let tags = [];
let popularTags = [];
let tagOpen = false;
let tagHighlightedIndex = -1;

// --- Limits & fees (same rules as shared/types/pages.ts) ---
const MAX_CONTENT_SIZE = 5 * 1024 * 1024;
const MAX_USER_CONTENT_SIZE = 50 * 1024 * 1024;
const FREE_CONTENT_SIZE = MAX_CONTENT_SIZE;
const SIZE_BLOCK_BYTES = 5 * 1024 * 1024;
const POINTS_PER_UPLOAD = 10;
const POINTS_PER_SIZE_BLOCK = 10;
const POINTS_PER_CUSTOM_SLUG = 10;
const CUSTOM_SLUG_MIN = 3;
const CUSTOM_SLUG_MAX = 50;
const CUSTOM_SLUG_RE = /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/;
const RESERVED_SLUGS = new Set([
  'md2html', 'any2md', 'freetool', 'games', 'showcase', 'square', 'rhythm',
  'pomodoro', 'petsafe', 'petbadge', 'papercut', 'deliveryrush', 'enso',
  'outbreak', 'view', 'idphoto', 'wardrobe', 'admin', 'links', 'terms',
  'privacy', 'cookie', 'contact', 'api', 'auth', 'assets', 'p', 'thumbnails',
  'tmp', 'sitemap', 'robots', 'zh', 'en', 'es', 'pt', 'fr',
]);
const SLUG_STATUS_MESSAGES = {
  checking: 'Checking availability...',
  ok: 'Link is available',
  length: 'Must be 3-50 characters',
  invalid: 'Only lowercase letters, numbers and hyphens',
  reserved: 'This link is reserved',
  taken: 'This link is already taken',
};

const HOUR_MS = 60 * 60 * 1000;
const DAY_MS = 24 * HOUR_MS;
const MIN_EXPIRY_MS = 60 * 1000;
const MAX_EXPIRY_MS = 30 * DAY_MS;

function getMaxBytes() {
  return loggedIn ? MAX_USER_CONTENT_SIZE : MAX_CONTENT_SIZE;
}

function getActiveSize() {
  if (file) return fileBytes != null ? fileBytes : file.size;
  return new Blob([$('#htmlInput').value.trim()]).size;
}

async function getZipUncompressedSize(zipFile) {
  const buffer = await zipFile.arrayBuffer();
  const view = new DataView(buffer);
  const len = buffer.byteLength;
  if (len < 22) throw new Error('invalid zip');

  let eocd = -1;
  const minOffset = Math.max(0, len - 22 - 0xffff);
  for (let i = len - 22; i >= minOffset; i--) {
    if (view.getUint32(i, true) === 0x06054b50) {
      eocd = i;
      break;
    }
  }
  if (eocd < 0) throw new Error('invalid zip');

  const totalEntries = view.getUint16(eocd + 10, true);
  const cdSize = view.getUint32(eocd + 12, true);
  const cdOffset = view.getUint32(eocd + 16, true);
  if (totalEntries === 0xffff || cdSize === 0xffffffff || cdOffset === 0xffffffff) {
    throw new Error('zip64 unsupported');
  }

  let offset = cdOffset;
  let total = 0;
  for (let i = 0; i < totalEntries; i++) {
    if (offset + 46 > len || view.getUint32(offset, true) !== 0x02014b50) {
      throw new Error('invalid zip');
    }
    let uncompressed = view.getUint32(offset + 24, true);
    const nameLen = view.getUint16(offset + 28, true);
    const extraLen = view.getUint16(offset + 30, true);
    const commentLen = view.getUint16(offset + 32, true);

    if (uncompressed === 0xffffffff) {
      let p = offset + 46 + nameLen;
      const extraEnd = p + extraLen;
      let zip64Size = null;
      while (p + 4 <= extraEnd) {
        const id = view.getUint16(p, true);
        const size = view.getUint16(p + 2, true);
        if (id === 0x0001) {
          if (size < 8 || p + 4 + 8 > extraEnd) throw new Error('invalid zip64 extra');
          zip64Size = Number(view.getBigUint64(p + 4, true));
          break;
        }
        p += 4 + size;
      }
      if (zip64Size === null) throw new Error('invalid zip64');
      uncompressed = zip64Size;
    }

    total += uncompressed;
    offset += 46 + nameLen + extraLen + commentLen;
  }
  return total;
}

async function measureFileContentBytes(f) {
  if (!f.name.toLowerCase().endsWith('.zip')) return f.size;
  return getZipUncompressedSize(f);
}

function computeCustomMs() {
  const amount = Math.max(1, Math.floor(Number($('#expiryAmount').value) || 1));
  const unit = $('#expiryUnit').value;
  return amount * (unit === 'h' ? HOUR_MS : DAY_MS);
}

function isCustomExpiryValid() {
  const ms = computeCustomMs();
  return ms >= MIN_EXPIRY_MS && ms <= MAX_EXPIRY_MS;
}

function computeSizeFeePoints(sizeBytes) {
  const over = sizeBytes - FREE_CONTENT_SIZE;
  if (over <= 0) return 0;
  return Math.ceil(over / SIZE_BLOCK_BYTES) * POINTS_PER_SIZE_BLOCK;
}

function getSlugValue() {
  if (!loggedIn) return '';
  const input = $('#slugInput');
  return input ? input.value.trim() : '';
}

function validateCustomSlug(slug) {
  if (slug.length < CUSTOM_SLUG_MIN || slug.length > CUSTOM_SLUG_MAX) return 'length';
  if (!CUSTOM_SLUG_RE.test(slug)) return 'invalid';
  if (RESERVED_SLUGS.has(slug)) return 'reserved';
  return 'ok';
}

// Truly permanent = no expiry and no view limit. Limited links burn and
// therefore cannot be shared to the Square (matches the web UI).
function isTrulyPermanent() {
  return expiryPreset === 'permanent' && maxViews == null;
}

function computeUploadFees(contentBytes) {
  if (!loggedIn) {
    return { quotaFee: 0, sizeFee: 0, slugFee: 0, totalFee: 0, affordable: true };
  }
  const trulyPermanent = isTrulyPermanent();
  const quotaFee =
    !me.isMember && trulyPermanent && me.limit !== -1 && me.pageCount >= me.limit
      ? POINTS_PER_UPLOAD
      : 0;
  const sizeFee = computeSizeFeePoints(contentBytes);
  const slugFee = getSlugValue() ? POINTS_PER_CUSTOM_SLUG : 0;
  const totalFee = quotaFee + sizeFee + slugFee;
  return {
    quotaFee,
    sizeFee,
    slugFee,
    totalFee,
    affordable: (Number(me.points) || 0) >= totalFee,
  };
}

function renderExpiryState() {
  $$('#expirySeg .seg-btn').forEach((b) => b.classList.toggle('active', b.dataset.expiry === expiryPreset));
  $$('#viewsSeg .seg-btn').forEach((b) => {
    const v = b.dataset.views;
    const active = v === 'inf' ? maxViews == null : maxViews === Number(v);
    b.classList.toggle('active', active);
  });
  $('#expiryCustom').classList.toggle('hidden', expiryPreset !== 'custom');
  $('#expiryCustomError').classList.toggle(
    'hidden',
    !(expiryPreset === 'custom' && !isCustomExpiryValid())
  );
  $('#oneTimeCheck').checked = maxViews === 1;
  $('#shareLabel').classList.toggle('hidden', !isTrulyPermanent());
  updateUploadState();
}

function renderSlugStatus() {
  const el = $('#slugStatus');
  if (!el) return;
  if (!slugStatus || slugStatus === 'idle') {
    el.classList.add('hidden');
    el.textContent = '';
    return;
  }
  el.textContent = SLUG_STATUS_MESSAGES[slugStatus] || '';
  el.className =
    'hint-text' +
    (slugStatus === 'ok' ? ' ok' : slugStatus === 'checking' ? '' : ' error');
  el.classList.remove('hidden');
}

function handleSlugInput() {
  const input = $('#slugInput');
  if (!input) return;
  const normalized = input.value.toLowerCase().replace(/\s+/g, '');
  if (input.value !== normalized) input.value = normalized;

  clearTimeout(slugCheckTimer);
  slugCheckSeq += 1;
  const slug = input.value.trim();
  if (!slug) {
    slugStatus = 'idle';
    renderSlugStatus();
    updateUploadState();
    return;
  }
  const verdict = validateCustomSlug(slug);
  if (verdict !== 'ok') {
    slugStatus = verdict;
    renderSlugStatus();
    updateUploadState();
    return;
  }

  slugStatus = 'checking';
  renderSlugStatus();
  updateUploadState();
  const seq = slugCheckSeq;
  slugCheckTimer = setTimeout(async () => {
    try {
      const apiBase = await getApiBase();
      const res = await fetch(`${apiBase}/api/slug/available?slug=${encodeURIComponent(slug)}`);
      if (seq !== slugCheckSeq) return;
      if (res.ok) {
        const data = await res.json();
        slugStatus = data.available ? 'ok' : data.reason || 'taken';
      } else {
        slugStatus = 'idle';
      }
    } catch {
      if (seq === slugCheckSeq) slugStatus = 'idle';
    }
    if (seq !== slugCheckSeq) return;
    renderSlugStatus();
    updateUploadState();
  }, 400);
}

// --- Tags (same behavior as website TagInput) ---
function parseTagInput(raw) {
  return raw
    .split(/[,，\s]+/)
    .map((t) => t.trim())
    .filter(Boolean);
}

function getTagLanguage() {
  const raw =
    (typeof chrome !== 'undefined' && chrome.i18n && chrome.i18n.getUILanguage && chrome.i18n.getUILanguage()) ||
    navigator.language ||
    'en';
  return raw.toLowerCase().split(/[-_]/)[0];
}

async function loadPopularTags() {
  try {
    const apiBase = await getApiBase();
    const lang = getTagLanguage();
    const res = await fetch(`${apiBase}/api/tags/popular?lang=${encodeURIComponent(lang)}`);
    if (!res.ok) return;
    const data = await res.json();
    if (Array.isArray(data.tags)) {
      popularTags = data.tags.filter((t) => typeof t === 'string' && t.trim());
      renderTagSuggestions();
    }
  } catch {
    // Suggestions are optional; manual tag entry still works.
  }
}

function renderTags() {
  const chips = $('#tagChips');
  if (!chips) return;
  chips.textContent = '';
  tags.forEach((tag, index) => {
    const chip = document.createElement('span');
    chip.className = 'tag-chip';
    chip.appendChild(document.createTextNode(tag));
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'tag-chip-remove';
    remove.setAttribute('aria-label', `Remove ${tag}`);
    remove.textContent = '×';
    remove.addEventListener('mousedown', (e) => e.preventDefault());
    remove.addEventListener('click', (e) => {
      e.stopPropagation();
      removeTag(index);
    });
    chip.appendChild(remove);
    chips.appendChild(chip);
  });
}

function addTags(raw) {
  const newTags = parseTagInput(raw);
  if (newTags.length === 0) return;
  const existing = new Set(tags);
  const unique = [];
  for (const tag of newTags) {
    if (existing.has(tag)) continue;
    existing.add(tag);
    unique.push(tag);
  }
  if (unique.length > 0) {
    tags = [...tags, ...unique].slice(0, MAX_TAGS);
    renderTags();
    renderTagSuggestions();
  }
}

function removeTag(index) {
  tags = tags.filter((_, i) => i !== index);
  renderTags();
  renderTagSuggestions();
}

function getTagMatches() {
  if (tags.length >= MAX_TAGS) return [];
  const input = $('#tagsInput');
  const query = input ? input.value.trim().toLowerCase() : '';
  const selectedLower = new Set(tags.map((tag) => tag.toLowerCase()));
  return popularTags
    .filter((tag) => !selectedLower.has(tag.toLowerCase()))
    .filter((tag) => !query || tag.toLowerCase().includes(query))
    .sort((a, b) => {
      if (!query) return 0;
      const aPrefix = a.toLowerCase().startsWith(query) ? 0 : 1;
      const bPrefix = b.toLowerCase().startsWith(query) ? 0 : 1;
      return aPrefix - bPrefix;
    })
    .slice(0, MAX_TAG_SUGGESTIONS);
}

function renderTagSuggestions() {
  const input = $('#tagsInput');
  const list = $('#tagSuggestions');
  if (!input || !list) return;

  const matches = getTagMatches();
  const show = tagOpen && matches.length > 0;
  input.setAttribute('aria-expanded', String(show));
  input.setAttribute('aria-activedescendant', show && tagHighlightedIndex >= 0 ? `tag-option-${tagHighlightedIndex}` : '');

  if (!show) {
    list.classList.add('hidden');
    list.textContent = '';
    return;
  }

  if (tagHighlightedIndex >= matches.length) tagHighlightedIndex = matches.length - 1;

  list.textContent = '';
  if (!input.value.trim()) {
    const label = document.createElement('div');
    label.className = 'tag-suggestions-label';
    label.textContent = 'Popular tags';
    list.appendChild(label);
  }

  matches.forEach((tag, i) => {
    const option = document.createElement('button');
    option.type = 'button';
    option.id = `tag-option-${i}`;
    option.className = 'tag-suggestion' + (i === tagHighlightedIndex ? ' highlighted' : '');
    option.setAttribute('role', 'option');
    option.setAttribute('tabindex', '-1');
    option.setAttribute('aria-selected', String(i === tagHighlightedIndex));
    option.textContent = tag;
    option.addEventListener('mousedown', (e) => e.preventDefault());
    option.addEventListener('mouseenter', () => {
      tagHighlightedIndex = i;
      updateTagHighlight();
    });
    option.addEventListener('click', (e) => {
      e.stopPropagation();
      addTagSuggestion(tag);
    });
    list.appendChild(option);
  });
  list.classList.remove('hidden');
}

function updateTagHighlight() {
  const input = $('#tagsInput');
  const list = $('#tagSuggestions');
  if (!input || !list) return;
  const options = list.querySelectorAll('.tag-suggestion');
  options.forEach((option, i) => {
    const active = i === tagHighlightedIndex;
    option.classList.toggle('highlighted', active);
    option.setAttribute('aria-selected', String(active));
  });
  const activeOption = tagHighlightedIndex >= 0 ? list.querySelector(`#tag-option-${tagHighlightedIndex}`) : null;
  input.setAttribute('aria-activedescendant', activeOption ? `tag-option-${tagHighlightedIndex}` : '');
}

function addTagSuggestion(tag) {
  if (tags.length >= MAX_TAGS) return;
  if (tags.some((t) => t.toLowerCase() === tag.toLowerCase())) return;
  tags = [...tags, tag].slice(0, MAX_TAGS);
  const input = $('#tagsInput');
  input.value = '';
  renderTags();
  input.focus();
  tagOpen = true;
  tagHighlightedIndex = -1;
  renderTagSuggestions();
}

function handleTagKeyDown(e) {
  if (e.isComposing) return;

  const input = e.target;
  const matches = getTagMatches();

  if (e.key === 'ArrowDown') {
    if (matches.length === 0) return;
    e.preventDefault();
    tagOpen = true;
    tagHighlightedIndex = tagHighlightedIndex < matches.length - 1 ? tagHighlightedIndex + 1 : 0;
    renderTagSuggestions();
    return;
  }
  if (e.key === 'ArrowUp') {
    if (matches.length === 0) return;
    e.preventDefault();
    tagOpen = true;
    tagHighlightedIndex = tagHighlightedIndex <= 0 ? matches.length - 1 : tagHighlightedIndex - 1;
    renderTagSuggestions();
    return;
  }
  if (e.key === 'Escape') {
    if (tagOpen) {
      e.preventDefault();
      tagOpen = false;
      tagHighlightedIndex = -1;
      renderTagSuggestions();
    }
    return;
  }
  if (e.key === 'Tab') {
    if (tagOpen && tagHighlightedIndex >= 0 && matches[tagHighlightedIndex]) {
      e.preventDefault();
      addTagSuggestion(matches[tagHighlightedIndex]);
    }
    return;
  }
  if (e.key === 'Enter') {
    e.preventDefault();
    if (tagOpen && tagHighlightedIndex >= 0 && matches[tagHighlightedIndex]) {
      addTagSuggestion(matches[tagHighlightedIndex]);
    } else {
      addTags(input.value);
      input.value = '';
      tagHighlightedIndex = -1;
      renderTagSuggestions();
    }
    return;
  }
  if (e.key === ',' || e.key === '，') {
    e.preventDefault();
    addTags(input.value);
    input.value = '';
    tagHighlightedIndex = -1;
    renderTagSuggestions();
    return;
  }
  if (e.key === 'Backspace' && input.value === '' && tags.length > 0) {
    removeTag(tags.length - 1);
  }
}

function initTagInput() {
  const box = $('#tagInputBox');
  const input = $('#tagsInput');
  if (!box || !input) return;

  box.addEventListener('click', (e) => {
    if (e.target.closest('.tag-chip-remove')) return;
    input.focus();
  });
  input.addEventListener('focus', () => {
    tagOpen = true;
    renderTagSuggestions();
  });
  input.addEventListener('input', () => {
    tagOpen = true;
    tagHighlightedIndex = -1;
    renderTagSuggestions();
  });
  input.addEventListener('keydown', handleTagKeyDown);
  input.addEventListener('blur', () => {
    tagOpen = false;
    tagHighlightedIndex = -1;
    if (input.value.trim()) {
      addTags(input.value);
      input.value = '';
      renderTags();
    }
    renderTagSuggestions();
  });

  renderTags();
  loadPopularTags();
}

// --- Init ---
document.addEventListener('DOMContentLoaded', async () => {
  await checkAuth();

  // Tab switching. "My Pages" leaves the popup: the real dashboard (page list,
  // stats, per-page actions, API keys) is /links, and mirroring it in a 396px
  // popup only ever duplicated it badly.
  $$('.tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      if (tab.dataset.tab === 'pages') {
        openMyPages();
        return;
      }

      $$('.tab').forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      $$('.tab-content').forEach((tc) => tc.classList.remove('active'));
      const target = document.getElementById(`tab-${tab.dataset.tab}`);
      if (target) target.classList.add('active');
    });
  });

  // Mode switching
  $$('.mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('.mode-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const mode = btn.dataset.mode;
      $$('.upload-panel').forEach((p) => p.classList.remove('active'));
      $(`#upload-${mode}`).classList.add('active');
      fileReadSeq += 1;

      if (mode === 'file') {
        $('#htmlInput').value = '';
        updateSize();
      } else {
        file = null;
        fileBytes = null;
        $('#fileInfo').classList.add('hidden');
        $('#dropzone').classList.remove('hidden');
        updateSize();
      }
      updateUploadState();
    });
  });

  // Textarea
  $('#htmlInput').addEventListener('input', () => {
    if ($('#htmlInput').value.trim()) {
      file = null;
      fileBytes = null;
      $('#fileInfo').classList.add('hidden');
      $('#dropzone').classList.remove('hidden');
    }
    updateSize();
    updateUploadState();
  });

  // Dropzone - drag events only; click is handled by the visible file input
  const dz = $('#dropzone');
  dz.addEventListener('dragover', (e) => {
    e.preventDefault();
    dz.classList.add('dragover');
  });
  dz.addEventListener('dragleave', () => dz.classList.remove('dragover'));
  dz.addEventListener('drop', (e) => {
    e.preventDefault();
    dz.classList.remove('dragover');
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  });

  $('#fileInput').addEventListener('change', (e) => {
    const f = e.target.files[0];
    if (f) handleFile(f);
  });

  $('#removeFileBtn').addEventListener('click', () => {
    file = null;
    fileBytes = null;
    fileReadSeq += 1;
    $('#fileInput').value = '';
    $('#fileInfo').classList.add('hidden');
    $('#dropzone').classList.remove('hidden');
    updateSize();
    updateUploadState();
  });

  // Login button
  $('#loginBtn').addEventListener('click', openLoginPage);

  // Upload button
  $('#uploadBtn').addEventListener('click', handleUpload);

  // Result actions
  $('#copyUrlBtn').addEventListener('click', copyUrl);
  $('#openUrlBtn').addEventListener('click', openUrl);
  $('#resetBtn').addEventListener('click', resetUpload);

  // Title & custom link inputs
  $('#titleInput').addEventListener('input', updateUploadState);
  $('#slugInput').addEventListener('input', handleSlugInput);

  // Tags
  initTagInput();

  // Expiry & burn options
  $$('#expirySeg .seg-btn').forEach((b) => {
    b.addEventListener('click', () => {
      expiryPreset = b.dataset.expiry;
      renderExpiryState();
    });
  });
  $$('#viewsSeg .seg-btn').forEach((b) => {
    b.addEventListener('click', () => {
      const v = b.dataset.views;
      maxViews = v === 'inf' ? null : Number(v);
      renderExpiryState();
    });
  });
  $('#oneTimeCheck').addEventListener('change', (e) => {
    maxViews = e.target.checked ? 1 : null;
    renderExpiryState();
  });
  $('#expiryAmount').addEventListener('input', renderExpiryState);
  $('#expiryUnit').addEventListener('change', renderExpiryState);

  // Points confirmation dialog
  $('#pointsCancelBtn').addEventListener('click', () => {
    $('#pointsDialog').classList.add('hidden');
  });
  $('#pointsConfirmBtn').addEventListener('click', () => {
    $('#pointsDialog').classList.add('hidden');
    doUpload();
  });

  renderExpiryState();
  updateSize();
});

function applyMe(data) {
  if (data && data.user) {
    loggedIn = true;
    currentUser = data.user;
    me = {
      pageCount: Number(data.pageCount) || 0,
      isMember: !!data.isMember,
      membershipExpiresAt: data.membershipExpiresAt || null,
      limit: typeof data.limit === 'number' ? data.limit : 0,
      points: Number(data.points) || 0,
      extraUploads: Number(data.extraUploads) || 0,
    };
  } else {
    loggedIn = false;
    currentUser = null;
    me = {
      pageCount: 0,
      isMember: false,
      membershipExpiresAt: null,
      limit: 0,
      points: 0,
      extraUploads: 0,
    };
  }
}

async function loadMe({ resetOnFailure = true } = {}) {
  const apiBase = await getApiBase();
  try {
    const res = await fetch(`${apiBase}/api/me`, {
      credentials: 'include',
    });
    if (res.ok) {
      const data = await res.json();
      applyMe(data);
      return true;
    }
    if (resetOnFailure) applyMe(null);
    return false;
  } catch {
    if (resetOnFailure) applyMe(null);
    return false;
  }
}

async function checkAuth() {
  await loadMe();
  renderAuthState();
}

function renderAuthState() {
  if (loggedIn && currentUser) {
    $('#authOptions').classList.remove('hidden');
    $('#anonymousInfo').classList.add('hidden');
    // Show user name, points and permanent page quota
    const nameEl = document.createElement('div');
    nameEl.className = 'user-badge';
    const nameLine = document.createElement('span');
    nameLine.className = 'user-badge-name';
    nameLine.textContent = currentUser.name || currentUser.email || '';
    const metaLine = document.createElement('span');
    metaLine.className = 'user-badge-meta';
    const quota = me.limit === -1 ? '∞' : String(me.limit);
    metaLine.textContent =
      `Points: ${me.points} · Pages: ${me.pageCount}/${quota}` +
      (me.isMember ? ' · Member' : '');
    nameEl.appendChild(nameLine);
    nameEl.appendChild(metaLine);
    const authSection = $('#authOptions');
    const existing = authSection.querySelector('.user-badge');
    if (existing) existing.remove();
    authSection.insertBefore(nameEl, authSection.firstChild);
  } else {
    $('#authOptions').classList.add('hidden');
    $('#anonymousInfo').classList.remove('hidden');
  }
  // "My Pages" only exists for signed-in users: anonymous uploads disappear
  // after 7 days and are not listed anywhere.
  const myPagesTab = $('.tab[data-tab="pages"]');
  if (myPagesTab) myPagesTab.classList.toggle('hidden', !(loggedIn && currentUser));
  updateSize();
  updateUploadState();
}

function updateSize() {
  const display = getActiveSize();
  const maxBytes = getMaxBytes();
  const el = $('#sizeDisplay');
  el.textContent = formatSize(display);
  el.style.color = display > maxBytes ? 'var(--danger)' : '';
  const maxEl = $('#sizeMax');
  if (maxEl) maxEl.textContent = ` / ${Math.round(maxBytes / (1024 * 1024))} MB`;

  const feeEl = $('#sizeFeeHint');
  if (feeEl) {
    const sizeFee = loggedIn ? computeSizeFeePoints(display) : 0;
    if (sizeFee > 0 && display <= maxBytes) {
      feeEl.textContent = `Oversize fee: ${sizeFee} points`;
      feeEl.classList.remove('hidden');
    } else {
      feeEl.classList.add('hidden');
      feeEl.textContent = '';
    }
  }
}

function updateUploadState() {
  const hasContent = $('#htmlInput').value.trim().length > 0;
  const hasFile = file !== null;
  const size = getActiveSize();
  const maxBytes = getMaxBytes();
  const titleOk = !loggedIn || $('#titleInput').value.trim().length > 0;
  const slug = getSlugValue();
  const slugOk = !slug || slugStatus === 'ok';
  const expiryOk = !loggedIn || expiryPreset !== 'custom' || isCustomExpiryValid();
  const canSubmit =
    (hasContent || hasFile) &&
    size <= maxBytes &&
    titleOk &&
    slugOk &&
    expiryOk &&
    !uploading;
  const btn = $('#uploadBtn');
  if (btn) btn.disabled = !canSubmit;
}

async function handleFile(f) {
  const seq = ++fileReadSeq;
  const name = f.name.toLowerCase();
  const valid = name.endsWith('.html') || name.endsWith('.htm') || name.endsWith('.zip');
  if (!valid) {
    showError('Only .html, .htm, or .zip files are supported');
    return;
  }
  const maxBytes = getMaxBytes();
  const maxMB = Math.round(maxBytes / (1024 * 1024));
  if (f.size > maxBytes) {
    showError(`File size must not exceed ${maxMB}MB`);
    return;
  }

  let bytes;
  try {
    bytes = await measureFileContentBytes(f);
  } catch {
    if (seq === fileReadSeq) showError('Invalid or unsupported ZIP file');
    return;
  }
  if (seq !== fileReadSeq) return;
  if (bytes > maxBytes) {
    showError(`File size must not exceed ${maxMB}MB`);
    return;
  }

  file = f;
  fileBytes = bytes;
  $('#fileName').textContent = f.name;
  $('#fileSize').textContent = formatSize(bytes);
  $('#dropzone').classList.add('hidden');
  $('#fileInfo').classList.remove('hidden');
  updateSize();
  updateUploadState();
}

function showError(msg) {
  const el = $('#errorMsg');
  el.textContent = msg;
  el.classList.remove('hidden');
  setTimeout(() => el.classList.add('hidden'), 5000);
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

async function handleUpload() {
  if (uploading) return;
  const isPaste = document.querySelector('[data-mode="paste"]').classList.contains('active');
  const content = $('#htmlInput').value.trim();
  const title = $('#titleInput').value.trim();
  // Commit any tag still typed in the input box (matches website TagInput blur behavior)
  const pendingTagInput = $('#tagsInput').value;
  if (pendingTagInput.trim()) {
    addTags(pendingTagInput);
    $('#tagsInput').value = '';
    renderTags();
  }

  if (isPaste && !content) { showError('Please paste HTML code'); return; }
  if (!isPaste && !file) { showError('Please select a file'); return; }
  if (loggedIn && !title) { showError('Title is required for logged-in users'); return; }

  // Check size (5MB anonymous, 50MB signed in; ZIP uses uncompressed total)
  const size = getActiveSize();
  const maxMB = Math.round(getMaxBytes() / (1024 * 1024));
  if (size > getMaxBytes()) { showError(`Content size must not exceed ${maxMB}MB`); return; }

  if (loggedIn) {
    if (expiryPreset === 'custom' && !isCustomExpiryValid()) {
      showError('Expiry must be between 1 minute and 30 days');
      return;
    }
    const slug = getSlugValue();
    if (slug && slugStatus !== 'ok') {
      showError(slugStatus === 'checking' ? 'Checking custom link availability...' : 'Custom link is not available');
      return;
    }
  }

  const fees = computeUploadFees(size);
  if (loggedIn && fees.totalFee > 0) {
    if (!fees.affordable) {
      showError('Insufficient points to publish');
      return;
    }
    const remain = Math.max(0, (Number(me.points) || 0) - fees.totalFee);
    $('#pointsDialogDesc').textContent =
      `This publish will deduct ${fees.totalFee} points (${remain} points remaining)`;
    $('#pointsDialog').classList.remove('hidden');
    return;
  }

  await doUpload();
}

async function doUpload() {
  if (uploading) return;
  const apiBase = await getApiBase();
  const isPaste = document.querySelector('[data-mode="paste"]').classList.contains('active');
  const content = $('#htmlInput').value.trim();
  const title = $('#titleInput').value.trim();
  const category = $('#categorySelect').value;
  const tagsValue = tags.join(',');
  const shareToSquare = $('#shareCheck').checked;
  const slug = getSlugValue();

  if (isPaste && !content) { showError('Please paste HTML code'); return; }
  if (!isPaste && !file) { showError('Please select a file'); return; }
  if (loggedIn && !title) { showError('Title is required for logged-in users'); return; }

  const size = getActiveSize();
  const maxMB = Math.round(getMaxBytes() / (1024 * 1024));
  if (size > getMaxBytes()) { showError(`Content size must not exceed ${maxMB}MB`); return; }
  if (loggedIn && expiryPreset === 'custom' && !isCustomExpiryValid()) {
    showError('Expiry must be between 1 minute and 30 days');
    return;
  }
  if (loggedIn && slug && slugStatus !== 'ok') {
    showError('Custom link is not available');
    return;
  }

  const fees = computeUploadFees(size);
  const permanentUpload = isTrulyPermanent();
  uploading = true;
  updateUploadState();

  // Show uploading state
  $('#uploadBtn').classList.add('hidden');
  $('#uploadingOverlay').classList.remove('hidden');
  $('#errorMsg').classList.add('hidden');

  try {
    const formData = new FormData();
    if (isPaste) {
      formData.append('content', content);
    } else {
      formData.append('file', file);
    }
    formData.append('title', title);
    formData.append('category', category);
    formData.append('tags', tagsValue);
    // Limited (expiring / view-capped / one-time) links cannot be shared
    formData.append('shareToSquare', String(shareToSquare && permanentUpload));
    if (loggedIn) {
      formData.append('expiryPreset', expiryPreset);
      if (expiryPreset === 'custom') {
        formData.append('expiryCustomMs', String(computeCustomMs()));
      }
      formData.append('maxViews', maxViews == null ? 'inf' : String(maxViews));
      if (slug) formData.append('customSlug', slug);
    }

    const res = await fetch(`${apiBase}/api/upload`, {
      method: 'POST',
      body: formData,
      credentials: 'include',
    });

    const json = await res.json();
    if (!res.ok) {
      throw new Error(json.error || 'Upload failed');
    }

    showResult(json, apiBase);

    const applyLocalDeduction = (refreshed) => {
      if (refreshed || !loggedIn) return;
      me.points = Math.max(0, (Number(me.points) || 0) - fees.totalFee);
      if (permanentUpload) me.pageCount = (Number(me.pageCount) || 0) + 1;
    };
    loadMe({ resetOnFailure: false })
      .then(applyLocalDeduction)
      .catch(() => applyLocalDeduction(false));
  } catch (err) {
    $('#uploadingOverlay').classList.add('hidden');
    $('#uploadBtn').classList.remove('hidden');
    showError(err.message);
  } finally {
    uploading = false;
    updateUploadState();
    updateSize();
  }
}

function showResult(data, apiBase) {
  $('#uploadBtn').classList.add('hidden');
  $('#uploadingOverlay').classList.add('hidden');
  $('#tab-upload').querySelector('.upload-modes').classList.add('hidden');
  $('#upload-paste').classList.add('hidden');
  $('#upload-file').classList.add('hidden');
  $('#authOptions').classList.add('hidden');
  $('#anonymousInfo').classList.add('hidden');
  $('#errorMsg').classList.add('hidden');

  const fullUrl = `${apiBase}${data.url}`;
  $('#resultUrl').value = fullUrl;
  currentResultUrl = fullUrl;

  const metaLines = [];
  if (data.isPermanent) {
    metaLines.push('Permanent link');
  } else if (data.expiresAt) {
    metaLines.push(`Auto-destroy: ${new Date(data.expiresAt).toLocaleString()}`);
  }
  if (data.isOneTime) {
    metaLines.push('One-time link · burns after opening');
  } else if (data.maxViews != null && data.maxViews > 1) {
    metaLines.push(`Max views: ${data.maxViews}`);
  }
  const metaEl = $('#resultMeta');
  metaEl.textContent = metaLines.join(' · ');
  metaEl.classList.toggle('hidden', metaLines.length === 0);

  $('#resultCard').classList.remove('hidden');
}

let currentResultUrl = '';

async function copyUrl() {
  try {
    await navigator.clipboard.writeText(currentResultUrl);
    const btn = $('#copyUrlBtn');
    const orig = btn.textContent;
    btn.textContent = 'Copied';
    setTimeout(() => { btn.textContent = orig; }, 2000);
  } catch {
    // fallback
    const input = $('#resultUrl');
    input.select();
    document.execCommand('copy');
  }
}

function openUrl() {
  if (currentResultUrl) {
    chrome.tabs.create({ url: currentResultUrl });
  }
}

function resetUpload() {
  $('#resultCard').classList.add('hidden');
  $('#uploadBtn').classList.remove('hidden');
  $('#tab-upload').querySelector('.upload-modes').classList.remove('hidden');
  $('#upload-paste').classList.add('active');
  $('#upload-file').classList.remove('active');
  document.querySelector('[data-mode="paste"]').classList.add('active');
  document.querySelector('[data-mode="file"]').classList.remove('active');
  $('#htmlInput').value = '';
  file = null;
  fileBytes = null;
  fileReadSeq += 1;
  $('#fileInput').value = '';
  $('#fileInfo').classList.add('hidden');
  $('#dropzone').classList.remove('hidden');
  $('#titleInput').value = '';
  $('#slugInput').value = '';
  clearTimeout(slugCheckTimer);
  slugCheckSeq += 1;
  slugStatus = 'idle';
  renderSlugStatus();
  $('#tagsInput').value = '';
  tags = [];
  tagOpen = false;
  tagHighlightedIndex = -1;
  renderTags();
  renderTagSuggestions();
  $('#shareCheck').checked = false;
  $('#pointsDialog').classList.add('hidden');
  expiryPreset = 'permanent';
  maxViews = null;
  renderExpiryState();
  renderAuthState();
  updateSize();
}

function openLoginPage() {
  getApiBase().then((base) => {
    chrome.tabs.create({ url: base });
  });
}

// --- My Pages ---
// The popup used to render the page list itself but never un-hid the list
// container, so a signed-in user only ever saw the "log in" prompt. /links is
// the real dashboard (list, stats, per-page actions, API keys), so hand off.
const MY_PAGES_PATH = '/links';

function openMyPages() {
  chrome.tabs.create({ url: `${API_BASE}${MY_PAGES_PATH}` }, () => {
    // Close the popup so the new tab is not left behind it.
    window.close();
  });
}
