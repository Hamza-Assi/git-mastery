
// ================================================================
// CURRICULUM DATA
// ================================================================
const CURRICULUM = [
  {
    chapter: 'Beginner', color: 'beginner', lessons: [
      {
        id: 0, title: 'What is Git?', badge: 'beginner',
        desc: 'Understand what version control is and why Git matters.',
        render: renderWhatIsGit
      },
      {
        id: 1, title: 'git init & git clone', badge: 'beginner',
        desc: 'Create a new repository or clone an existing one.',
        render: renderInitClone
      },
      {
        id: 2, title: 'git add & Staging', badge: 'beginner',
        desc: 'Move files from working directory into the staging area.',
        render: renderGitAdd
      },
      {
        id: 3, title: 'git commit', badge: 'beginner',
        desc: 'Save a snapshot of your staged changes to the repository.',
        render: renderGitCommit
      },
      {
        id: 4, title: 'git status & git log', badge: 'beginner',
        desc: 'Inspect your repo — what changed, what was committed.',
        render: renderStatusLog
      },
      {
        id: 5, title: '.gitignore', badge: 'beginner',
        desc: 'Tell Git which files to never track.',
        render: renderGitignore
      },
    ]
  },
  {
    chapter: 'Intermediate', color: 'intermediate', lessons: [
      {
        id: 6, title: 'git diff', badge: 'intermediate',
        desc: 'See exactly what changed between commits, branches, or stages.',
        render: renderGitDiff
      },
      {
        id: 7, title: 'git branch', badge: 'intermediate',
        desc: 'Create, list, rename, and delete branches.',
        render: renderGitBranch
      },
      {
        id: 8, title: 'git checkout & git switch', badge: 'intermediate',
        desc: 'Navigate between branches and restore files.',
        render: renderCheckout
      },
      {
        id: 9, title: 'git merge', badge: 'intermediate',
        desc: 'Combine work from different branches.',
        render: renderGitMerge
      },
      {
        id: 10, title: 'git stash', badge: 'intermediate',
        desc: 'Temporarily shelve changes so you can switch context.',
        render: renderGitStash
      },
      {
        id: 11, title: 'git remote & git push/pull', badge: 'intermediate',
        desc: 'Connect to and sync with remote repositories.',
        render: renderRemote
      },
    ]
  },
  {
    chapter: 'Advanced', color: 'advanced', lessons: [
      {
        id: 12, title: 'git rebase', badge: 'advanced',
        desc: 'Rewrite history by replaying commits on a new base.',
        render: renderGitRebase
      },
      {
        id: 13, title: 'git reset & git revert', badge: 'advanced',
        desc: 'Undo changes safely (revert) or forcefully (reset).',
        render: renderResetRevert
      },
      {
        id: 14, title: 'git cherry-pick', badge: 'advanced',
        desc: 'Apply a specific commit from one branch onto another.',
        render: renderCherryPick
      },
      {
        id: 15, title: 'git tag', badge: 'advanced',
        desc: 'Mark important commits with version labels.',
        render: renderGitTag
      },
      {
        id: 16, title: 'Merge Conflicts', badge: 'advanced',
        desc: 'Resolve conflicts when Git can\'t auto-merge.',
        render: renderConflicts
      },
    ]
  },
  {
    chapter: 'Master', color: 'master', lessons: [
      {
        id: 17, title: 'git bisect', badge: 'master',
        desc: 'Binary-search through commits to find a bug.',
        render: renderGitBisect
      },
      {
        id: 18, title: 'git reflog', badge: 'master',
        desc: 'The ultimate safety net — recover almost anything.',
        render: renderGitReflog
      },
      {
        id: 19, title: 'Git Workflows', badge: 'master',
        desc: 'GitFlow, GitHub Flow, Trunk-Based — real-world strategies.',
        render: renderWorkflows
      },
    ]
  },
];

// flatten
const ALL_LESSONS = CURRICULUM.flatMap(ch => ch.lessons);
const TOTAL = ALL_LESSONS.length;
let currentLesson = -1;
const done = new Set(JSON.parse(localStorage.getItem('git_done') || '[]'));

// ================================================================
// SIDEBAR BUILD
// ================================================================
function buildSidebar() {
  const nav = document.getElementById('sidebar-nav');
  let html = '';
  let flat = 0;
  CURRICULUM.forEach(ch => {
    html += `<div class="chapter-group">
      <div class="chapter-header">
        <span class="ch-dot ch-${ch.color}"></span>
        <span style="color:var(--${ch.color})">${ch.chapter}</span>
      </div>
      <div class="chapter-lessons">`;
    ch.lessons.forEach(l => {
      const isDone = done.has(l.id);
      html += `<div class="lesson-link ${isDone ? 'done' : ''}" id="nav-${l.id}" onclick="loadLesson(${l.id})">
        ${l.title}
        <span class="check">${isDone ? '✓' : ''}</span>
      </div>`;
      flat++;
    });
    html += `</div></div>`;
  });
  nav.innerHTML = html;
  updateProgress();
}

function updateProgress() {
  const n = done.size;
  document.getElementById('prog-text').textContent = `${n} / ${TOTAL}`;
  document.getElementById('prog-fill').style.width = (n / TOTAL * 100) + '%';
}

function markDone(id) {
  done.add(id);
  localStorage.setItem('git_done', JSON.stringify([...done]));
  buildSidebar();
  document.querySelectorAll('.nav-btn.btn-mark').forEach(b => {
    b.classList.add('marked');
    b.textContent = '✓ Completed';
  });
}

// ================================================================
// LESSON LOADER
// ================================================================
function loadLesson(id) {
  currentLesson = id;
  const lesson = ALL_LESSONS[id];
  // update nav
  document.querySelectorAll('.lesson-link').forEach(l => l.classList.remove('active'));
  const navEl = document.getElementById('nav-' + id);
  if (navEl) navEl.classList.add('active');
  // breadcrumb
  const chapter = CURRICULUM.find(ch => ch.lessons.some(l => l.id === id));
  document.getElementById('breadcrumb').innerHTML = `Git Mastery → ${chapter.chapter} → <span>${lesson.title}</span>`;
  // badge
  const badge = document.getElementById('level-badge');
  badge.textContent = lesson.badge.toUpperCase();
  badge.className = 'level-badge badge-' + lesson.badge;
  // render
  const content = document.getElementById('lesson-content');
  content.style.opacity = 0;
  content.style.transform = 'translateY(8px)';
  setTimeout(() => {
    content.innerHTML = lesson.render();
    appendNav(id);
    content.style.transition = 'all 0.3s';
    content.style.opacity = 1;
    content.style.transform = 'none';
    content.scrollTop = 0;
    window.scrollTo(0, 0);
    initLesson(id);
  }, 150);
  if (window.innerWidth < 768) document.getElementById('sidebar').classList.remove('open');
}

function appendNav(id) {
  const isMarked = done.has(id);
  const nav = document.createElement('div');
  nav.className = 'lesson-nav';
  nav.innerHTML = `
    ${id > 0 ? `<button class="nav-btn btn-prev" onclick="loadLesson(${id - 1})">← Prev</button>` : ''}
    <button class="nav-btn btn-mark ${isMarked ? 'marked' : ''}" onclick="markDone(${id})">${isMarked ? '✓ Completed' : '✓ Mark Complete'}</button>
    ${id < TOTAL - 1 ? `<button class="nav-btn btn-next" onclick="loadLesson(${id + 1})">Next →</button>` : '<button class="nav-btn btn-next" style="background:var(--master)">🎉 Mastered Git!</button>'}
  `;
  document.getElementById('lesson-content').appendChild(nav);
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}

// ================================================================
// TERMINAL HELPERS
// ================================================================
let termCounters = {};

function termId(base) {
  termCounters[base] = (termCounters[base] || 0) + 1;
  return base + '_' + termCounters[base];
}

function clearTerm(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = `<div class="tl pre-v"><span class="p branch"></span><span class="cursor"></span></div>`;
}

function addLine(termBodyId, html, delay = 0) {
  return new Promise(res => {
    setTimeout(() => {
      const body = document.getElementById(termBodyId);
      if (!body) return res();
      body.querySelectorAll('.cursor').forEach(c => c.remove());
      const div = document.createElement('div');
      div.className = 'tl';
      div.innerHTML = html;
      body.appendChild(div);
      requestAnimationFrame(() => setTimeout(() => div.classList.add('v'), 20));
      const cur = document.createElement('div');
      cur.className = 'tl pre-v';
      cur.innerHTML = `<span class="p branch"></span><span class="cursor"></span>`;
      body.appendChild(cur);
      body.scrollTop = 9999;
      res();
    }, delay);
  });
}

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

// ================================================================
// LESSON INIT (post-render setup)
// ================================================================
function initLesson(id) {
  termCounters = {};
  // auto-run static terms
  document.querySelectorAll('[data-autorun]').forEach(el => {
    const tid = el.getAttribute('data-autorun');
    const lines = JSON.parse(el.getAttribute('data-lines') || '[]');
    lines.forEach((l, i) => addLine(tid, l, i * 200));
  });
}

// ================================================================
// LESSON RENDERERS
// ================================================================

/* ---- 0: WHAT IS GIT ---- */
function renderWhatIsGit() {
  return `
  <div class="lesson-header">
    <div class="lesson-title">What is Git?</div>
    <div class="lesson-desc">Git is a distributed version control system — it tracks changes to files over time so you can recall specific versions later, collaborate with others, and never lose work.</div>
  </div>

  <div class="concept">
    <div class="concept-title">Core Idea</div>
    <p>Think of Git as a <strong>save system for your code</strong>. Every time you commit, Git takes a snapshot of your project. You can jump to any snapshot at any time.</p>
    <p>Unlike old VCS systems, Git is <strong>distributed</strong> — every developer has the full history locally. No internet needed to work.</p>
  </div>

  <div class="sec-div">The Three States</div>

  <div class="visualizer">
    <div class="viz-header">📁 How Git Thinks About Your Files</div>
    <div class="viz-body">
      <div class="three-zone">
        <div class="zone-box glow-wd">
          <div class="zone-label zlabel-wd"><span class="zdot" style="background:var(--yellow)"></span> Working Directory</div>
          <div class="file-chip fc-wd">📄 index.js <span class="fc-badge">MODIFIED</span></div>
          <div class="file-chip fc-wd">📄 style.css <span class="fc-badge">UNTRACKED</span></div>
          <div style="font-size:10px;color:var(--muted);margin-top:8px">Files you see and edit on disk</div>
        </div>
        <div class="zone-arrow">
          <div class="arrow-badge ab-add">git add</div>
          <div class="arrow-icon">→</div>
        </div>
        <div class="zone-box glow-st">
          <div class="zone-label zlabel-st"><span class="zdot" style="background:var(--orange)"></span> Staging Area</div>
          <div class="file-chip fc-st">📄 index.js <span class="fc-badge">STAGED</span></div>
          <div style="font-size:10px;color:var(--muted);margin-top:8px">What will go into your next commit</div>
        </div>
        <div class="zone-arrow">
          <div class="arrow-badge ab-commit">git commit</div>
          <div class="arrow-icon">→</div>
        </div>
        <div class="zone-box glow-rp">
          <div class="zone-label zlabel-rp"><span class="zdot" style="background:var(--green)"></span> Repository (.git)</div>
          <div class="commit-node">
            <div class="cn-dot-wrap"><div class="cn-dot"></div><div class="cn-line"></div></div>
            <div class="cn-text"><div class="cn-hash">a3f7d2c</div><div class="cn-msg">initial commit</div></div>
          </div>
          <div style="font-size:10px;color:var(--muted);margin-top:4px">Permanent snapshots of your project</div>
        </div>
      </div>
    </div>
  </div>

  <div class="sec-div">Key Concepts</div>

  <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
    <div class="info-box tip"><span class="icon">💡</span><div><strong>Repository (repo)</strong><br>A folder tracked by Git. Contains all your files + the <code>.git</code> directory storing all history.</div></div>
    <div class="info-box tip"><span class="icon">📸</span><div><strong>Commit</strong><br>A permanent snapshot with a unique SHA hash, message, author, and timestamp.</div></div>
    <div class="info-box tip"><span class="icon">🌿</span><div><strong>Branch</strong><br>A lightweight pointer to a commit. <code>main</code> is the default. Branches let you work in parallel.</div></div>
    <div class="info-box tip"><span class="icon">🔗</span><div><strong>Remote</strong><br>A copy of your repo on a server (GitHub, GitLab, etc.) used for collaboration and backup.</div></div>
  </div>

  <div class="sec-div">Quick Reference</div>
  <table class="cmd-table">
    <tr><th>Concept</th><th>Meaning</th></tr>
    <tr><td class="cmd-cell">HEAD</td><td class="desc-cell">The current commit you're on (usually the tip of a branch)</td></tr>
    <tr><td class="cmd-cell">SHA / Hash</td><td class="desc-cell">A unique 40-char ID for every commit (e.g. <span style="color:var(--purple)">a3f7d2c</span>)</td></tr>
    <tr><td class="cmd-cell">origin</td><td class="desc-cell">The default name for your remote repository</td></tr>
    <tr><td class="cmd-cell">main/master</td><td class="desc-cell">The default primary branch</td></tr>
  </table>`;
}

