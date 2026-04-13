/* ═══════════════════════════════════════════
   LexAI — App Logic
═══════════════════════════════════════════ */

// ─── Navigation ───────────────────────────
const PAGES = {
  dashboard: 'Dashboard',
  matters:   'Matters',
  analyze:   'Analyze Intelligence',
  drafting:  'AI Drafting',
  research:  'Legal Research',
  intake:    'Client Intake',
  contacts:  'Contacts',
  billing:   'Billing & Time',
  calendar:  'Calendar',
  plans:     'Plans',
  settings:  'Settings',
};

function navigate(page) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.style.display = 'none');
  // Show target
  const el = document.getElementById('page-' + page);
  if (el) el.style.display = 'block';

  // Update nav
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.toggle('active', item.dataset.page === page);
  });

  // Breadcrumb
  document.getElementById('breadcrumb').textContent = PAGES[page] || page;

  // Close mobile sidebar
  document.getElementById('sidebar').classList.remove('open');

  // Close notification panel
  document.getElementById('notifPanel').classList.remove('open');

  // Page-specific init
  if (page === 'calendar') renderCalendar();
}

// ─── Sidebar ──────────────────────────────
function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}
function toggleMobileSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}

// Close sidebar when clicking outside on mobile
document.addEventListener('click', function(e) {
  const sidebar = document.getElementById('sidebar');
  if (sidebar.classList.contains('open') &&
      !sidebar.contains(e.target) &&
      !e.target.classList.contains('mobile-menu-btn')) {
    sidebar.classList.remove('open');
  }
});

// ─── Notifications ────────────────────────
function toggleNotifications() {
  document.getElementById('notifPanel').classList.toggle('open');
}
function markAllRead() {
  document.querySelectorAll('.notif-item.unread').forEach(item => {
    item.classList.remove('unread');
  });
  document.querySelector('.notif-dot').style.display = 'none';
  showToast('All notifications marked as read');
}

// Close panel when clicking outside
document.addEventListener('click', function(e) {
  const panel = document.getElementById('notifPanel');
  const btn = document.getElementById('notifBtn');
  if (!panel.contains(e.target) && !btn.contains(e.target)) {
    panel.classList.remove('open');
  }
});

// ─── Toast ────────────────────────────────
let toastTimer = null;
function showToast(msg, duration = 3000) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), duration);
}

// ─── Matter Modal ─────────────────────────
function showMatterDetail(name) {
  document.getElementById('modalTitle').textContent = name;
  document.getElementById('matterModal').classList.add('open');
  document.getElementById('matterModal').style.display = 'flex';
}
function closeMatterModal(e) {
  if (!e || e.target === document.getElementById('matterModal')) {
    document.getElementById('matterModal').style.display = 'none';
    document.getElementById('matterModal').classList.remove('open');
  }
}

// ─── Filter Tabs ──────────────────────────
function setFilterTab(el) {
  el.closest('.filter-tabs').querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
}

// ─── Analyze: File Upload ─────────────────
function triggerUpload() {
  document.getElementById('fileInput').click();
}

function handleFile(e) {
  const file = e.target.files[0];
  if (file) startAnalysis(file.name);
}

function handleDragOver(e) {
  e.preventDefault();
  document.getElementById('uploadZone').classList.add('drag-over');
}
function handleDragLeave(e) {
  document.getElementById('uploadZone').classList.remove('drag-over');
}
function handleDrop(e) {
  e.preventDefault();
  document.getElementById('uploadZone').classList.remove('drag-over');
  const file = e.dataTransfer.files[0];
  if (file) startAnalysis(file.name);
}

function startAnalysis(filename) {
  showToast(`Analyzing ${filename}...`);
  // Simulate loading
  document.getElementById('statCritical').textContent = '—';
  document.getElementById('statClauses').textContent = '—';
  document.getElementById('statPages').textContent = '—';
  document.getElementById('scoreNumber').textContent = '…';
  document.getElementById('scoreArc').style.strokeDashoffset = '314';

  setTimeout(() => {
    loadDemo();
    showToast('Analysis complete — 3 flags found');
  }, 1800);
}

function loadDemo() {
  document.getElementById('analysisResults').style.display = 'block';
  // Animate score ring (72/100 risk = medium-high)
  const score = 72;
  const circ = 314;
  const offset = circ - (circ * score / 100);
  document.getElementById('scoreArc').style.strokeDashoffset = offset;
  document.getElementById('scoreNumber').textContent = score;
  document.getElementById('statCritical').textContent = '3';
  document.getElementById('statClauses').textContent = '47';
  document.getElementById('statPages').textContent = '28';
  document.getElementById('uploadZone').style.display = 'none';
}

