
// PromptBlud Main JS

function copyPrompt(btn, text) {
  navigator.clipboard.writeText(text).then(() => {
    const orig = btn.innerHTML;
    btn.innerHTML = '✓ Copied!';
    btn.classList.add('copied');
    setTimeout(() => { btn.innerHTML = orig; btn.classList.remove('copied'); }, 2000);
  }).catch(() => {
    // fallback
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    const orig = btn.innerHTML;
    btn.innerHTML = '✓ Copied!';
    btn.classList.add('copied');
    setTimeout(() => { btn.innerHTML = orig; btn.classList.remove('copied'); }, 2000);
  });
}

function buildCard(p, delay) {
  return `<div class="prompt-card" style="animation-delay:${delay}ms">
    <div class="card-top">
      <span class="tool-badge ${p.badge}">${p.label}</span>
      <span class="card-category">${p.cat}</span>
    </div>
    <div class="card-title">${p.title}</div>
    <div class="card-prompt">${p.text}</div>
    <div class="card-footer">
      <div class="card-meta">
        ${p.tags.map(t => `<span class="card-tag">${t}</span>`).join('')}
        <span class="card-credit">by ${p.credit}</span>
      </div>
      <button class="copy-btn" onclick="copyPrompt(this, ${JSON.stringify(p.text)})">📋 Copy</button>
    </div>
  </div>`;
}

function renderPrompts(containerId, filter, limit) {
  const container = document.getElementById(containerId);
  if (!container) return;
  let data = typeof filter === 'function' ? PROMPTS_DATA.filter(filter) : PROMPTS_DATA;
  if (limit) data = data.slice(0, limit);
  container.innerHTML = data.map((p, i) => buildCard(p, i * 60)).join('');
}

function handleSearch() {
  const q = (document.getElementById('searchInput') || {value:''}).value.trim().toLowerCase();
  if (!q) return;
  const routes = [
    [['midjourney','image','logo','photo','portrait','interior','design'], 'categories/midjourney-prompts.html'],
    [['code','debug','programming','coding','developer'], 'categories/coding-prompts.html'],
    [['business','email','marketing','sales','pitch','startup'], 'categories/business-prompts.html'],
    [['write','blog','essay','story','writing','caption'], 'categories/writing-prompts.html'],
    [['study','learn','exam','research','student'], 'categories/study-prompts.html'],
    [['claude'], 'categories/claude-prompts.html'],
    [['gemini'], 'categories/gemini-prompts.html'],
  ];
  for (const [keys, url] of routes) {
    if (keys.some(k => q.includes(k))) { window.location.href = url; return; }
  }
  window.location.href = 'categories/chatgpt-prompts.html';
}

function handleSubmit() {
  const name = (document.getElementById('submitterName') || {value:''}).value.trim();
  const title = (document.getElementById('promptTitle') || {value:''}).value.trim();
  const tool = (document.getElementById('promptTool') || {value:''}).value;
  const category = (document.getElementById('promptCategory') || {value:''}).value;
  const text = (document.getElementById('promptText') || {value:''}).value.trim();
  if (!name || !title || !tool || !category || !text) {
    alert('Please fill in all required fields (Name, Title, Tool, Category, Prompt).');
    return;
  }
  const fc = document.getElementById('submitFormContainer');
  const ss = document.getElementById('submitSuccess');
  if (fc) fc.style.display = 'none';
  if (ss) ss.classList.add('show');
}

document.addEventListener('DOMContentLoaded', () => {
  // Render home prompts
  renderPrompts('homePrompts', null, 9);

  // Search on enter
  const si = document.getElementById('searchInput');
  if (si) si.addEventListener('keypress', e => { if (e.key === 'Enter') handleSearch(); });

  // Animate cards on scroll
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.style.opacity = '1'; } });
  }, { threshold: 0.05 });
  document.querySelectorAll('.prompt-card, .cat-pill').forEach(el => { obs.observe(el); });
});