/* ---- 1: INIT & CLONE ---- */
function renderInitClone() {
  const t1 = 'init_t1', t2 = 'init_t2';
  return `
  <div class="lesson-header">
    <div class="lesson-title">git init & git clone</div>
    <div class="lesson-desc">Two ways to start working with Git — create a fresh repo or copy an existing one.</div>
  </div>

  <div class="sec-div">git init — Start From Scratch</div>
  <div class="concept">
    <div class="concept-title">What it does</div>
    <p><code>git init</code> creates a hidden <code>.git/</code> directory in your folder. That's it — that directory IS the Git repo. Your files are untouched.</p>
  </div>
  <div class="cmd-syntax"><span class="syn-git">git</span> <span class="syn-cmd">init</span> <span class="syn-opt">[directory]</span></div>

  <div class="terminal">
    <div class="terminal-bar">
      <span class="tbar-dot r"></span><span class="tbar-dot y"></span><span class="tbar-dot g"></span>
      <span class="tbar-title">bash — try git init</span>
      <button class="tbar-run-btn" onclick="runInit('${t1}')">▶ Run</button>
    </div>
    <div class="terminal-body" id="${t1}">
      <div class="tl pre-v"><span class="p"></span><span class="cursor"></span></div>
    </div>
  </div>

  <div class="visualizer">
    <div class="viz-header">📂 What git init creates</div>
    <div class="viz-body">
      <div style="display:flex;gap:20px;flex-wrap:wrap;">
        <div>
          <div style="font-size:10px;color:var(--muted);letter-spacing:1px;margin-bottom:8px">BEFORE</div>
          <div class="file-chip fc-wd" style="margin-bottom:5px">📁 my-project/</div>
          <div class="file-chip fc-wd" style="margin-left:16px">📄 index.js</div>
          <div class="file-chip fc-wd" style="margin-left:16px">📄 README.md</div>
        </div>
        <div style="display:flex;align-items:center;color:var(--orange);font-size:20px">→</div>
        <div>
          <div style="font-size:10px;color:var(--muted);letter-spacing:1px;margin-bottom:8px">AFTER git init</div>
          <div class="file-chip fc-wd" style="margin-bottom:5px">📁 my-project/</div>
          <div class="file-chip fc-wd" style="margin-left:16px">📄 index.js</div>
          <div class="file-chip fc-wd" style="margin-left:16px">📄 README.md</div>
          <div class="file-chip fc-rp" style="margin-left:16px">📁 .git/ <span class="fc-badge">NEW</span></div>
        </div>
      </div>
    </div>
  </div>

  <div class="sec-div">git clone — Copy an Existing Repo</div>
  <div class="concept">
    <div class="concept-title">What it does</div>
    <p><code>git clone</code> downloads a full copy of a remote repo — all files, all branches, all history — into a new local folder.</p>
  </div>
  <div class="cmd-syntax"><span class="syn-git">git</span> <span class="syn-cmd">clone</span> <span class="syn-arg">&lt;url&gt;</span> <span class="syn-opt">[directory]</span></div>

  <div class="terminal">
    <div class="terminal-bar">
      <span class="tbar-dot r"></span><span class="tbar-dot y"></span><span class="tbar-dot g"></span>
      <span class="tbar-title">bash — git clone example</span>
      <button class="tbar-run-btn" onclick="runClone('${t2}')">▶ Run</button>
    </div>
    <div class="terminal-body" id="${t2}">
      <div class="tl pre-v"><span class="p"></span><span class="cursor"></span></div>
    </div>
  </div>

  <table class="cmd-table">
    <tr><th>Command</th><th>Description</th></tr>
    <tr><td class="cmd-cell">git init</td><td class="desc-cell">Initialize empty repo in current dir</td></tr>
    <tr><td class="cmd-cell">git init my-project</td><td class="desc-cell">Create + init a new folder</td></tr>
    <tr><td class="cmd-cell">git clone &lt;url&gt;</td><td class="desc-cell">Clone remote repo</td></tr>
    <tr><td class="cmd-cell">git clone &lt;url&gt; folder</td><td class="desc-cell">Clone into custom folder name</td></tr>
    <tr><td class="cmd-cell">git clone --depth 1 &lt;url&gt;</td><td class="desc-cell">Shallow clone (only latest snapshot)</td></tr>
  </table>`;
}

/* ---- 2: GIT ADD ---- */
function renderGitAdd() {
  const t1 = 'add_t1';
  let wdFiles = [], staged = [];
  return `
  <div class="lesson-header">
    <div class="lesson-title">git add & Staging</div>
    <div class="lesson-desc">Choose exactly which changes go into your next commit. The staging area is your preparation zone.</div>
  </div>

  <div class="concept">
    <div class="concept-title">Why staging exists</div>
    <p>Git doesn't auto-track every change. You <em>choose</em> what goes in each commit using <code>git add</code>. This gives you surgical precision — you can commit part of your changes and leave the rest for later.</p>
  </div>

  <div class="cmd-syntax"><span class="syn-git">git</span> <span class="syn-cmd">add</span> <span class="syn-arg">&lt;file&gt;</span></div>

  <div class="sec-div">Interactive Demo</div>

  <div class="ctrl-row">
    <input class="mini-input" id="add-fname" placeholder="filename.js" style="width:140px">
    <button class="btn btn-orange" onclick="addDemo_create()">📄 Create File</button>
    <button class="btn btn-orange" id="btn-add-one" onclick="addDemo_stageOne()" disabled>git add &lt;file&gt;</button>
    <button class="btn btn-orange" id="btn-add-all" onclick="addDemo_stageAll()" disabled>git add .</button>
    <button class="btn btn-gray" onclick="addDemo_reset()">↺ Reset</button>
  </div>

  <div class="terminal">
    <div class="terminal-bar">
      <span class="tbar-dot r"></span><span class="tbar-dot y"></span><span class="tbar-dot g"></span>
      <span class="tbar-title">bash — ~/project</span>
    </div>
    <div class="terminal-body" id="${t1}" style="min-height:80px">
      <div class="tl pre-v"><span class="p branch"></span><span class="cursor"></span></div>
    </div>
  </div>

  <div class="three-zone" style="margin:16px 0;">
    <div class="zone-box" id="add-zone-wd">
      <div class="zone-label zlabel-wd"><span class="zdot" style="background:var(--yellow)"></span> Working Directory</div>
      <div id="add-wd-files"><div style="font-size:11px;color:var(--dim)">empty</div></div>
    </div>
    <div class="zone-arrow">
      <div class="arrow-badge ab-add">git add</div>
      <div class="arrow-icon">→</div>
    </div>
    <div class="zone-box" id="add-zone-st">
      <div class="zone-label zlabel-st"><span class="zdot" style="background:var(--orange)"></span> Staging Area</div>
      <div id="add-st-files"><div style="font-size:11px;color:var(--dim)">empty</div></div>
    </div>
    <div class="zone-arrow">
      <div class="arrow-badge ab-commit">git commit</div>
      <div class="arrow-icon">→</div>
    </div>
    <div class="zone-box">
      <div class="zone-label zlabel-rp"><span class="zdot" style="background:var(--green)"></span> Repository</div>
      <div style="font-size:11px;color:var(--dim)">no commits yet</div>
    </div>
  </div>

  <div class="sec-div">Common Variants</div>
  <table class="cmd-table">
    <tr><th>Command</th><th>Description</th></tr>
    <tr><td class="cmd-cell">git add filename.js</td><td class="desc-cell">Stage one file</td></tr>
    <tr><td class="cmd-cell">git add .</td><td class="desc-cell">Stage ALL changes in current directory</td></tr>
    <tr><td class="cmd-cell">git add *.js</td><td class="desc-cell">Stage all .js files</td></tr>
    <tr><td class="cmd-cell">git add src/</td><td class="desc-cell">Stage all changes in a folder</td></tr>
    <tr><td class="cmd-cell">git add -p</td><td class="desc-cell">Interactively choose which lines to stage (patch mode)</td></tr>
  </table>

  <div class="info-box warn"><span class="icon">⚠️</span><div><strong>Unstage a file:</strong> Use <code>git restore --staged &lt;file&gt;</code> (or <code>git reset HEAD &lt;file&gt;</code> in older Git) to move a file back out of the staging area without losing changes.</div></div>`;

  // State closured into buttons via global
  window.addDemo_create = function() {
    let name = document.getElementById('add-fname').value.trim() || 'index.js';
    if (!name.includes('.')) name += '.js';
    if (wdFiles.includes(name)) return;
    wdFiles.push(name);
    renderAddZones();
    addLine(t1, `<span class="p branch"></span> <span class="tc">touch</span> <span class="tf">${name}</span>`);
    setTimeout(() => addLine(t1, `<span class="to">Created: ${name}</span>`), 300);
    document.getElementById('btn-add-one').disabled = false;
    document.getElementById('btn-add-all').disabled = false;
  };
  window.addDemo_stageOne = function() {
    let name = document.getElementById('add-fname').value.trim() || 'index.js';
    if (!name.includes('.')) name += '.js';
    if (!wdFiles.includes(name)) { addLine(t1, `<span class="te">error: '${name}' not found</span>`); return; }
    wdFiles = wdFiles.filter(f => f !== name);
    if (!staged.includes(name)) staged.push(name);
    renderAddZones();
    addLine(t1, `<span class="p branch"></span> <span class="tc">git add</span> <span class="tf">${name}</span>`);
    document.getElementById('add-zone-st').classList.add('glow-st');
  };
  window.addDemo_stageAll = function() {
    if (!wdFiles.length) return;
    const moved = [...wdFiles];
    moved.forEach(f => { if (!staged.includes(f)) staged.push(f); });
    wdFiles = [];
    renderAddZones();
    addLine(t1, `<span class="p branch"></span> <span class="tc">git add</span> <span class="ta">.</span>`);
    setTimeout(() => moved.forEach((f, i) => setTimeout(() => addLine(t1, `<span class="ts">staged: ${f}</span>`), i * 150)), 300);
    document.getElementById('add-zone-st').classList.add('glow-st');
  };
  window.addDemo_reset = function() {
    wdFiles = []; staged = [];
    renderAddZones();
    clearTerm(t1);
    ['add-zone-wd','add-zone-st'].forEach(id => { const el = document.getElementById(id); if(el) el.classList.remove('glow-wd','glow-st'); });
    document.getElementById('btn-add-one').disabled = true;
    document.getElementById('btn-add-all').disabled = true;
  };
  function renderAddZones() {
    const wdEl = document.getElementById('add-wd-files');
    const stEl = document.getElementById('add-st-files');
    if (wdEl) wdEl.innerHTML = wdFiles.length ? wdFiles.map(f => `<div class="file-chip fc-wd">📄 ${f} <span class="fc-badge">untracked</span></div>`).join('') : '<div style="font-size:11px;color:var(--dim)">empty</div>';
    if (stEl) stEl.innerHTML = staged.length ? staged.map(f => `<div class="file-chip fc-st">📦 ${f} <span class="fc-badge">staged</span></div>`).join('') : '<div style="font-size:11px;color:var(--dim)">empty</div>';
  }
}