// ─── Drafting ─────────────────────────────
function selectTemplate(el, type) {
  el.closest('.template-grid').querySelectorAll('.template-btn').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
}

function selectTone(el) {
  el.closest('.tone-buttons').querySelectorAll('.tone-btn').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
}

function generateDraft() {
  const templates = {
    'NDA': generateNDA,
    'MSA': generateMSA,
    'Employment': generateEmployment,
  };
  const activeBtn = document.querySelector('.template-btn.active');
  const type = activeBtn ? activeBtn.textContent.trim() : 'NDA';
  const fn = templates[type] || generateNDA;

  document.getElementById('docPreview').innerHTML = '<div style="color:var(--text-muted);font-style:italic">Generating document…</div>';

  setTimeout(() => {
    document.getElementById('docPreview').innerHTML = fn();
    showToast('Document generated successfully!');
  }, 1200);
}

function generateNDA() {
  return `<div style="font-family:'Times New Roman',serif;line-height:1.8;color:#1a1a1a">
<div style="text-align:center;margin-bottom:24px">
  <div style="font-size:18px;font-weight:700;text-transform:uppercase;letter-spacing:2px">NON-DISCLOSURE AGREEMENT</div>
  <div style="color:#666;margin-top:6px">Mutual · Confidential</div>
</div>

<p>This Non-Disclosure Agreement ("<strong>Agreement</strong>") is entered into as of <strong>April 13, 2026</strong>, by and between:</p>

<p style="margin:16px 0;padding:12px;background:#f8f9fa;border-left:3px solid #C41E3A">
  <strong>Disclosing Party:</strong> [Party Name], a corporation duly organized and existing under the laws of the State of New York.<br/>
  <strong>Receiving Party:</strong> [Counterparty Name], a corporation duly organized and existing under the laws of [State].
</p>

<p><strong>WHEREAS</strong>, the parties desire to explore a potential business relationship and, in connection therewith, may disclose certain confidential and proprietary information to each other;</p>

<p><strong>NOW, THEREFORE</strong>, in consideration of the mutual covenants and agreements contained herein, and for other good and valuable consideration, the receipt and sufficiency of which are hereby acknowledged, the parties agree as follows:</p>

<p><strong>1. DEFINITION OF CONFIDENTIAL INFORMATION.</strong> "Confidential Information" means any non-public information disclosed by either party to the other, either directly or indirectly, in writing, orally, or by inspection of tangible objects...</p>

<p><strong>2. OBLIGATIONS OF RECEIVING PARTY.</strong> Each party agrees to: (a) hold the other's Confidential Information in strict confidence; (b) not disclose such information to third parties without prior written consent; (c) use the Confidential Information solely for evaluating the potential business relationship...</p>

<p><strong>3. TERM.</strong> This Agreement shall remain in effect for a period of three (3) years from the date first written above...</p>

<p><strong>4. GOVERNING LAW.</strong> This Agreement shall be governed by the laws of the State of New York...</p>

<div style="margin-top:40px;display:grid;grid-template-columns:1fr 1fr;gap:40px">
  <div>
    <div style="border-top:1px solid #333;padding-top:8px">
      <div>[Disclosing Party Signature]</div>
      <div style="color:#666;font-size:12px">Date: _______________</div>
    </div>
  </div>
  <div>
    <div style="border-top:1px solid #333;padding-top:8px">
      <div>[Receiving Party Signature]</div>
      <div style="color:#666;font-size:12px">Date: _______________</div>
    </div>
  </div>
</div>
</div>`;
}

function generateMSA() {
  return `<div style="font-family:'Times New Roman',serif;line-height:1.8">
<div style="text-align:center;margin-bottom:24px">
  <div style="font-size:18px;font-weight:700;text-transform:uppercase;letter-spacing:2px">MASTER SERVICES AGREEMENT</div>
</div>
<p>This Master Services Agreement ("<strong>Agreement</strong>") is entered into as of <strong>April 13, 2026</strong>...</p>
<p><strong>1. SERVICES.</strong> Provider agrees to perform the services described in each Statement of Work executed under this Agreement...</p>
<p><strong>2. PAYMENT TERMS.</strong> Client shall pay invoices within thirty (30) days of receipt. Late payments accrue interest at 1.5% per month...</p>
<p><strong>3. LIMITATION OF LIABILITY.</strong> IN NO EVENT SHALL EITHER PARTY BE LIABLE FOR INDIRECT, INCIDENTAL, OR CONSEQUENTIAL DAMAGES...</p>
</div>`;
}

function generateEmployment() {
  return `<div style="font-family:'Times New Roman',serif;line-height:1.8">
<div style="text-align:center;margin-bottom:24px">
  <div style="font-size:18px;font-weight:700;text-transform:uppercase;letter-spacing:2px">EMPLOYMENT AGREEMENT</div>
</div>
<p>This Employment Agreement is entered into as of <strong>April 13, 2026</strong>...</p>
<p><strong>1. POSITION.</strong> Employee shall serve in the position of [Title], reporting to [Supervisor]...</p>
<p><strong>2. COMPENSATION.</strong> Employee shall receive an annual base salary of $[Amount], paid bi-weekly...</p>
<p><strong>3. AT-WILL EMPLOYMENT.</strong> Employment is at-will and may be terminated by either party at any time...</p>
</div>`;
}

// ─── Research Chat ────────────────────────
const RESEARCH_RESPONSES = {
  default: `Based on my analysis of relevant case law and statutes, here is what I found:

**Key Precedents:**
• *Conley v. Gibson*, 355 U.S. 41 (1957) — established the pleading standard
• *Twombly v. Bell Atlantic*, 550 U.S. 544 (2007) — refined plausibility standard

**Relevant Statutes:**
The applicable law in this jurisdiction provides specific protections under §§ 12(a)(1) and 15 of the Securities Exchange Act.

**Summary:**
Courts have consistently held that the burden of proof rests with the plaintiff to establish a prima facie case. I recommend reviewing the attached precedents and consulting the relevant statutory framework before proceeding.

*Confidence: 94.2% · Sources: 12 cases, 3 statutes*`,

  nda: `**NDA Breach — Key Precedents Found:**

**Leading Cases:**
• *Earthbound Corp v. MiLAN Group, Inc.* (S.D.N.Y. 2016) — awarded $4.2M in damages for IP disclosure
• *Tewari De-Ox Systems v. Mountain States* (5th Cir. 2009) — enforced NDA against former employee
• *Convolve Inc. v. Compaq Computer Corp.* (Fed. Cir. 2006) — trade secret vs. NDA distinction

**Key Elements Courts Look For:**
1. Existence of a valid confidentiality obligation
2. Disclosure of protected information to unauthorized parties
3. Causation and damages (often difficult to quantify)

**Damages Available:** Injunctive relief, actual damages, unjust enrichment, and in some cases attorney's fees.

*Confidence: 97.1% · 15 cases analyzed*`,

  noncompete: `**California Non-Compete Enforceability:**

**Governing Law:** Cal. Bus. & Prof. Code § 16600 (as amended 2024)

**2024 Update — Critical Change:**
SB 699 and AB 1076 (effective Jan 1, 2024) significantly strengthened restrictions:
• Non-competes are **void and unenforceable** in virtually ALL circumstances
• Employers must notify employees of void agreements
• Courts can award attorney's fees to prevailing employees

**Very Limited Exceptions:**
1. Sale of a business (all ownership interest)
2. Dissolution of a partnership
3. Dissolution of a limited liability company

**Practical Advice:** Remove all non-compete language from California employment agreements immediately. Courts will not blue-pencil or modify — the clause is simply void.

*Confidence: 99.1% · Sources: Cal. BPC §16600, AB 1076, 8 recent cases*`,
};

function fillResearch(el) {
  const title = el.querySelector('.suggestion-title').textContent;
  document.getElementById('researchInput').value = title;
  document.getElementById('researchInput').focus();
}

function handleResearchKey(e) {
  if (e.key === 'Enter') sendResearch();
}