/* ---- 3: GIT COMMIT ---- */
function renderGitCommit() {
  const t1 = 'commit_t1';
  let staged = ['index.js', 'style.css'];
  let commits = [];
  return `
  <div class="lesson-header">
    <div class="lesson-title">git commit</div>
    <div class="lesson-desc">Permanently save your staged changes as a labeled snapshot in the project history.</div>
  </div>

  <div class="concept">
    <div class="concept-title">A commit is a snapshot, not a diff</div>
    <p>Every commit stores the full state of your project at that moment (Git is smart enough to only store changes though). Each commit has: a unique SHA hash, an author, a timestamp, a message, and a pointer to its parent commit.</p>
  </div>

  <div class="cmd-syntax"><span class="syn-git">git</span> <span class="syn-cmd">commit</span> <span class="syn-flag">-m</span> <span class="syn-arg">"your message"</span></div>

  <div class="sec-div">Try it — Build Your History</div>

  <div style="margin-bottom:12px;">
    <div style="font-size:11px;color:var(--muted);margin-bottom:6px">Staged files (pre-loaded):</div>
    <div id="commit-staged" style="display:flex;gap:8px;flex-wrap:wrap;">
      ${staged.map(f => `<div class="file-chip fc-st">📦 ${f}</div>`).join('')}
    </div>
  </div>

  <div class="ctrl-row">
    <input class="mini-input" id="commit-msg" placeholder="commit message..." style="width:260px">
    <button class="btn btn-green" onclick="doCommitDemo()">git commit -m "..."</button>
    <button class="btn btn-gray" onclick="resetCommitDemo()">↺ Reset</button>
  </div>

  <div class="terminal">
    <div class="terminal-bar">
      <span class="tbar-dot r"></span><span class="tbar-dot y"></span><span class="tbar-dot g"></span>
      <span class="tbar-title">bash — ~/project (main)</span>
    </div>
    <div class="terminal-body" id="${t1}" style="min-height:80px">
      <div class="tl pre-v"><span class="p branch"></span><span class="cursor"></span></div>
    </div>
  </div>

  <div class="visualizer">
    <div class="viz-header">🌿 Commit History</div>
    <div class="viz-body" id="commit-log-viz">
      <div style="font-size:12px;color:var(--dim)">No commits yet — make your first commit above</div>
    </div>
  </div>

  <div class="sec-div">Anatomy of a Commit</div>
  <div style="background:#060910;border:1px solid var(--border);border-radius:8px;padding:20px;font-size:12px;">
    <div class="tl pre-v"><span style="color:var(--muted)">commit</span>&nbsp;<span class="th">a3f7d2c9e1b84f607</span></div>
    <div class="tl pre-v"><span style="color:var(--muted)">Author:</span>&nbsp;<span style="color:var(--blue)">Hamza &lt;hamza@dev.io&gt;</span></div>
    <div class="tl pre-v"><span style="color:var(--muted)">Date:</span>&nbsp;&nbsp;<span>Sat May 16 2026</span></div>
    <div class="tl pre-v">&nbsp;</div>
    <div class="tl pre-v">&nbsp;&nbsp;&nbsp;&nbsp;<span class="ts">✨ add login feature</span></div>
  </div>

  <div class="sec-div">Best Practices for Messages</div>
  <div class="info-box success"><span class="icon">✅</span><div>Use the imperative mood: <strong>"Add feature"</strong> not "Added feature". Keep subject under 72 chars. Use <strong>Conventional Commits</strong>: <code>feat:</code>, <code>fix:</code>, <code>docs:</code>, <code>refactor:</code></div></div>

  <table class="cmd-table">
    <tr><th>Command</th><th>Description</th></tr>
    <tr><td class="cmd-cell">git commit -m "msg"</td><td class="desc-cell">Commit with inline message</td></tr>
    <tr><td class="cmd-cell">git commit</td><td class="desc-cell">Open editor for detailed message</td></tr>
    <tr><td class="cmd-cell">git commit --amend</td><td class="desc-cell">Edit the most recent commit (message or files)</td></tr>
    <tr><td class="cmd-cell">git commit -a -m "msg"</td><td class="desc-cell">Stage all tracked changes + commit in one step</td></tr>
  </table>`;

  window.doCommitDemo = function() {
    const msg = document.getElementById('commit-msg').value.trim() || 'update files';
    if (!staged.length) { addLine(t1, `<span class="tw">nothing to commit, working tree clean</span>`); return; }
    const hash = Math.random().toString(16).substr(2,7);
    const files = [...staged];
    staged = [];
    commits.unshift({ hash, msg, files });
    document.getElementById('commit-staged').innerHTML = '<div style="font-size:11px;color:var(--dim)">staging area is empty</div>';
    addLine(t1, `<span class="p branch"></span> <span class="tc">git commit</span> <span class="syn-flag">-m</span> <span class="tm">"${msg}"</span>`);
    setTimeout(async () => {
      await addLine(t1, `<span class="th">[main ${hash}]</span> <span class="ts">${msg}</span>`);
      await addLine(t1, `<span class="to">${files.length} file(s) changed</span>`, 300);
      renderCommitViz();
    }, 400);
  };
  window.resetCommitDemo = function() {
    staged = ['index.js','style.css']; commits = [];
    document.getElementById('commit-staged').innerHTML = staged.map(f => `<div class="file-chip fc-st">📦 ${f}</div>`).join('');
    clearTerm(t1);
    document.getElementById('commit-log-viz').innerHTML = '<div style="font-size:12px;color:var(--dim)">No commits yet</div>';
  };
  function renderCommitViz() {
    const viz = document.getElementById('commit-log-viz');
    if (!viz) return;
    viz.innerHTML = commits.map((c, i) => `
      <div class="commit-node" style="animation-delay:${i*0.05}s">
        <div class="cn-dot-wrap"><div class="cn-dot"></div>${i < commits.length-1 ? '<div class="cn-line"></div>' : ''}</div>
        <div class="cn-text">
          <div class="cn-hash">${c.hash}</div>
          <div class="cn-msg">${c.msg}</div>
          <div class="cn-meta">${c.files.join(', ')}</div>
        </div>
      </div>`).join('');
  }
}

/* ---- 4: STATUS & LOG ---- */
function renderStatusLog() {
  const t1 = 'sl_t1', t2 = 'sl_t2';
  return `
  <div class="lesson-header">
    <div class="lesson-title">git status & git log</div>
    <div class="lesson-desc">Inspect the current state of your repo and browse its history.</div>
  </div>

  <div class="sec-div">git status — What's Going On?</div>
  <div class="cmd-syntax"><span class="syn-git">git</span> <span class="syn-cmd">status</span></div>

  <div class="terminal">
    <div class="terminal-bar">
      <span class="tbar-dot r"></span><span class="tbar-dot y"></span><span class="tbar-dot g"></span>
      <span class="tbar-title">git status output</span>
      <button class="tbar-run-btn" onclick="runStatus('${t1}')">▶ Run</button>
    </div>
    <div class="terminal-body" id="${t1}" style="min-height:80px">
      <div class="tl pre-v"><span class="p branch"></span><span class="cursor"></span></div>
    </div>
  </div>

  <div class="visualizer">
    <div class="viz-header">🔍 Reading git status</div>
    <div class="viz-body">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
        <div>
          <div style="font-size:10px;color:var(--orange);margin-bottom:8px;letter-spacing:1px">STAGED (green in real terminal)</div>
          <div class="file-chip fc-st">new file: README.md</div>
          <div class="file-chip fc-st">modified: index.js</div>
        </div>
        <div>
          <div style="font-size:10px;color:var(--yellow);margin-bottom:8px;letter-spacing:1px">NOT STAGED (red in real terminal)</div>
          <div class="file-chip fc-wd">modified: style.css</div>
          <div class="file-chip fc-wd">untracked: notes.txt</div>
        </div>
      </div>
    </div>
  </div>

  <div class="sec-div">git log — Browse History</div>
  <div class="cmd-syntax"><span class="syn-git">git</span> <span class="syn-cmd">log</span></div>

  <div class="terminal">
    <div class="terminal-bar">
      <span class="tbar-dot r"></span><span class="tbar-dot y"></span><span class="tbar-dot g"></span>
      <span class="tbar-title">git log variants</span>
      <button class="tbar-run-btn" onclick="runLog('${t2}')">▶ Run all variants</button>
    </div>
    <div class="terminal-body" id="${t2}" style="min-height:80px">
      <div class="tl pre-v"><span class="p branch"></span><span class="cursor"></span></div>
    </div>
  </div>

  <table class="cmd-table">
    <tr><th>Command</th><th>Description</th></tr>
    <tr><td class="cmd-cell">git status</td><td class="desc-cell">Show working tree and staging state</td></tr>
    <tr><td class="cmd-cell">git status -s</td><td class="desc-cell">Short format (one line per file)</td></tr>
    <tr><td class="cmd-cell">git log</td><td class="desc-cell">Full commit history</td></tr>
    <tr><td class="cmd-cell">git log --oneline</td><td class="desc-cell">One line per commit (hash + message)</td></tr>
    <tr><td class="cmd-cell">git log --oneline --graph</td><td class="desc-cell">ASCII branch graph</td></tr>
    <tr><td class="cmd-cell">git log --author="name"</td><td class="desc-cell">Filter by author</td></tr>
    <tr><td class="cmd-cell">git log -5</td><td class="desc-cell">Last 5 commits</td></tr>
    <tr><td class="cmd-cell">git show &lt;hash&gt;</td><td class="desc-cell">Show a specific commit's changes</td></tr>
  </table>`;

  window.runStatus = async function(id) {
    clearTerm(id);
    await addLine(id, `<span class="p branch"></span> <span class="tc">git status</span>`);
    await sleep(300);
    await addLine(id, `<span class="ts">On branch main</span>`);
    await addLine(id, `<span class="ts">Changes to be committed:</span>`, 200);
    await addLine(id, `&nbsp;&nbsp;<span class="ts">new file: README.md</span>`, 300);
    await addLine(id, `&nbsp;&nbsp;<span class="ts">modified: index.js</span>`, 400);
    await addLine(id, `<span class="tw">Changes not staged for commit:</span>`, 600);
    await addLine(id, `&nbsp;&nbsp;<span class="tw">modified: style.css</span>`, 700);
    await addLine(id, `<span class="tw">Untracked files:</span>`, 900);
    await addLine(id, `&nbsp;&nbsp;<span class="tw">notes.txt</span>`, 1000);
  };
  window.runLog = async function(id) {
    clearTerm(id);
    await addLine(id, `<span class="p branch"></span> <span class="tc">git log</span> <span class="ta">--oneline --graph</span>`);
    await sleep(400);
    await addLine(id, `<span class="ts">* </span><span class="th">a3f7d2c</span> <span class="tm">(HEAD → main)</span> feat: add user auth`);
    await addLine(id, `<span class="ts">* </span><span class="th">9b2e14f</span> fix: resolve login bug`, 200);
    await addLine(id, `<span class="ts">* </span><span class="th">c8d31a0</span> docs: update README`, 400);
    await addLine(id, `<span class="ts">* </span><span class="th">f5a21b7</span> initial commit`, 600);
  };
}

/* ---- 5: GITIGNORE ---- */
function renderGitignore() {
  return `
  <div class="lesson-header">
    <div class="lesson-title">.gitignore</div>
    <div class="lesson-desc">Tell Git which files and folders to always ignore — dependencies, build artifacts, secrets.</div>
  </div>

  <div class="concept">
    <div class="concept-title">Why it matters</div>
    <p>You never want to commit <code>node_modules/</code>, <code>.env</code> files (secrets!), or build output like <code>dist/</code>. The <code>.gitignore</code> file lives at your repo root and lists patterns Git should completely ignore.</p>
  </div>

  <div class="visualizer">
    <div class="viz-header">📝 A typical .gitignore</div>
    <div class="viz-body">
      <div style="background:#060910;border-radius:6px;padding:16px;font-size:12px;line-height:2;">
        <div><span style="color:var(--dim)"># Dependencies</span></div>
        <div><span class="tf">node_modules/</span></div>
        <div>&nbsp;</div>
        <div><span style="color:var(--dim)"># Environment secrets</span></div>
        <div><span class="tf">.env</span></div>
        <div><span class="tf">.env.local</span></div>
        <div>&nbsp;</div>
        <div><span style="color:var(--dim)"># Build output</span></div>
        <div><span class="tf">dist/</span></div>
        <div><span class="tf">build/</span></div>
        <div>&nbsp;</div>
        <div><span style="color:var(--dim)"># OS files</span></div>
        <div><span class="tf">.DS_Store</span></div>
        <div><span class="tf">Thumbs.db</span></div>
        <div>&nbsp;</div>
        <div><span style="color:var(--dim)"># Logs</span></div>
        <div><span class="tf">*.log</span></div>
      </div>
    </div>
  </div>

  <div class="sec-div">Pattern Rules</div>
  <table class="cmd-table">
    <tr><th>Pattern</th><th>Matches</th></tr>
    <tr><td class="cmd-cell">node_modules/</td><td class="desc-cell">A folder named node_modules anywhere</td></tr>
    <tr><td class="cmd-cell">*.log</td><td class="desc-cell">Any file ending in .log</td></tr>
    <tr><td class="cmd-cell">!important.log</td><td class="desc-cell">Exception — DON'T ignore this file</td></tr>
    <tr><td class="cmd-cell">/TODO</td><td class="desc-cell">Only the root TODO file (not in subdirs)</td></tr>
    <tr><td class="cmd-cell">doc/**/*.pdf</td><td class="desc-cell">PDFs anywhere inside doc/</td></tr>
  </table>

  <div class="info-box tip"><span class="icon">💡</span><div>Use <a href="https://gitignore.io" target="_blank" style="color:var(--blue)">gitignore.io</a> to auto-generate .gitignore files for your tech stack.</div></div>
  <div class="info-box warn"><span class="icon">⚠️</span><div>If you accidentally committed a file before adding it to .gitignore, you must run <code>git rm --cached &lt;file&gt;</code> to untrack it (this doesn't delete the file).</div></div>`;
}

/* ---- 6: GIT DIFF ---- */
function renderGitDiff() {
  const t1 = 'diff_t1';
  return `
  <div class="lesson-header">
    <div class="lesson-title">git diff</div>
    <div class="lesson-desc">See exactly what lines changed between any two states — unstaged, staged, or between commits.</div>
  </div>

  <div class="cmd-syntax"><span class="syn-git">git</span> <span class="syn-cmd">diff</span> <span class="syn-opt">[options]</span></div>

  <div class="visualizer">
    <div class="viz-header">📊 What each git diff compares</div>
    <div class="viz-body">
      <div class="three-zone">
        <div class="zone-box glow-wd">
          <div class="zone-label zlabel-wd"><span class="zdot" style="background:var(--yellow)"></span>Working Dir</div>
          <div style="font-size:11px;color:var(--yellow)">modified files</div>
        </div>
        <div class="zone-arrow" style="flex-direction:column;align-items:center;justify-content:center;padding-top:30px;gap:4px;">
          <div class="arrow-badge" style="background:rgba(227,179,65,0.1);color:var(--yellow);border:1px solid rgba(227,179,65,0.2);font-size:9px;padding:2px 6px;border-radius:3px;">git diff</div>
          <div class="arrow-icon">↔</div>
        </div>
        <div class="zone-box glow-st">
          <div class="zone-label zlabel-st"><span class="zdot" style="background:var(--orange)"></span>Staging Area</div>
          <div style="font-size:11px;color:var(--orange)">staged files</div>
        </div>
        <div class="zone-arrow" style="flex-direction:column;align-items:center;justify-content:center;padding-top:30px;gap:4px;">
          <div class="arrow-badge" style="background:rgba(240,136,62,0.1);color:var(--orange);border:1px solid rgba(240,136,62,0.2);font-size:9px;padding:2px 6px;border-radius:3px;">git diff --staged</div>
          <div class="arrow-icon">↔</div>
        </div>
        <div class="zone-box glow-rp">
          <div class="zone-label zlabel-rp"><span class="zdot" style="background:var(--green)"></span>Last Commit</div>
          <div style="font-size:11px;color:var(--green)">HEAD</div>
        </div>
      </div>
    </div>
  </div>

  <div class="sec-div">Reading a Diff</div>

  <div class="terminal">
    <div class="terminal-bar">
      <span class="tbar-dot r"></span><span class="tbar-dot y"></span><span class="tbar-dot g"></span>
      <span class="tbar-title">git diff output explained</span>
      <button class="tbar-run-btn" onclick="runDiff('${t1}')">▶ Show Example</button>
    </div>
    <div class="terminal-body" id="${t1}" style="min-height:80px">
      <div class="tl pre-v"><span class="p branch"></span><span class="cursor"></span></div>
    </div>
  </div>

  <table class="cmd-table">
    <tr><th>Command</th><th>Compares</th></tr>
    <tr><td class="cmd-cell">git diff</td><td class="desc-cell">Working directory vs staging area</td></tr>
    <tr><td class="cmd-cell">git diff --staged</td><td class="desc-cell">Staging area vs last commit</td></tr>
    <tr><td class="cmd-cell">git diff HEAD</td><td class="desc-cell">Working dir + staging vs last commit</td></tr>
    <tr><td class="cmd-cell">git diff main feature</td><td class="desc-cell">Two branches</td></tr>
    <tr><td class="cmd-cell">git diff abc123 def456</td><td class="desc-cell">Two specific commits</td></tr>
  </table>`;

  window.runDiff = async function(id) {
    clearTerm(id);
    await addLine(id, `<span class="p branch"></span> <span class="tc">git diff</span> <span class="ta">index.js</span>`);
    await sleep(400);
    await addLine(id, `<span style="color:var(--muted)">diff --git a/index.js b/index.js</span>`);
    await addLine(id, `<span style="color:var(--muted)">@@ -1,5 +1,7 @@</span>`, 100);
    await addLine(id, `<span style="color:var(--muted)"> const express = require('express');</span>`, 150);
    await addLine(id, `<span style="color:var(--muted)"> const app = express();</span>`, 200);
    await addLine(id, `<span style="color:var(--red)">-app.listen(3000);</span>`, 250);
    await addLine(id, `<span style="color:var(--green)">+const PORT = process.env.PORT || 3000;</span>`, 300);
    await addLine(id, `<span style="color:var(--green)">+app.listen(PORT, () => {</span>`, 350);
    await addLine(id, `<span style="color:var(--green)">+  console.log('Server running on port ' + PORT);</span>`, 400);
    await addLine(id, `<span style="color:var(--green)">+});</span>`, 450);
    await sleep(200);
    await addLine(id, `<span class="to">Lines starting with - = removed | + = added</span>`, 600);
  };
}

/* ---- 7: GIT BRANCH ---- */
function renderGitBranch() {
  const t1 = 'br_t1';
  let branches = ['main'], currentBranch = 'main', bCommits = { main: ['f5a21b7','c8d31a0','a3f7d2c'] };
  return `
  <div class="lesson-header">
    <div class="lesson-title">git branch</div>
    <div class="lesson-desc">Branches let you work on features, fixes, or experiments without touching the main codebase.</div>
  </div>

  <div class="concept">
    <div class="concept-title">A branch is just a pointer</div>
    <p>Under the hood, a branch is simply a text file containing a commit hash. Creating a branch is instant and cheap. <code>HEAD</code> points to your current branch.</p>
  </div>

  <div class="sec-div">Interactive Branch Explorer</div>

  <div class="ctrl-row">
    <input class="mini-input" id="br-name" placeholder="branch-name" style="width:140px">
    <button class="btn btn-blue" onclick="branchDemo_create()">git branch &lt;name&gt;</button>
    <button class="btn btn-blue" onclick="branchDemo_switch()">git switch &lt;name&gt;</button>
    <button class="btn btn-red" onclick="branchDemo_delete()">git branch -d &lt;name&gt;</button>
    <button class="btn btn-gray" onclick="branchDemo_reset()">↺ Reset</button>
  </div>

  <div class="terminal">
    <div class="terminal-bar">
      <span class="tbar-dot r"></span><span class="tbar-dot y"></span><span class="tbar-dot g"></span>
      <span class="tbar-title" id="br-title">bash — (main)</span>
    </div>
    <div class="terminal-body" id="${t1}" style="min-height:80px">
      <div class="tl pre-v"><span class="p branch"></span><span class="cursor"></span></div>
    </div>
  </div>

  <div class="visualizer">
    <div class="viz-header">🌿 Branch State</div>
    <div class="viz-body" id="branch-viz">
      <div id="branch-list"></div>
    </div>
  </div>

  <table class="cmd-table">
    <tr><th>Command</th><th>Description</th></tr>
    <tr><td class="cmd-cell">git branch</td><td class="desc-cell">List all local branches</td></tr>
    <tr><td class="cmd-cell">git branch &lt;name&gt;</td><td class="desc-cell">Create a new branch</td></tr>
    <tr><td class="cmd-cell">git branch -d &lt;name&gt;</td><td class="desc-cell">Delete a merged branch</td></tr>
    <tr><td class="cmd-cell">git branch -D &lt;name&gt;</td><td class="desc-cell">Force delete (even unmerged)</td></tr>
    <tr><td class="cmd-cell">git branch -m old new</td><td class="desc-cell">Rename a branch</td></tr>
    <tr><td class="cmd-cell">git branch -a</td><td class="desc-cell">List local + remote branches</td></tr>
  </table>`;

  function renderBranchList() {
    const el = document.getElementById('branch-list');
    if (!el) return;
    el.innerHTML = branches.map(b => `
      <div class="file-chip ${b === currentBranch ? 'fc-st' : 'fc-rp'}" style="margin-bottom:5px">
        <span>${b === currentBranch ? '* ' : '  '}${b}</span>
        ${b === currentBranch ? '<span class="fc-badge">← HEAD</span>' : ''}
      </div>`).join('');
  }
  renderBranchList();

  window.branchDemo_create = function() {
    const name = document.getElementById('br-name').value.trim() || 'feature';
    if (branches.includes(name)) { addLine(t1, `<span class="te">fatal: branch '${name}' already exists</span>`); return; }
    branches.push(name);
    renderBranchList();
    addLine(t1, `<span class="p branch"></span> <span class="tc">git branch</span> <span class="ta">${name}</span>`);
    setTimeout(() => addLine(t1, `<span class="ts">Branch '${name}' created at ${bCommits[currentBranch]?.[0] || 'HEAD'}</span>`), 300);
  };
  window.branchDemo_switch = function() {
    const name = document.getElementById('br-name').value.trim() || 'feature';
    if (!branches.includes(name)) { addLine(t1, `<span class="te">error: pathspec '${name}' did not match any branch</span>`); return; }
    currentBranch = name;
    document.getElementById('br-title').textContent = `bash — (${name})`;
    renderBranchList();
    addLine(t1, `<span class="p branch"></span> <span class="tc">git switch</span> <span class="ta">${name}</span>`);
    setTimeout(() => addLine(t1, `<span class="ts">Switched to branch '${name}'</span>`), 300);
  };
  window.branchDemo_delete = function() {
    const name = document.getElementById('br-name').value.trim() || 'feature';
    if (name === 'main') { addLine(t1, `<span class="te">error: Cannot delete the branch you're on</span>`); return; }
    if (!branches.includes(name)) { addLine(t1, `<span class="te">error: branch '${name}' not found</span>`); return; }
    if (name === currentBranch) { addLine(t1, `<span class="te">error: switch to another branch first</span>`); return; }
    branches = branches.filter(b => b !== name);
    renderBranchList();
    addLine(t1, `<span class="p branch"></span> <span class="tc">git branch</span> <span class="ta">-d ${name}</span>`);
    setTimeout(() => addLine(t1, `<span class="ts">Deleted branch ${name}</span>`), 300);
  };
  window.branchDemo_reset = function() {
    branches = ['main']; currentBranch = 'main';
    renderBranchList();
    clearTerm(t1);
    document.getElementById('br-title').textContent = 'bash — (main)';
  };
}