function sendResearch() {
  const input = document.getElementById('researchInput');
  const query = input.value.trim();
  if (!query) return;

  const msgs = document.getElementById('researchMessages');

  // User message
  const userMsg = document.createElement('div');
  userMsg.className = 'res-message';
  userMsg.innerHTML = `<div class="res-user-bubble">${escapeHtml(query)}</div>`;
  userMsg.style.flexDirection = 'row-reverse';
  msgs.appendChild(userMsg);
  input.value = '';
  msgs.scrollTop = msgs.scrollHeight;

  // Typing indicator
  const typing = document.createElement('div');
  typing.className = 'res-message ai-message';
  typing.innerHTML = `<div class="res-avatar">&#129504;</div><div class="res-bubble" style="color:var(--text-muted);font-style:italic">Researching... &#128269;</div>`;
  msgs.appendChild(typing);
  msgs.scrollTop = msgs.scrollHeight;

  // Determine response
  let response = RESEARCH_RESPONSES.default;
  const ql = query.toLowerCase();
  if (ql.includes('nda') || ql.includes('breach') || ql.includes('disclosure')) response = RESEARCH_RESPONSES.nda;
  if (ql.includes('non-compete') || ql.includes('california') || ql.includes('16600')) response = RESEARCH_RESPONSES.noncompete;

  setTimeout(() => {
    msgs.removeChild(typing);
    const aiMsg = document.createElement('div');
    aiMsg.className = 'res-message ai-message';
    const formatted = response.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
                              .replace(/\*(.+?)\*/g, '<em>$1</em>')
                              .replace(/^•/gm, '&bull;')
                              .replace(/\n/g, '<br>');
    aiMsg.innerHTML = `<div class="res-avatar">&#129504;</div><div class="res-bubble">${formatted}</div>`;
    msgs.appendChild(aiMsg);
    msgs.scrollTop = msgs.scrollHeight;
  }, 1500);
}