/* ---- 8: CHECKOUT ---- */
function renderCheckout() {
  const t1 = 'co_t1';
  return `
  <div class="lesson-header">
    <div class="lesson-title">git checkout & git switch</div>
    <div class="lesson-desc">Move between branches or restore files to a previous state.</div>
  </div>

  <div class="concept">
    <div class="concept-title">Modern vs Old Syntax</div>
    <p>Git 2.23 split the old <code>git checkout</code> into two focused commands: <code>git switch</code> for branches and <code>git restore</code> for files. You'll see both in the wild.</p>
  </div>

  <div class="visualizer">
    <div class="viz-header">🔄 Switching branches moves HEAD</div>
    <div class="viz-body">
      <div style="display:flex;gap:24px;flex-wrap:wrap;align-items:center;">
        <div style="text-align:center">
          <div style="font-size:10px;color:var(--muted);margin-bottom:12px">BEFORE: on main</div>
          <div class="file-chip fc-st" style="width:120px;justify-content:center">main ← HEAD</div>
          <div style="color:var(--dim);font-size:20px;margin:4px 0">|</div>
          <div class="file-chip fc-rp" style="width:120px;justify-content:center">feature</div>
        </div>
        <div style="color:var(--orange);font-size:24px">→</div>
        <div style="text-align:center">
          <div style="font-size:10px;color:var(--muted);margin-bottom:12px">AFTER: git switch feature</div>
          <div class="file-chip fc-rp" style="width:120px;justify-content:center">main</div>
          <div style="color:var(--dim);font-size:20px;margin:4px 0">|</div>
          <div class="file-chip fc-st" style="width:120px;justify-content:center">feature ← HEAD</div>
        </div>
      </div>
    </div>
  </div>

  <div class="terminal">
    <div class="terminal-bar">
      <span class="tbar-dot r"></span><span class="tbar-dot y"></span><span class="tbar-dot g"></span>
      <span class="tbar-title">common checkout/switch operations</span>
      <button class="tbar-run-btn" onclick="runCheckout('${t1}')">▶ Show Examples</button>
    </div>
    <div class="terminal-body" id="${t1}" style="min-height:80px">
      <div class="tl pre-v"><span class="p branch"></span><span class="cursor"></span></div>
    </div>
  </div>

  <table class="cmd-table">
    <tr><th>Old (checkout)</th><th>New (switch/restore)</th><th>Does</th></tr>
    <tr><td class="cmd-cell">git checkout &lt;branch&gt;</td><td class="cmd-cell">git switch &lt;branch&gt;</td><td class="desc-cell">Switch to branch</td></tr>
    <tr><td class="cmd-cell">git checkout -b &lt;new&gt;</td><td class="cmd-cell">git switch -c &lt;new&gt;</td><td class="desc-cell">Create + switch</td></tr>
    <tr><td class="cmd-cell">git checkout &lt;file&gt;</td><td class="cmd-cell">git restore &lt;file&gt;</td><td class="desc-cell">Discard working dir changes</td></tr>
    <tr><td class="cmd-cell">git checkout &lt;hash&gt;</td><td class="cmd-cell">git switch --detach &lt;hash&gt;</td><td class="desc-cell">Detached HEAD at commit</td></tr>
  </table>

  <div class="info-box warn"><span class="icon">⚠️</span><div><strong>Detached HEAD</strong> means HEAD points directly to a commit, not a branch. You can look around but any commits you make will be lost when you switch branches — unless you create a new branch first.</div></div>`;

  window.runCheckout = async function(id) {
    clearTerm(id);
    await addLine(id, `<span class="p branch"></span> <span class="tc">git switch</span> <span class="ta">feature/login</span>`);
    await addLine(id, `<span class="ts">Switched to branch 'feature/login'</span>`, 400);
    await addLine(id, `<span class="p" style="color:var(--blue)">~/project (feature/login) $</span> <span class="tc">git switch</span> <span class="ta">-c</span> <span class="ta">hotfix/crash</span>`, 700);
    await addLine(id, `<span class="ts">Switched to a new branch 'hotfix/crash'</span>`, 1100);
    await addLine(id, `<span class="p" style="color:var(--red)">~/project (hotfix/crash) $</span> <span class="tc">git restore</span> <span class="ta">index.js</span>`, 1400);
    await addLine(id, `<span class="ts">Restored index.js to last commit</span>`, 1800);
  };
}

/* ---- 9: GIT MERGE ---- */
function renderGitMerge() {
  const t1 = 'merge_t1';
  return `
  <div class="lesson-header">
    <div class="lesson-title">git merge</div>
    <div class="lesson-desc">Combine work from one branch into another. The standard way to integrate completed features.</div>
  </div>

  <div class="visualizer">
    <div class="viz-header">🔀 Fast-Forward vs Three-Way Merge</div>
    <div class="viz-body">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px;">
        <div>
          <div style="font-size:10px;color:var(--green);margin-bottom:12px;letter-spacing:1px">FAST-FORWARD</div>
          <div style="font-size:11px;color:var(--muted);margin-bottom:10px">main hasn't moved — just slide pointer forward:</div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <div class="file-chip fc-rp" style="font-size:10px">A</div>
            <span style="color:var(--dim)">→</span>
            <div class="file-chip fc-rp" style="font-size:10px">B</div>
            <span style="color:var(--dim)">→</span>
            <div class="file-chip fc-st" style="font-size:10px">C ← main & feature</div>
          </div>
        </div>
        <div>
          <div style="font-size:10px;color:var(--blue);margin-bottom:12px;letter-spacing:1px">THREE-WAY MERGE</div>
          <div style="font-size:11px;color:var(--muted);margin-bottom:10px">Both branches diverged — creates a merge commit M:</div>
          <div style="font-size:11px;font-family:var(--mono);color:var(--muted);line-height:2">
            A → B → C (main)<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;↘ D → E (feature)<br>
            <span style="color:var(--green)">→ Merge commit M joins both</span>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div class="terminal">
    <div class="terminal-bar">
      <span class="tbar-dot r"></span><span class="tbar-dot y"></span><span class="tbar-dot g"></span>
      <span class="tbar-title">merging feature into main</span>
      <button class="tbar-run-btn" onclick="runMerge('${t1}')">▶ Simulate Merge</button>
    </div>
    <div class="terminal-body" id="${t1}" style="min-height:80px">
      <div class="tl pre-v"><span class="p branch"></span><span class="cursor"></span></div>
    </div>
  </div>

  <table class="cmd-table">
    <tr><th>Command</th><th>Description</th></tr>
    <tr><td class="cmd-cell">git merge &lt;branch&gt;</td><td class="desc-cell">Merge branch into current branch</td></tr>
    <tr><td class="cmd-cell">git merge --no-ff &lt;branch&gt;</td><td class="desc-cell">Always create a merge commit (no fast-forward)</td></tr>
    <tr><td class="cmd-cell">git merge --squash &lt;branch&gt;</td><td class="desc-cell">Squash all feature commits into one</td></tr>
    <tr><td class="cmd-cell">git merge --abort</td><td class="desc-cell">Abort a merge in progress</td></tr>
  </table>

  <div class="info-box tip"><span class="icon">💡</span><div>Always merge <strong>into</strong> main — switch to main first, then <code>git merge feature-branch</code>.</div></div>`;

  window.runMerge = async function(id) {
    clearTerm(id);
    await addLine(id, `<span class="p branch"></span> <span class="tc">git switch</span> <span class="ta">main</span>`);
    await addLine(id, `<span class="ts">Switched to branch 'main'</span>`, 400);
    await addLine(id, `<span class="p branch"></span> <span class="tc">git merge</span> <span class="ta">feature/login</span>`, 700);
    await sleep(400);
    await addLine(id, `<span class="to">Merge made by the 'ort' strategy.</span>`);
    await addLine(id, `<span class="ts"> index.js | 15 ++++++++</span>`, 200);
    await addLine(id, `<span class="ts"> auth.js  | 42 +++++++++++++</span>`, 400);
    await addLine(id, `<span class="ts"> 2 files changed, 57 insertions(+)</span>`, 600);
    await addLine(id, `<span class="th">[main f9a2b31]</span> <span class="tm">Merge branch 'feature/login'</span>`, 800);
  };
}

/* ---- 10: GIT STASH ---- */
function renderGitStash() {
  const t1 = 'stash_t1';
  let stashStack = [];
  return `
  <div class="lesson-header">
    <div class="lesson-title">git stash</div>
    <div class="lesson-desc">Temporarily save dirty working directory changes without committing them.</div>
  </div>

  <div class="concept">
    <div class="concept-title">The Problem it Solves</div>
    <p>You're halfway through a feature when your boss says "drop everything and fix this bug NOW." You can't commit unfinished code. <code>git stash</code> saves your changes onto a stack so you can switch context cleanly.</p>
  </div>

  <div class="sec-div">Stash Stack Demo</div>
  <div class="ctrl-row">
    <button class="btn btn-orange" onclick="stashDemo_push()">git stash</button>
    <button class="btn btn-green" onclick="stashDemo_pop()">git stash pop</button>
    <button class="btn btn-blue" onclick="stashDemo_list()">git stash list</button>
    <button class="btn btn-gray" onclick="stashDemo_reset()">↺ Reset</button>
  </div>

  <div class="terminal">
    <div class="terminal-bar">
      <span class="tbar-dot r"></span><span class="tbar-dot y"></span><span class="tbar-dot g"></span>
      <span class="tbar-title">git stash operations</span>
    </div>
    <div class="terminal-body" id="${t1}" style="min-height:80px">
      <div class="tl pre-v"><span class="p branch"></span><span class="cursor"></span></div>
    </div>
  </div>

  <div class="visualizer">
    <div class="viz-header">📚 Stash Stack (LIFO)</div>
    <div class="viz-body" id="stash-viz">
      <div style="font-size:12px;color:var(--dim)">Stack is empty</div>
    </div>
  </div>

  <table class="cmd-table">
    <tr><th>Command</th><th>Description</th></tr>
    <tr><td class="cmd-cell">git stash</td><td class="desc-cell">Save working dir changes to stash</td></tr>
    <tr><td class="cmd-cell">git stash push -m "msg"</td><td class="desc-cell">Stash with a label</td></tr>
    <tr><td class="cmd-cell">git stash list</td><td class="desc-cell">Show all stashes</td></tr>
    <tr><td class="cmd-cell">git stash pop</td><td class="desc-cell">Apply latest stash + remove from stack</td></tr>
    <tr><td class="cmd-cell">git stash apply stash@{2}</td><td class="desc-cell">Apply specific stash (keep on stack)</td></tr>
    <tr><td class="cmd-cell">git stash drop stash@{0}</td><td class="desc-cell">Delete a stash</td></tr>
    <tr><td class="cmd-cell">git stash clear</td><td class="desc-cell">Delete ALL stashes</td></tr>
  </table>`;

  const msgs = ['feat: wip login form', 'style: wip dark mode', 'refactor: wip api cleanup'];
  let stashCount = 0;
  function renderStashViz() {
    const el = document.getElementById('stash-viz');
    if (!el) return;
    el.innerHTML = stashStack.length
      ? stashStack.map((s,i) => `<div class="file-chip fc-st" style="margin-bottom:5px">stash@{${i}} — ${s}</div>`).join('')
      : '<div style="font-size:12px;color:var(--dim)">Stack is empty</div>';
  }
  window.stashDemo_push = function() {
    const msg = msgs[stashCount % msgs.length];
    stashStack.unshift(msg);
    stashCount++;
    renderStashViz();
    addLine(t1, `<span class="p branch"></span> <span class="tc">git stash</span>`);
    setTimeout(() => addLine(t1, `<span class="ts">Saved working directory — stash@{0}: ${msg}</span>`), 300);
  };
  window.stashDemo_pop = function() {
    if (!stashStack.length) { addLine(t1, `<span class="te">No stash entries found</span>`); return; }
    const s = stashStack.shift();
    renderStashViz();
    addLine(t1, `<span class="p branch"></span> <span class="tc">git stash</span> <span class="ta">pop</span>`);
    setTimeout(() => addLine(t1, `<span class="ts">Applied stash: ${s}</span>`), 300);
  };
  window.stashDemo_list = function() {
    addLine(t1, `<span class="p branch"></span> <span class="tc">git stash</span> <span class="ta">list</span>`);
    if (!stashStack.length) { setTimeout(() => addLine(t1, `<span class="to">(empty)</span>`), 300); return; }
    stashStack.forEach((s,i) => setTimeout(() => addLine(t1, `<span class="th">stash@{${i}}</span> <span class="to">WIP on main: ${s}</span>`), (i+1)*200));
  };
  window.stashDemo_reset = function() { stashStack = []; stashCount = 0; renderStashViz(); clearTerm(t1); };
}

/* ---- 11: REMOTE ---- */
function renderRemote() {
  const t1 = 'rem_t1';
  return `
  <div class="lesson-header">
    <div class="lesson-title">git remote, push & pull</div>
    <div class="lesson-desc">Connect to GitHub/GitLab and sync your work with the world.</div>
  </div>

  <div class="visualizer">
    <div class="viz-header">🌐 Local ↔ Remote Flow</div>
    <div class="viz-body">
      <div style="display:flex;align-items:center;gap:16px;justify-content:center;flex-wrap:wrap;">
        <div class="zone-box glow-rp" style="text-align:center;min-width:140px;">
          <div class="zone-label zlabel-rp" style="justify-content:center"><span class="zdot" style="background:var(--green)"></span>Local Repo</div>
          <div class="file-chip fc-rp" style="font-size:10px">main branch</div>
          <div class="file-chip fc-rp" style="font-size:10px">feature branch</div>
        </div>
        <div style="text-align:center">
          <div style="color:var(--green);font-size:12px;margin-bottom:4px">git push →</div>
          <div style="color:var(--blue);font-size:12px;margin-top:4px">← git pull</div>
          <div style="color:var(--muted);font-size:10px;margin-top:4px">git fetch</div>
        </div>
        <div class="zone-box glow-st" style="text-align:center;min-width:140px;">
          <div class="zone-label zlabel-st" style="justify-content:center"><span class="zdot" style="background:var(--orange)"></span>Remote (GitHub)</div>
          <div class="file-chip fc-st" style="font-size:10px">origin/main</div>
          <div class="file-chip fc-st" style="font-size:10px">origin/feature</div>
        </div>
      </div>
    </div>
  </div>

  <div class="terminal">
    <div class="terminal-bar">
      <span class="tbar-dot r"></span><span class="tbar-dot y"></span><span class="tbar-dot g"></span>
      <span class="tbar-title">working with remotes</span>
      <button class="tbar-run-btn" onclick="runRemote('${t1}')">▶ Full Flow</button>
    </div>
    <div class="terminal-body" id="${t1}" style="min-height:80px">
      <div class="tl pre-v"><span class="p branch"></span><span class="cursor"></span></div>
    </div>
  </div>

  <table class="cmd-table">
    <tr><th>Command</th><th>Description</th></tr>
    <tr><td class="cmd-cell">git remote add origin &lt;url&gt;</td><td class="desc-cell">Connect local repo to a remote</td></tr>
    <tr><td class="cmd-cell">git remote -v</td><td class="desc-cell">List remotes and their URLs</td></tr>
    <tr><td class="cmd-cell">git push -u origin main</td><td class="desc-cell">Push + set upstream tracking</td></tr>
    <tr><td class="cmd-cell">git push</td><td class="desc-cell">Push current branch (after -u is set)</td></tr>
    <tr><td class="cmd-cell">git pull</td><td class="desc-cell">Fetch + merge remote changes</td></tr>
    <tr><td class="cmd-cell">git fetch</td><td class="desc-cell">Download remote changes (don't merge)</td></tr>
    <tr><td class="cmd-cell">git push --force-with-lease</td><td class="desc-cell">Safe force-push (won't overwrite others' work)</td></tr>
  </table>

  <div class="info-box tip"><span class="icon">💡</span><div><strong>fetch vs pull:</strong> <code>git fetch</code> downloads changes but doesn't touch your working directory. <code>git pull</code> is <code>fetch + merge</code> in one step.</div></div>`;

  window.runRemote = async function(id) {
    clearTerm(id);
    await addLine(id, `<span class="p branch"></span> <span class="tc">git remote add</span> <span class="ta">origin https://github.com/hamza/project.git</span>`);
    await addLine(id, `<span class="p branch"></span> <span class="tc">git push</span> <span class="ta">-u origin main</span>`, 500);
    await sleep(400);
    await addLine(id, `<span class="to">Enumerating objects: 23, done.</span>`);
    await addLine(id, `<span class="to">Counting objects: 100% (23/23), done.</span>`, 200);
    await addLine(id, `<span class="ts">Branch 'main' set up to track 'origin/main'</span>`, 500);
    await addLine(id, `<span class="p branch"></span> <span class="tc">git pull</span>`, 900);
    await sleep(400);
    await addLine(id, `<span class="ts">Already up to date.</span>`);
  };
}

/* ---- 12: REBASE ---- */
function renderGitRebase() {
  const t1 = 'rb_t1';
  return `
  <div class="lesson-header">
    <div class="lesson-title">git rebase</div>
    <div class="lesson-desc">Rewrite your branch's history by replaying commits on a new base commit. Cleaner history, no merge commits.</div>
  </div>

  <div class="concept">
    <div class="concept-title">Rebase vs Merge</div>
    <p>Both integrate changes. <strong>Merge</strong> preserves history with a merge commit. <strong>Rebase</strong> rewrites history to look like your branch always started from the latest main — giving a clean linear history.</p>
  </div>

  <div class="visualizer">
    <div class="viz-header">📐 How Rebase Transforms History</div>
    <div class="viz-body">
      <div style="display:grid;grid-template-columns:1fr 40px 1fr;gap:0;align-items:center;">
        <div>
          <div style="font-size:10px;color:var(--muted);margin-bottom:10px;letter-spacing:1px">BEFORE REBASE</div>
          <div style="font-family:var(--mono);font-size:11px;line-height:2.2;color:var(--muted)">
            main: A → B → C → D<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;↘<br>
            feature:&nbsp;&nbsp;&nbsp;E → F
          </div>
        </div>
        <div style="text-align:center;color:var(--orange);font-size:20px;">→</div>
        <div>
          <div style="font-size:10px;color:var(--green);margin-bottom:10px;letter-spacing:1px">AFTER: git rebase main</div>
          <div style="font-family:var(--mono);font-size:11px;line-height:2.2;color:var(--muted)">
            main: A → B → C → D<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;↘<br>
            feature:&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style="color:var(--green)">E' → F'</span>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div class="terminal">
    <div class="terminal-bar">
      <span class="tbar-dot r"></span><span class="tbar-dot y"></span><span class="tbar-dot g"></span>
      <span class="tbar-title">git rebase demo</span>
      <button class="tbar-run-btn" onclick="runRebase('${t1}')">▶ Run</button>
    </div>
    <div class="terminal-body" id="${t1}" style="min-height:80px">
      <div class="tl pre-v"><span class="p branch"></span><span class="cursor"></span></div>
    </div>
  </div>

  <table class="cmd-table">
    <tr><th>Command</th><th>Description</th></tr>
    <tr><td class="cmd-cell">git rebase main</td><td class="desc-cell">Rebase current branch onto main</td></tr>
    <tr><td class="cmd-cell">git rebase -i HEAD~3</td><td class="desc-cell">Interactive rebase — edit last 3 commits</td></tr>
    <tr><td class="cmd-cell">git rebase --continue</td><td class="desc-cell">Continue after resolving a conflict</td></tr>
    <tr><td class="cmd-cell">git rebase --abort</td><td class="desc-cell">Cancel the rebase entirely</td></tr>
  </table>

  <div class="info-box danger"><span class="icon">🔥</span><div><strong>Golden Rule of Rebase:</strong> Never rebase commits that have been pushed to a shared remote branch. It rewrites history and causes chaos for your teammates. Rebase is for local cleanup only (or personal feature branches).</div></div>

  <div class="sec-div">Interactive Rebase Options</div>
  <table class="cmd-table">
    <tr><th>Option</th><th>Description</th></tr>
    <tr><td class="cmd-cell">pick</td><td class="desc-cell">Keep commit as-is</td></tr>
    <tr><td class="cmd-cell">reword</td><td class="desc-cell">Keep commit, edit message</td></tr>
    <tr><td class="cmd-cell">squash</td><td class="desc-cell">Combine with previous commit</td></tr>
    <tr><td class="cmd-cell">fixup</td><td class="desc-cell">Like squash but discard this message</td></tr>
    <tr><td class="cmd-cell">drop</td><td class="desc-cell">Remove this commit entirely</td></tr>
  </table>`;

  window.runRebase = async function(id) {
    clearTerm(id);
    await addLine(id, `<span class="p branch"></span> <span class="tc">git switch</span> <span class="ta">feature/auth</span>`);
    await addLine(id, `<span class="ts">Switched to branch 'feature/auth'</span>`, 400);
    await addLine(id, `<span class="p branch"></span> <span class="tc">git rebase</span> <span class="ta">main</span>`, 700);
    await sleep(400);
    await addLine(id, `<span class="to">Successfully rebased and updated refs/heads/feature/auth.</span>`);
    await addLine(id, `<span class="ts">Commits replayed on top of main (linear history ✓)</span>`, 400);
  };
}

/* ---- 13: RESET & REVERT ---- */
function renderResetRevert() {
  const t1 = 'rr_t1';
  return `
  <div class="lesson-header">
    <div class="lesson-title">git reset & git revert</div>
    <div class="lesson-desc">Two ways to undo — one rewrites history, one adds a new "undo" commit.</div>
  </div>

  <div class="visualizer">
    <div class="viz-header">⏪ reset vs revert</div>
    <div class="viz-body">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;">
        <div>
          <div style="font-size:10px;color:var(--red);margin-bottom:8px;letter-spacing:1px">git reset — Rewrites History</div>
          <div style="font-family:var(--mono);font-size:11px;color:var(--muted);line-height:2">
            A → B → C → <span style="color:var(--orange)">D</span> (HEAD)<br>
            <span style="color:var(--red)">After reset to B:</span><br>
            A → B (HEAD) <span style="color:var(--dim)">[C, D gone!]</span>
          </div>
        </div>
        <div>
          <div style="font-size:10px;color:var(--green);margin-bottom:8px;letter-spacing:1px">git revert — Adds New Commit</div>
          <div style="font-family:var(--mono);font-size:11px;color:var(--muted);line-height:2">
            A → B → C → D<br>
            <span style="color:var(--green)">After revert D:</span><br>
            A → B → C → D → <span style="color:var(--green)">D' (undo of D)</span>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div class="terminal">
    <div class="terminal-bar">
      <span class="tbar-dot r"></span><span class="tbar-dot y"></span><span class="tbar-dot g"></span>
      <span class="tbar-title">reset modes demo</span>
      <button class="tbar-run-btn" onclick="runReset('${t1}')">▶ Show Modes</button>
    </div>
    <div class="terminal-body" id="${t1}" style="min-height:80px">
      <div class="tl pre-v"><span class="p branch"></span><span class="cursor"></span></div>
    </div>
  </div>

  <div class="sec-div">git reset Modes</div>
  <table class="cmd-table">
    <tr><th>Mode</th><th>Commits</th><th>Staged</th><th>Working Dir</th></tr>
    <tr><td class="cmd-cell">--soft</td><td class="desc-cell">Moved back</td><td style="color:var(--green)">Kept</td><td style="color:var(--green)">Kept</td></tr>
    <tr><td class="cmd-cell">--mixed (default)</td><td class="desc-cell">Moved back</td><td style="color:var(--red)">Unstaged</td><td style="color:var(--green)">Kept</td></tr>
    <tr><td class="cmd-cell">--hard</td><td class="desc-cell">Moved back</td><td style="color:var(--red)">Discarded</td><td style="color:var(--red)">Discarded</td></tr>
  </table>

  <div class="info-box success"><span class="icon">✅</span><div><strong>Use git revert on shared branches.</strong> It's safe because it doesn't rewrite history. Use reset only on local/private branches.</div></div>
  <div class="info-box warn"><span class="icon">⚠️</span><div><code>git reset --hard</code> permanently deletes uncommitted changes. They are gone. Use with extreme caution. (But <code>git reflog</code> can often rescue committed work.)</div></div>

  <table class="cmd-table" style="margin-top:16px">
    <tr><th>Command</th><th>Description</th></tr>
    <tr><td class="cmd-cell">git reset HEAD~1</td><td class="desc-cell">Undo last commit, keep changes staged</td></tr>
    <tr><td class="cmd-cell">git reset --hard HEAD~1</td><td class="desc-cell">Undo last commit + discard changes</td></tr>
    <tr><td class="cmd-cell">git revert &lt;hash&gt;</td><td class="desc-cell">Create new commit that undoes &lt;hash&gt;</td></tr>
    <tr><td class="cmd-cell">git revert HEAD</td><td class="desc-cell">Undo last commit safely</td></tr>
  </table>`;

  window.runReset = async function(id) {
    clearTerm(id);
    await addLine(id, `<span class="p branch"></span> <span class="tc">git reset</span> <span class="ta">--soft HEAD~1</span> <span class="to"># undo commit, keep staged</span>`);
    await addLine(id, `<span class="ts">HEAD is now at b4c32a1 previous commit</span>`, 400);
    await addLine(id, `<span class="p branch"></span> <span class="tc">git reset</span> <span class="ta">--mixed HEAD~1</span> <span class="to"># undo + unstage</span>`, 800);
    await addLine(id, `<span class="ts">Unstaged changes after reset.</span>`, 1200);
    await addLine(id, `<span class="p branch"></span> <span class="tc">git revert</span> <span class="ta">a3f7d2c</span> <span class="to"># safe undo</span>`, 1600);
    await addLine(id, `<span class="ts">[main f1c2d3e] Revert "feat: add login"</span>`, 2100);
  };
}