function escapeHtml(s) {
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

// ─── Intake ───────────────────────────────
function selectMatterType(el, type) {
  el.closest('.matter-type-grid').querySelectorAll('.matter-type-btn').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
}

function generateIntakeLink() {
  const base = 'https://intake.lexai.com/';
  const id = Math.random().toString(36).substr(2, 8).toUpperCase();
  const link = `${base}${id}`;
  document.getElementById('linkText').textContent = link;
  document.getElementById('generatedLink').style.display = 'block';

  const newLink = document.createElement('div');
  newLink.className = 'active-link-item';
  newLink.innerHTML = `
    <div class="al-dot"></div>
    <div class="al-body">
      <div class="al-name">New Intake Link</div>
      <div class="al-expires">Expires in 48h</div>
    </div>
    <button class="icon-btn-sm">&#8942;</button>`;
  document.getElementById('activeLinks').insertBefore(newLink, document.getElementById('activeLinks').firstChild);

  showToast('Intake link generated!');
}

function copyLink() {
  const text = document.getElementById('linkText').textContent;
  navigator.clipboard.writeText(text).then(() => showToast('Link copied to clipboard!')).catch(() => showToast('Link: ' + text));
}

function processIntake() {
  const status = document.getElementById('conflictStatus');
  status.textContent = 'Checking…';
  status.style.color = 'var(--text-muted)';

  setTimeout(() => {
    // Randomly pass or flag for demo
    const passed = Math.random() > 0.3;
    if (passed) {
      status.textContent = '✓ Cleared';
      status.style.color = '#065F46';
      showToast('Intake processed — No conflicts detected!');
    } else {
      status.textContent = '⚠ Conflict!';
      status.style.color = 'var(--red)';
      showToast('⚠ Potential conflict detected — Review required', 5000);
    }
  }, 2000);
}

// ─── Billing ──────────────────────────────
let timerRunning = false;
let timerSeconds = 0;
let timerInterval = null;

function startTimer() {
  document.getElementById('timerModal').style.display = 'flex';
}
function closeTimer(e) {
  if (!e || e.target === document.getElementById('timerModal')) {
    document.getElementById('timerModal').style.display = 'none';
    if (timerRunning) { clearInterval(timerInterval); timerRunning = false; }
    timerSeconds = 0;
    updateTimerDisplay();
    document.getElementById('timerStartBtn').textContent = '▶ Start';
  }
}

function toggleTimer() {
  if (timerRunning) {
    clearInterval(timerInterval);
    timerRunning = false;
    document.getElementById('timerStartBtn').textContent = '▶ Resume';
  } else {
    timerInterval = setInterval(() => {
      timerSeconds++;
      updateTimerDisplay();
    }, 1000);
    timerRunning = true;
    document.getElementById('timerStartBtn').textContent = '⏸ Pause';
  }
}

function resetTimer() {
  clearInterval(timerInterval);
  timerRunning = false;
  timerSeconds = 0;
  updateTimerDisplay();
  document.getElementById('timerStartBtn').textContent = '▶ Start';
}

function updateTimerDisplay() {
  const h = Math.floor(timerSeconds / 3600).toString().padStart(2,'0');
  const m = Math.floor((timerSeconds % 3600) / 60).toString().padStart(2,'0');
  const s = (timerSeconds % 60).toString().padStart(2,'0');
  document.getElementById('timerDisplay').textContent = `${h}:${m}:${s}`;
}

function saveTimer() {
  clearInterval(timerInterval);
  const hours = (timerSeconds / 3600).toFixed(1);
  showToast(`Time entry saved: ${hours}h`);
  document.getElementById('timerModal').style.display = 'none';
  timerRunning = false; timerSeconds = 0; updateTimerDisplay();

  // Add to time entries list
  const list = document.getElementById('timeEntries');
  const entry = document.createElement('div');
  entry.className = 'time-entry';
  const amount = Math.round(parseFloat(hours) * 250);
  entry.innerHTML = `
    <div class="te-matter">New Entry</div>
    <div class="te-desc">Timed entry</div>
    <div class="te-time">${hours}h</div>
    <div class="te-amount">$${amount}</div>
    <button class="icon-btn-sm">&#8942;</button>`;
  list.insertBefore(entry, list.firstChild);
}

function addTimeEntry() {
  showToast('Manual time entry added');
}

// ─── Calendar ────────────────────────────
let calYear = 2026, calMonth = 3; // April = 3 (0-indexed)

const EVENTS = {
  '2026-4-15': { label: 'Motion Deadline', type: 'urgent' },
  '2026-4-18': { label: 'NDA Renewal', type: 'warn' },
  '2026-4-22': { label: 'Court Hearing', type: 'normal' },
  '2026-4-27': { label: 'Trust Filing', type: 'normal' },
  '2026-5-4':  { label: 'SEC Deadline', type: 'normal' },
};

const MONTH_NAMES = ['January','February','March','April','May','June',
  'July','August','September','October','November','December'];

function renderCalendar() {
  document.getElementById('calMonth').textContent = `${MONTH_NAMES[calMonth]} ${calYear}`;
  const days = document.getElementById('calDays');
  days.innerHTML = '';

  const firstDay = new Date(calYear, calMonth, 1).getDay();
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
  const daysInPrev = new Date(calYear, calMonth, 0).getDate();
  const today = new Date();

  // Previous month days
  for (let i = firstDay - 1; i >= 0; i--) {
    const d = document.createElement('div');
    d.className = 'cal-day other-month';
    d.textContent = daysInPrev - i;
    days.appendChild(d);
  }

  // Current month
  for (let d = 1; d <= daysInMonth; d++) {
    const div = document.createElement('div');
    div.className = 'cal-day';
    if (d === today.getDate() && calMonth === today.getMonth() && calYear === today.getFullYear()) {
      div.classList.add('today');
    }
    const key = `${calYear}-${calMonth+1}-${d}`;
    if (EVENTS[key]) div.classList.add('has-event');
    div.textContent = d;
    div.addEventListener('click', () => showCalendarEvent(calYear, calMonth+1, d));
    days.appendChild(div);
  }

  // Next month filler
  const total = firstDay + daysInMonth;
  const remaining = total % 7 === 0 ? 0 : 7 - (total % 7);
  for (let d = 1; d <= remaining; d++) {
    const div = document.createElement('div');
    div.className = 'cal-day other-month';
    div.textContent = d;
    days.appendChild(div);
  }
}

function changeMonth(dir) {
  calMonth += dir;
  if (calMonth > 11) { calMonth = 0; calYear++; }
  if (calMonth < 0)  { calMonth = 11; calYear--; }
  renderCalendar();
}

function showCalendarEvent(y, m, d) {
  const key = `${y}-${m}-${d}`;
  const ev = EVENTS[key];
  if (ev) showToast(`📅 ${ev.label} — ${MONTH_NAMES[m-1]} ${d}, ${y}`);
}

// ─── Settings ────────────────────────────
function showSettingsSection(el, section) {
  document.querySelectorAll('.settings-nav-item').forEach(i => i.classList.remove('active'));
  el.classList.add('active');
  document.querySelectorAll('.settings-section').forEach(s => s.style.display = 'none');
  document.getElementById('settings-' + section).style.display = 'block';
}

// ─── Plans ───────────────────────────────
function scrollToPlans() {
  document.querySelector('.plans-grid').scrollIntoView({ behavior: 'smooth' });
}

// ─── Init ────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Keyboard shortcut Ctrl+K
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      document.querySelector('.search-bar input').focus();
    }
    if (e.key === 'Escape') {
      document.getElementById('matterModal').style.display = 'none';
      document.getElementById('timerModal').style.display = 'none';
      document.getElementById('notifPanel').classList.remove('open');
    }
  });

  // Animate dashboard score ring on load
  setTimeout(() => {
    const arc = document.querySelector('#scoreArc');
    // Don't animate until analyze page is visited
  }, 500);
});