/* ---- 14: CHERRY-PICK ---- */
function renderCherryPick() {
  const t1 = 'cp_t1';
  return `
  <div class="lesson-header">
    <div class="lesson-title">git cherry-pick</div>
    <div class="lesson-desc">Apply the exact changes from a specific commit onto your current branch — without merging the whole branch.</div>
  </div>

  <div class="visualizer">
    <div class="viz-header">🍒 Cherry-Picking a Commit</div>
    <div class="viz-body">
      <div style="font-family:var(--mono);font-size:12px;line-height:2.5;color:var(--muted)">
        main: &nbsp;&nbsp;A → B → C &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:var(--green)">C'</span><br>
        hotfix: &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;↘ D → <span style="color:var(--orange)">E</span> → F<br>
        <span style="color:var(--blue);font-size:11px">git checkout main && git cherry-pick E → copies E as C' onto main</span>
      </div>
    </div>
  </div>

  <div class="cmd-syntax"><span class="syn-git">git</span> <span class="syn-cmd">cherry-pick</span> <span class="syn-arg">&lt;commit-hash&gt;</span></div>

  <div class="terminal">
    <div class="terminal-bar">
      <span class="tbar-dot r"></span><span class="tbar-dot y"></span><span class="tbar-dot g"></span>
      <span class="tbar-title">cherry-pick demo</span>
      <button class="tbar-run-btn" onclick="runCP('${t1}')">▶ Run</button>
    </div>
    <div class="terminal-body" id="${t1}" style="min-height:80px">
      <div class="tl pre-v"><span class="p branch"></span><span class="cursor"></span></div>
    </div>
  </div>

  <table class="cmd-table">
    <tr><th>Command</th><th>Description</th></tr>
    <tr><td class="cmd-cell">git cherry-pick &lt;hash&gt;</td><td class="desc-cell">Apply one commit to current branch</td></tr>
    <tr><td class="cmd-cell">git cherry-pick A..B</td><td class="desc-cell">Apply a range of commits</td></tr>
    <tr><td class="cmd-cell">git cherry-pick -n &lt;hash&gt;</td><td class="desc-cell">Apply changes but don't auto-commit</td></tr>
    <tr><td class="cmd-cell">git cherry-pick --abort</td><td class="desc-cell">Cancel if conflicts arise</td></tr>
  </table>

  <div class="info-box tip"><span class="icon">💡</span><div>Great for backporting a bug fix from main to an older release branch without bringing in all the other changes.</div></div>`;

  window.runCP = async function(id) {
    clearTerm(id);
    await addLine(id, `<span class="p branch"></span> <span class="tc">git log</span> <span class="ta">hotfix --oneline</span>`);
    await addLine(id, `<span class="th">e3f1a2b</span> <span class="tm">fix: critical XSS vulnerability</span>`, 300);
    await addLine(id, `<span class="th">d9c2b1a</span> <span class="to">feat: add rate limiting</span>`, 400);
    await addLine(id, `<span class="p branch"></span> <span class="tc">git cherry-pick</span> <span class="ta">e3f1a2b</span>`, 700);
    await sleep(400);
    await addLine(id, `<span class="th">[main f7a3c12]</span> <span class="ts">fix: critical XSS vulnerability</span>`);
    await addLine(id, `<span class="to"> 1 file changed, 3 insertions(+), 1 deletion(-)</span>`, 300);
  };
}

/* ---- 15: GIT TAG ---- */
function renderGitTag() {
  const t1 = 'tag_t1';
  return `
  <div class="lesson-header">
    <div class="lesson-title">git tag</div>
    <div class="lesson-desc">Mark important commits as releases or milestones. Tags are permanent labels like v1.0.0.</div>
  </div>

  <div class="visualizer">
    <div class="viz-header">🏷️ Tags on the commit graph</div>
    <div class="viz-body">
      <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;">
        <div class="commit-node">
          <div class="cn-dot-wrap"><div class="cn-dot"></div><div class="cn-line"></div></div>
          <div class="cn-text"><div class="cn-hash">f5a21b7</div><div class="cn-msg">initial commit</div></div>
        </div>
        <div class="commit-node">
          <div class="cn-dot-wrap"><div class="cn-dot"></div><div class="cn-line"></div></div>
          <div class="cn-text">
            <div class="cn-hash">c8d31a0</div>
            <div class="cn-msg">feat: user system</div>
            <div style="display:inline-block;background:rgba(88,166,255,0.1);border:1px solid rgba(88,166,255,0.3);color:var(--blue);font-size:9px;padding:1px 7px;border-radius:10px;margin-top:3px">🏷 v1.0.0</div>
          </div>
        </div>
        <div class="commit-node">
          <div class="cn-dot-wrap"><div class="cn-dot"></div></div>
          <div class="cn-text">
            <div class="cn-hash">a3f7d2c</div>
            <div class="cn-msg">feat: add payments</div>
            <div style="display:inline-block;background:rgba(188,140,255,0.1);border:1px solid rgba(188,140,255,0.3);color:var(--purple);font-size:9px;padding:1px 7px;border-radius:10px;margin-top:3px">🏷 v2.0.0 ← HEAD</div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div class="terminal">
    <div class="terminal-bar">
      <span class="tbar-dot r"></span><span class="tbar-dot y"></span><span class="tbar-dot g"></span>
      <span class="tbar-title">tagging a release</span>
      <button class="tbar-run-btn" onclick="runTag('${t1}')">▶ Run</button>
    </div>
    <div class="terminal-body" id="${t1}" style="min-height:80px">
      <div class="tl pre-v"><span class="p branch"></span><span class="cursor"></span></div>
    </div>
  </div>

  <table class="cmd-table">
    <tr><th>Command</th><th>Description</th></tr>
    <tr><td class="cmd-cell">git tag v1.0.0</td><td class="desc-cell">Lightweight tag (just a pointer)</td></tr>
    <tr><td class="cmd-cell">git tag -a v1.0.0 -m "Release"</td><td class="desc-cell">Annotated tag (with metadata)</td></tr>
    <tr><td class="cmd-cell">git tag</td><td class="desc-cell">List all tags</td></tr>
    <tr><td class="cmd-cell">git push origin v1.0.0</td><td class="desc-cell">Push a tag to remote</td></tr>
    <tr><td class="cmd-cell">git push origin --tags</td><td class="desc-cell">Push all tags</td></tr>
    <tr><td class="cmd-cell">git tag -d v1.0.0</td><td class="desc-cell">Delete a local tag</td></tr>
  </table>`;

  window.runTag = async function(id) {
    clearTerm(id);
    await addLine(id, `<span class="p branch"></span> <span class="tc">git tag</span> <span class="ta">-a v2.0.0</span> <span class="ta">-m</span> <span class="tm">"Release version 2.0.0"</span>`);
    await addLine(id, `<span class="ts">Tag 'v2.0.0' created</span>`, 400);
    await addLine(id, `<span class="p branch"></span> <span class="tc">git tag</span>`, 700);
    await addLine(id, `<span class="to">v1.0.0</span>`, 1000);
    await addLine(id, `<span class="ts">v2.0.0</span>`, 1100);
    await addLine(id, `<span class="p branch"></span> <span class="tc">git push origin</span> <span class="ta">--tags</span>`, 1400);
    await addLine(id, `<span class="ts">* [new tag] v2.0.0 → v2.0.0</span>`, 1900);
  };
}

/* ---- 16: CONFLICTS ---- */
function renderConflicts() {
  const t1 = 'conf_t1';
  return `
  <div class="lesson-header">
    <div class="lesson-title">Merge Conflicts</div>
    <div class="lesson-desc">When Git can't auto-merge — understand conflict markers and resolve them confidently.</div>
  </div>

  <div class="concept">
    <div class="concept-title">When do conflicts happen?</div>
    <p>A conflict occurs when two branches change the <strong>same line</strong> of the same file differently, or when one branch deletes a file the other branch modified. Git can't decide which version is right — so it asks you.</p>
  </div>

  <div class="visualizer">
    <div class="viz-header">⚔️ Conflict Markers Explained</div>
    <div class="viz-body">
      <div style="background:#060910;border-radius:6px;padding:16px;font-size:12px;line-height:2;font-family:var(--mono)">
        <div><span style="color:var(--blue)">function greet() {</span></div>
        <div><span style="color:var(--red)"><<<<<<< HEAD (your branch)</span></div>
        <div>&nbsp;&nbsp;<span style="color:var(--green)">return "Hello, World!";</span></div>
        <div><span style="color:var(--yellow)">=======</span></div>
        <div>&nbsp;&nbsp;<span style="color:var(--orange)">return "Hi there!";</span></div>
        <div><span style="color:var(--red)">>>>>>>> feature/greeting (incoming)</span></div>
        <div><span style="color:var(--blue)">}</span></div>
      </div>
      <div style="margin-top:12px;display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;font-size:11px;">
        <div class="info-box" style="background:rgba(63,185,80,0.06);border-color:rgba(63,185,80,0.2);color:var(--green);margin:0;padding:10px"><strong>Top half</strong><br>Your changes (HEAD)</div>
        <div class="info-box" style="background:rgba(227,179,65,0.06);border-color:rgba(227,179,65,0.2);color:var(--yellow);margin:0;padding:10px"><strong>======= divider</strong><br>Separates both sides</div>
        <div class="info-box" style="background:rgba(240,136,62,0.06);border-color:rgba(240,136,62,0.2);color:var(--orange);margin:0;padding:10px"><strong>Bottom half</strong><br>Incoming changes</div>
      </div>
    </div>
  </div>

  <div class="terminal">
    <div class="terminal-bar">
      <span class="tbar-dot r"></span><span class="tbar-dot y"></span><span class="tbar-dot g"></span>
      <span class="tbar-title">resolving a conflict</span>
      <button class="tbar-run-btn" onclick="runConflict('${t1}')">▶ Show Resolution Flow</button>
    </div>
    <div class="terminal-body" id="${t1}" style="min-height:80px">
      <div class="tl pre-v"><span class="p branch"></span><span class="cursor"></span></div>
    </div>
  </div>

  <div class="sec-div">Resolution Steps</div>
  <div style="display:flex;flex-direction:column;gap:10px;">
    <div class="info-box tip"><span class="icon">1️⃣</span><div>Run <code>git merge feature-branch</code> — it reports conflicts</div></div>
    <div class="info-box tip"><span class="icon">2️⃣</span><div>Open the conflicted files and choose which code to keep (delete the conflict markers)</div></div>
    <div class="info-box tip"><span class="icon">3️⃣</span><div>Run <code>git add &lt;file&gt;</code> to mark as resolved</div></div>
    <div class="info-box tip"><span class="icon">4️⃣</span><div>Run <code>git commit</code> to complete the merge</div></div>
  </div>`;

  window.runConflict = async function(id) {
    clearTerm(id);
    await addLine(id, `<span class="p branch"></span> <span class="tc">git merge</span> <span class="ta">feature/greeting</span>`);
    await sleep(400);
    await addLine(id, `<span class="te">CONFLICT (content): Merge conflict in greeting.js</span>`);
    await addLine(id, `<span class="te">Automatic merge failed; fix conflicts and then commit.</span>`, 300);
    await addLine(id, `<span class="to"># ... you open the file and resolve it ...</span>`, 800);
    await addLine(id, `<span class="p branch"></span> <span class="tc">git add</span> <span class="ta">greeting.js</span>`, 1300);
    await addLine(id, `<span class="p branch"></span> <span class="tc">git commit</span>`, 1700);
    await addLine(id, `<span class="th">[main c2a1b30]</span> <span class="ts">Merge branch 'feature/greeting' (conflict resolved)</span>`, 2100);
  };
}

/* ---- 17: BISECT ---- */
function renderGitBisect() {
  const t1 = 'bis_t1';
  return `
  <div class="lesson-header">
    <div class="lesson-title">git bisect</div>
    <div class="lesson-desc">Binary search through your commit history to find exactly which commit introduced a bug.</div>
  </div>

  <div class="concept">
    <div class="concept-title">The Superpower</div>
    <p>If you have 1000 commits and a bug somewhere, bisect finds the culprit in just <strong>10 steps</strong> (log₂1000 ≈ 10). You tell Git "this commit is good" and "this one is bad" and it navigates you to the exact problem commit.</p>
  </div>

  <div class="terminal">
    <div class="terminal-bar">
      <span class="tbar-dot r"></span><span class="tbar-dot y"></span><span class="tbar-dot g"></span>
      <span class="tbar-title">git bisect session</span>
      <button class="tbar-run-btn" onclick="runBisect('${t1}')">▶ Run Session</button>
    </div>
    <div class="terminal-body" id="${t1}" style="min-height:80px">
      <div class="tl pre-v"><span class="p branch"></span><span class="cursor"></span></div>
    </div>
  </div>

  <table class="cmd-table">
    <tr><th>Command</th><th>Description</th></tr>
    <tr><td class="cmd-cell">git bisect start</td><td class="desc-cell">Begin a bisect session</td></tr>
    <tr><td class="cmd-cell">git bisect bad</td><td class="desc-cell">Mark current commit as bad (has bug)</td></tr>
    <tr><td class="cmd-cell">git bisect good &lt;hash&gt;</td><td class="desc-cell">Mark a commit as good (no bug)</td></tr>
    <tr><td class="cmd-cell">git bisect good/bad</td><td class="desc-cell">After testing each checkout Git offers</td></tr>
    <tr><td class="cmd-cell">git bisect reset</td><td class="desc-cell">End bisect, return to HEAD</td></tr>
    <tr><td class="cmd-cell">git bisect run &lt;script&gt;</td><td class="desc-cell">Automate with a test script</td></tr>
  </table>`;

  window.runBisect = async function(id) {
    clearTerm(id);
    await addLine(id, `<span class="p branch"></span> <span class="tc">git bisect</span> <span class="ta">start</span>`);
    await addLine(id, `<span class="p branch"></span> <span class="tc">git bisect</span> <span class="ta">bad</span> <span class="to"># current commit is broken</span>`, 400);
    await addLine(id, `<span class="p branch"></span> <span class="tc">git bisect</span> <span class="ta">good v1.8.0</span> <span class="to"># v1.8.0 worked fine</span>`, 800);
    await addLine(id, `<span class="ts">Bisecting: 127 revisions left to test (roughly 7 steps)</span>`, 1200);
    await addLine(id, `<span class="th">[a4f2c1b]</span> <span class="to">refactor: update auth module</span>`, 1500);
    await addLine(id, `<span class="p branch"></span> <span class="tc">git bisect</span> <span class="ta">bad</span> <span class="to"># still broken</span>`, 2000);
    await addLine(id, `<span class="ts">Bisecting: 63 revisions left (roughly 6 steps)</span>`, 2400);
    await addLine(id, `<span class="p branch"></span> <span class="tc">git bisect</span> <span class="ta">good</span> <span class="to"># this one is fine!</span>`, 2900);
    await addLine(id, `<span class="te">b7d3a9c is the first bad commit</span>`, 3400);
    await addLine(id, `<span class="ts">Found it in 6 steps out of 200 commits!</span>`, 3800);
  };
}

/* ---- 18: REFLOG ---- */
function renderGitReflog() {
  const t1 = 'ref_t1';
  return `
  <div class="lesson-header">
    <div class="lesson-title">git reflog</div>
    <div class="lesson-desc">The ultimate safety net. Reflog records every position HEAD has ever been at — even after resets.</div>
  </div>

  <div class="concept">
    <div class="concept-title">You can't lose committed work</div>
    <p>Did you <code>git reset --hard</code> and lose commits? Did you delete a branch? <code>git reflog</code> shows the complete log of where HEAD has been — kept for 90 days by default. You can recover almost anything.</p>
  </div>

  <div class="terminal">
    <div class="terminal-bar">
      <span class="tbar-dot r"></span><span class="tbar-dot y"></span><span class="tbar-dot g"></span>
      <span class="tbar-title">recovering a lost commit</span>
      <button class="tbar-run-btn" onclick="runReflog('${t1}')">▶ Recovery Demo</button>
    </div>
    <div class="terminal-body" id="${t1}" style="min-height:80px">
      <div class="tl pre-v"><span class="p branch"></span><span class="cursor"></span></div>
    </div>
  </div>

  <table class="cmd-table">
    <tr><th>Command</th><th>Description</th></tr>
    <tr><td class="cmd-cell">git reflog</td><td class="desc-cell">Show all HEAD movements</td></tr>
    <tr><td class="cmd-cell">git reflog --all</td><td class="desc-cell">Show reflog for all refs/branches</td></tr>
    <tr><td class="cmd-cell">git checkout &lt;hash&gt;</td><td class="desc-cell">Go to a rescued commit</td></tr>
    <tr><td class="cmd-cell">git branch rescue &lt;hash&gt;</td><td class="desc-cell">Create a branch from a lost commit</td></tr>
  </table>

  <div class="info-box success"><span class="icon">🛡️</span><div>The reflog is <strong>local only</strong> — it's not pushed to remotes. It's your personal time machine for the past 90 days of work on this machine.</div></div>`;

  window.runReflog = async function(id) {
    clearTerm(id);
    await addLine(id, `<span class="p branch"></span> <span class="tc">git reset</span> <span class="ta">--hard HEAD~3</span> <span class="to"># oops, lost 3 commits!</span>`);
    await addLine(id, `<span class="te">HEAD is now at f5a21b7</span>`, 400);
    await addLine(id, `<span class="p branch"></span> <span class="tc">git reflog</span>`, 800);
    await sleep(300);
    await addLine(id, `<span class="th">a3f7d2c HEAD@{0}:</span> <span class="to">reset: moving to HEAD~3</span>`);
    await addLine(id, `<span class="th">9b2e14f HEAD@{1}:</span> <span class="ts">commit: feat: add payments</span>`, 200);
    await addLine(id, `<span class="th">c8d31a0 HEAD@{2}:</span> <span class="ts">commit: feat: add auth</span>`, 400);
    await addLine(id, `<span class="th">b7c19f2 HEAD@{3}:</span> <span class="ts">commit: feat: add dashboard</span>`, 600);
    await addLine(id, `<span class="p branch"></span> <span class="tc">git branch</span> <span class="ta">rescued b7c19f2</span>`, 1000);
    await addLine(id, `<span class="ts">Branch 'rescued' created — your commits are saved! ✓</span>`, 1400);
  };
}

/* ---- 19: WORKFLOWS ---- */
function renderWorkflows() {
  return `
  <div class="lesson-header">
    <div class="lesson-title">Git Workflows</div>
    <div class="lesson-desc">Real teams use structured branching strategies. Here are the three most popular ones.</div>
  </div>

  <div class="sec-div">1. GitHub Flow (Simple & Fast)</div>
  <div class="visualizer">
    <div class="viz-header">⚡ GitHub Flow — Best for continuous deployment</div>
    <div class="viz-body">
      <div style="font-family:var(--mono);font-size:11px;line-height:2.5;color:var(--muted)">
        <span style="color:var(--green)">main</span>: ●───────────────────────────────────●<br>
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;↘ feature → Pull Request → review → merge ↗
      </div>
      <div style="margin-top:12px;font-size:11px;color:var(--muted)">Rules: main is always deployable. All work in short-lived feature branches. Always merge via Pull Request.</div>
    </div>
  </div>

  <div class="sec-div">2. GitFlow (Structured Releases)</div>
  <div class="visualizer">
    <div class="viz-header">🌿 GitFlow — Best for versioned software</div>
    <div class="viz-body">
      <div style="display:flex;flex-direction:column;gap:6px;font-family:var(--mono);font-size:11px;line-height:2;">
        <div><span style="color:var(--green);width:100px;display:inline-block">main</span> <span style="color:var(--muted)">● ─────────────────────── ● (tagged releases)</span></div>
        <div><span style="color:var(--blue);width:100px;display:inline-block">develop</span> <span style="color:var(--muted)">● ── ● ── ● ── ● ── ● (integration)</span></div>
        <div><span style="color:var(--orange);width:100px;display:inline-block">feature/*</span> <span style="color:var(--muted)">↗ ── ↘ branches off develop</span></div>
        <div><span style="color:var(--red);width:100px;display:inline-block">hotfix/*</span> <span style="color:var(--muted)">↗ from main, merge to main+develop</span></div>
        <div><span style="color:var(--purple);width:100px;display:inline-block">release/*</span> <span style="color:var(--muted)">↗ from develop, merge to main+develop</span></div>
      </div>
    </div>
  </div>

  <div class="sec-div">3. Trunk-Based Development</div>
  <div class="visualizer">
    <div class="viz-header">🚀 Trunk-Based — Best for large teams, CI/CD</div>
    <div class="viz-body">
      <div style="font-size:12px;color:var(--muted);line-height:1.8;">
        Everyone commits to <span style="color:var(--green)">main (trunk)</span> frequently (multiple times per day). Feature flags hide unfinished work. Very short-lived branches (< 1 day). Strong CI prevents breaking the trunk.
      </div>
    </div>
  </div>

  <div class="sec-div">Complete Command Cheatsheet</div>
  <table class="cmd-table">
    <tr><th>Category</th><th>Command</th><th>Description</th></tr>
    <tr><td style="color:var(--beginner)">Setup</td><td class="cmd-cell">git init / clone</td><td class="desc-cell">Start a repo</td></tr>
    <tr><td style="color:var(--beginner)">Basic</td><td class="cmd-cell">git add / commit / status / log</td><td class="desc-cell">Daily workflow</td></tr>
    <tr><td style="color:var(--intermediate)">Branching</td><td class="cmd-cell">git branch / switch / merge</td><td class="desc-cell">Parallel work</td></tr>
    <tr><td style="color:var(--intermediate)">Remote</td><td class="cmd-cell">git push / pull / fetch</td><td class="desc-cell">Team sync</td></tr>
    <tr><td style="color:var(--advanced)">Undo</td><td class="cmd-cell">git reset / revert / restore</td><td class="desc-cell">Fix mistakes</td></tr>
    <tr><td style="color:var(--advanced)">Rewrite</td><td class="cmd-cell">git rebase -i / cherry-pick</td><td class="desc-cell">Clean history</td></tr>
    <tr><td style="color:var(--master)">Debug</td><td class="cmd-cell">git bisect / blame / reflog</td><td class="desc-cell">Find problems</td></tr>
  </table>

  <div class="info-box success"><span class="icon">🎉</span><div><strong>You've completed Git Mastery!</strong> You now know every essential Git concept from init to advanced workflows. The best way to solidify this: use Git every day on real projects. Happy committing!</div></div>`;
}

/* ---- INIT & CLONE terminal functions ---- */
window.runInit = async function(id) {
  clearTerm(id);
  await addLine(id, `<span class="p"></span> <span class="tc">mkdir</span> <span class="ta">my-project</span> && <span class="tc">cd</span> <span class="ta">my-project</span>`);
  await addLine(id, `<span class="p"></span> <span class="tc">git init</span>`, 400);
  await sleep(400);
  await addLine(id, `<span class="ts">Initialized empty Git repository in ~/my-project/.git/</span>`);
  await addLine(id, `<span class="p branch"></span> <span class="to"># .git/ directory created — repo is ready!</span>`, 500);
};

window.runClone = async function(id) {
  clearTerm(id);
  await addLine(id, `<span class="p"></span> <span class="tc">git clone</span> <span class="ta">https://github.com/user/repo.git</span>`);
  await sleep(400);
  await addLine(id, `<span class="to">Cloning into 'repo'...</span>`);
  await addLine(id, `<span class="to">remote: Enumerating objects: 142, done.</span>`, 300);
  await addLine(id, `<span class="to">remote: Counting objects: 100% (142/142), done.</span>`, 600);
  await addLine(id, `<span class="ts">Receiving objects: 100% (142/142), 2.4 MiB | 8.1 MiB/s, done.</span>`, 900);
  await addLine(id, `<span class="ts">Branch 'main' set up to track 'origin/main'</span>`, 1200);
};

// ================================================================
// BOOT
// ================================================================
buildSidebar();
