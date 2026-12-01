<script>
// â”€â”€ Error safety net â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
window.onerror = function(msg, src, line) {
  document.getElementById('content').innerHTML =
    '<div style="padding:2rem;font-family:sans-serif">' +
    '<h2 style="color:#dc2626">JavaScript Error</h2>' +
    '<p>' + msg + '</p><p style="color:#64748b">Line ' + line + '</p>' +
    '</div>';
};

// â”€â”€ Helpers â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
var _codes = {};
var currentLessonId = '';

function syntaxHL(esc, lang) {
  var l = (lang || '').toLowerCase();
  if (l === 'bash' || l === 'shell') {
    esc = esc.replace(/(^|\n)([ \t]*#[^\n]*)/g, '$1<span class="sy-cmt">$2</span>');
    esc = esc.replace(/(^|\n)(&gt; [^\n]*)/g, '$1<span class="sy-pmt">$2</span>');
  }
  if (l === 'diff') {
    esc = esc.replace(/(^|\n)(\+[^\n]+)/g, '$1<span class="sy-add">$2</span>');
    esc = esc.replace(/(^|\n)(-[^\n]+)/g, '$1<span class="sy-del">$2</span>');
  }
  if (l === 'json') {
    esc = esc.replace(/("(?:[^"\\]|\\.)*")(\s*:)/g, '<span class="sy-key">$1</span>$2');
  }
  if (l === 'markdown') {
    esc = esc.replace(/(^|\n)(#{1,3} [^\n]*)/g, '$1<span class="sy-hd">$2</span>');
    esc = esc.replace(/(`[^`\n]+`)/g, '<span class="sy-str">$1</span>');
  }
  return esc;
}

function cb(lang, code, title) {
  var id = 'c' + Math.random().toString(36).slice(2);
  _codes[id] = code;
  var esc = code.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  esc = syntaxHL(esc, lang);
  return '<div class="cb"><div class="cb-hdr"><span>' + (title || lang) + '</span>' +
    '<button class="cpbtn" onclick="cpCode(\'' + id + '\',this)">Copy</button></div>' +
    '<pre>' + esc + '</pre></div>';
}

function cpCode(id, btn) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(_codes[id] || '').then(function() {
      btn.textContent = 'Copied!'; btn.classList.add('copied');
      setTimeout(function(){ btn.textContent = 'Copy'; btn.classList.remove('copied'); }, 2000);
    });
  }
}

function cal(type, title, body) {
  var icons = {info:'&#8505;&#65039;', warn:'&#9888;&#65039;', ok:'&#9989;', err:'&#10060;'};
  return '<div class="cal ' + type + '"><div class="cal-t">' + (icons[type]||'') + ' ' + title + '</div>' + body + '</div>';
}

function expd(label, body, ico) {
  ico = ico || '&#128161;';
  return '<details class="expd"><summary>' + ico + ' ' + label + '</summary>' +
    '<div class="expd-cnt">' + body + '</div></details>';
}

function exbox(steps, title) {
  title = title || 'Exercise';
  var shtml = steps.map(function(s){ return '<div class="ex-s">' + s + '</div>'; }).join('');
  return '<div class="exbox"><div class="ex-t">&#129514; ' + title + '</div>' + shtml + '</div>';
}

function quizBlock(qs) {
  var html = '<div class="quiz"><div class="quiz-t">&#129504; Knowledge Check</div>';
  qs.forEach(function(q, qi) {
    html += '<div class="q-item" data-qi="' + qi + '"><p>' + (qi+1) + '. ' + q.q + '</p><div class="q-opts">';
    q.opts.forEach(function(o, oi) {
      html += '<div class="q-opt" data-iscorrect="' + (q.ans===oi) + '" onclick="ansQ(this,' + (q.ans===oi) + ')">' + o + '</div>';
    });
    var expText = q.exp ? q.exp : ('The correct answer is: <strong>' + q.opts[q.ans] + '</strong>');
    html += '</div><div class="q-exp">&#128161; ' + expText + '</div></div>';
  });
  return html + '</div>';
}

function ansQ(el, correct) {
  var opts = el.parentElement.querySelectorAll('.q-opt');
  opts.forEach(function(o){ o.classList.add('disabled'); });
  el.classList.add(correct ? 'correct' : 'wrong');
  if (!correct) {
    var correctOpt = el.parentElement.querySelector('[data-iscorrect="true"]');
    if (correctOpt) {
      correctOpt.classList.add('correct');
      showCorrectAnswer(correctOpt.textContent.trim());
    }
  }
  var qItem = el.closest('.q-item');
  if (qItem) {
    var expEl = qItem.querySelector('.q-exp');
    if (expEl) expEl.classList.add('show');
    if (currentLessonId) {
      var qi = qItem.dataset.qi;
      var qs = JSON.parse(localStorage.getItem('cc-quiz') || '{}');
      if (!qs[currentLessonId]) qs[currentLessonId] = {};
      qs[currentLessonId][qi] = { cidx: Array.from(opts).indexOf(el), ok: correct };
      localStorage.setItem('cc-quiz', JSON.stringify(qs));
    }
  }
}

function showCorrectAnswer(text) {
  var old = document.getElementById('cans-hint');
  if (old) old.remove();
  var el = document.createElement('div');
  el.id = 'cans-hint';
  el.className = 'cans-hint';
  el.innerHTML = '<b>&#9989; Correct Answer</b>' + text;
  document.body.appendChild(el);
  setTimeout(function() {
    el.style.opacity = '0'; el.style.transition = 'opacity .4s';
    setTimeout(function(){ el.remove(); }, 400);
  }, 5000);
}

function tbl(headers, rows) {
  var html = '<table><thead><tr>' + headers.map(function(h){ return '<th>' + h + '</th>'; }).join('') + '</tr></thead><tbody>';
  rows.forEach(function(r){ html += '<tr>' + r.map(function(c){ return '<td>' + c + '</td>'; }).join('') + '</tr>'; });
  return html + '</tbody></table>';
}

// â”€â”€ Progress â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
var progress = JSON.parse(localStorage.getItem('cc-prog') || '{}');
var milestones = JSON.parse(localStorage.getItem('cc-ms') || '{}');

function saveProgress(){ localStorage.setItem('cc-prog', JSON.stringify(progress)); }
function saveMilestones(){ localStorage.setItem('cc-ms', JSON.stringify(milestones)); }

function markDone(lessonId) {
  progress[lessonId] = true; saveProgress(); updateProgressUI();
  toast('Lesson marked complete!');
}

function totalLessons(){ return MODULES.reduce(function(a,m){ return a+m.lessons.length; }, 0); }
function completedLessons(){ return Object.values(progress).filter(Boolean).length; }

function updateProgressUI() {
  var pct = totalLessons() ? Math.round(completedLessons()/totalLessons()*100) : 0;
  document.getElementById('hdrPct').textContent = pct + '%';
  document.querySelectorAll('[data-lid]').forEach(function(el) {
    var lchk = el.querySelector('.lchk');
    if (lchk) lchk.classList.toggle('done', !!progress[el.dataset.lid]);
  });
  MODULES.forEach(function(m) {
    var done = m.lessons.filter(function(l){ return progress[l.id]; }).length;
    var fill = document.getElementById('pf-'+m.id);
    var lbl  = document.getElementById('plbl-'+m.id);
    if (fill) fill.style.width = (done/m.lessons.length*100) + '%';
    if (lbl)  lbl.textContent  = done + '/' + m.lessons.length;
  });
}

// â”€â”€ Toast â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function toast(msg) {
  var tc = document.getElementById('tc');
  var t = document.createElement('div');
  t.className = 'toast'; t.textContent = '&#9989; ' + msg; t.innerHTML = '&#9989; ' + msg;
  tc.appendChild(t);
  setTimeout(function(){ t.style.opacity='0'; t.style.transition='opacity .3s'; setTimeout(function(){ t.remove(); },300); }, 2200);
}

// â”€â”€ Modals â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function openModal(id){ document.getElementById(id).classList.add('open'); }
function closeModal(id){ document.getElementById(id).classList.remove('open'); }

// â”€â”€ Theme â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function toggleTheme() {
  var d = document.documentElement;
  var dark = d.dataset.theme === 'dark';
  d.dataset.theme = dark ? 'light' : 'dark';
  document.getElementById('thBtn').innerHTML = dark ? '&#127769;' : '&#9728;&#65039;';
  localStorage.setItem('cc-theme', dark ? 'light' : 'dark');
}
(function(){
  var t = localStorage.getItem('cc-theme');
  if (!t && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) t = 'dark';
  if (t) { document.documentElement.dataset.theme = t; if (t==='dark') document.getElementById('thBtn').innerHTML='&#9728;&#65039;'; }
})();

// â”€â”€ Sidebar â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function buildSidebar() {
  var sb = document.getElementById('sidebar');
  var html = '';
  MODULES.forEach(function(m) {
    var done  = m.lessons.filter(function(l){ return progress[l.id]; }).length;
    var total = m.lessons.length;
    html += '<div>';
    html += '<button class="sb-mod-btn" onclick="togMod(this)">' + m.icon + ' ' + m.title + ' <span style="margin-left:auto;font-size:.65rem">&#9660;</span></button>';
    html += '<div class="sb-lessons">';
    html += '<div class="sb-prog"><div class="pbar"><div class="pfill" id="pf-' + m.id + '" style="width:' + (done/total*100) + '%"></div></div><span id="plbl-' + m.id + '">' + done + '/' + total + '</span></div>';
    m.lessons.forEach(function(l) {
      html += '<button class="sb-l-btn" data-lid="' + l.id + '" onclick="navTo(\'' + m.id + '\',\'' + l.id + '\')">' +
        '<span style="flex:1;text-align:left">' + l.title + '</span>' +
        '<span class="lchk' + (progress[l.id]?' done':'') + '">&#10003;</span></button>';
    });
    html += '</div></div>';
  });
  html += '<hr class="sbdiv">';
  html += '<button class="sb-mod-btn" onclick="openModal(\'glosModal\')">&#128214; Glossary</button>';
  html += '<button class="sb-mod-btn" onclick="openModal(\'csModal\')">&#9000; Cheat Sheet</button>';
  html += '<button class="sb-mod-btn" onclick="openModal(\'tsModal\')">&#128295; Troubleshooting</button>';
  sb.innerHTML = html;
  var first = sb.querySelector('.sb-lessons');
  if (first) first.classList.add('open');
}

function togMod(btn) {
  btn.nextElementSibling.classList.toggle('open');
}

// â”€â”€ Navigation â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function navTo(modId, lesId) {
  var mod = MODULES.find(function(m){ return m.id===modId; });
  var les = mod && mod.lessons.find(function(l){ return l.id===lesId; });
  if (!les) return;
  document.querySelectorAll('.sb-l-btn').forEach(function(b){ b.classList.remove('active'); });
  var btn = document.querySelector('[data-lid="' + lesId + '"]');
  if (btn) {
    btn.classList.add('active');
    var pane = btn.closest('.sb-lessons');
    if (pane) pane.classList.add('open');
  }
  document.getElementById('sidebar').classList.remove('open');
  renderLesson(mod, les);
  window.scrollTo(0,0);
}

function renderLesson(mod, les) {
  currentLessonId = les.id;
  var liIdx  = mod.lessons.findIndex(function(l){ return l.id===les.id; });
  var modIdx = MODULES.findIndex(function(m){ return m.id===mod.id; });
  var prev   = mod.lessons[liIdx-1] || (modIdx>0 ? MODULES[modIdx-1].lessons.slice(-1)[0] : null);
  var prevMod= prev ? (mod.lessons[liIdx-1] ? mod : MODULES[modIdx-1]) : null;
  var next   = mod.lessons[liIdx+1] || (MODULES[modIdx+1] ? MODULES[modIdx+1].lessons[0] : null);
  var nextMod= next ? (mod.lessons[liIdx+1] ? mod : MODULES[modIdx+1]) : null;

  var contentHtml = '';
  try {
    contentHtml = les.content();
  } catch(e) {
    contentHtml = cal('err','Lesson Error','Could not load: ' + e.message);
  }

  var rt = readTime(contentHtml);
  var savedNote = localStorage.getItem('cc-note-' + les.id) || '';
  var escapedNote = savedNote.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  var notesHtml = '<details class="notes-wrap"><summary class="notes-sum">&#128221; My Notes' +
    '<span style="margin-left:auto;font-weight:400;font-size:.7rem;color:var(--txm)">' + (savedNote ? '&#9679; has notes' : 'tap to open') + '</span></summary>' +
    '<div class="notes-body"><textarea class="notes-ta" id="notesTA" placeholder="Your notes for this lesson..." oninput="saveNote(\'' + les.id + '\',this.value)">' + escapedNote + '</textarea>' +
    '<div class="notes-st" id="notesSt"></div></div></details>';

  var isDone = !!progress[les.id];
  var html =
    '<div class="l-crumb"><span>' + mod.icon + ' ' + mod.title + '</span><span style="color:var(--bd)"> â€º </span><span>' + les.title + '</span></div>' +
    '<h1 class="l-title">' + les.title + '</h1>' +
    '<div class="l-goal">&#127919; <div><strong>Goal:</strong> ' + les.goal + '</div></div>' +
    '<div class="rtime">&#128337; ' + rt + ' &nbsp;&#9679;&nbsp; Press 1&ndash;4 to answer quizzes</div>' +
    contentHtml +
    notesHtml +
    '<div class="cmp-sec"><span class="cst">' + (isDone ? '&#9989; You completed this lesson!' : 'Mark this lesson as complete when you are done.') + '</span>' +
    '<button class="btn ' + (isDone?'btn-s':'btn-ok') + '" onclick="markDone(\'' + les.id + '\')">' + (isDone?'Completed &#10003;':'Mark Complete') + '</button></div>' +
    '<div class="l-nav">' +
    (prev ? '<button class="btn btn-s" onclick="navTo(\'' + prevMod.id + '\',\'' + prev.id + '\')">&#8592; ' + prev.title + '</button>' : '<div></div>') +
    (next ? '<button class="btn btn-p" onclick="navTo(\'' + nextMod.id + '\',\'' + next.id + '\')">' + next.title + ' &#8594;</button>' : '<button class="btn btn-ok" onclick="showWelcome()">&#127937; Back to Home</button>') +
    '</div>';

  document.getElementById('content').innerHTML = html;
  restoreQuizState(les.id);
}

// â”€â”€ Search â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function doSearch(q) {
  var box = document.getElementById('srchRes');
  if (!q.trim()) { box.classList.remove('open'); return; }
  var terms = q.toLowerCase().split(' ');
  var results = [];
  MODULES.forEach(function(m) {
    m.lessons.forEach(function(l) {
      var text = (l.title + ' ' + l.goal + ' ' + (l.tags||'')).toLowerCase();
      if (terms.every(function(t){ return text.includes(t); })) results.push({mod:m,les:l});
    });
  });
  if (!results.length) {
    box.innerHTML = '<div class="sri"><span class="sri-t">No results found</span></div>';
  } else {
    box.innerHTML = results.slice(0,8).map(function(r) {
      return '<div class="sri" onclick="navTo(\'' + r.mod.id + '\',\'' + r.les.id + '\')">' +
        '<div class="sri-t">' + r.les.title + '</div>' +
        '<div class="sri-m">' + r.mod.icon + ' ' + r.mod.title + '</div></div>';
    }).join('');
  }
  box.classList.add('open');
}

// â”€â”€ Welcome â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function showWelcome() {
  document.querySelectorAll('.sb-l-btn').forEach(function(b){ b.classList.remove('active'); });
  var pct = totalLessons() ? Math.round(completedLessons()/totalLessons()*100) : 0;
  var cards = MODULES.map(function(m) {
    return '<div class="wcard" onclick="navTo(\'' + m.id + '\',\'' + m.lessons[0].id + '\')">' +
      '<div class="wcard-ico">' + m.icon + '</div><h3>' + m.title + '</h3>' +
      '<p>' + m.lessons.length + ' lessons &middot; ' + m.desc + '</p></div>';
  }).join('');

  document.getElementById('content').innerHTML =
    '<div class="welcome">' +
    '<div class="wlogo">&#9889;</div>' +
    '<h1>Claude Code Expert</h1>' +
    '<p class="wsub">Go from your very first terminal command to building a complete project with AI &mdash; step by step, no experience required.</p>' +
    (pct > 0 ? cal('ok', 'Welcome back!', 'You have completed ' + completedLessons() + ' of ' + totalLessons() + ' lessons (' + pct + '%). Keep going!') : '') +
    '<div class="wcards">' + cards + '</div>' +
    '<p style="font-size:.82rem;color:var(--txm)">Progress is saved automatically. Use the sidebar to jump to any lesson.</p>' +
    '</div>';
}

// â”€â”€ Mobile menu â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
document.getElementById('menuBtn').onclick = function() {
  document.getElementById('sidebar').classList.toggle('open');
};

// â”€â”€ Milestone toggle â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function togMS(id) {
  milestones[id] = !milestones[id]; saveMilestones();
  var item = document.getElementById('ms-'+id);
  if (item) {
    item.classList.toggle('done', !!milestones[id]);
    item.querySelector('.ms-chk').innerHTML = milestones[id] ? '&#9989;' : '&#11036;';
  }
}

// â”€â”€ Troubleshooting accordion â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function togTS(btn) {
  btn.nextElementSibling.classList.toggle('open');
}

// â”€â”€ Read time â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function readTime(html) {
  var words = html.replace(/<[^>]+>/g, ' ').trim().split(/\s+/).length;
  return '~' + Math.max(1, Math.round(words / 200)) + ' min read';
}

// â”€â”€ Lesson notes â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
var _nsTimer;
function saveNote(lid, val) {
  clearTimeout(_nsTimer);
  _nsTimer = setTimeout(function() {
    localStorage.setItem('cc-note-' + lid, val);
    var st = document.getElementById('notesSt');
    if (st) { st.textContent = 'Saved'; setTimeout(function(){ if(st) st.textContent=''; }, 1500); }
  }, 600);
}

// â”€â”€ Quiz persistence â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function restoreQuizState(lesId) {
  var qs = JSON.parse(localStorage.getItem('cc-quiz') || '{}');
  var state = qs[lesId];
  if (!state) return;
  document.querySelectorAll('.q-item').forEach(function(item) {
    var qi = item.dataset.qi;
    if (!state[qi]) return;
    var s = state[qi];
    var opts = item.querySelectorAll('.q-opt');
    opts.forEach(function(o){ o.classList.add('disabled'); });
    if (opts[s.cidx]) opts[s.cidx].classList.add(s.ok ? 'correct' : 'wrong');
    if (!s.ok) {
      var copt = item.querySelector('[data-iscorrect="true"]');
      if (copt) copt.classList.add('correct');
    }
    var expEl = item.querySelector('.q-exp');
    if (expEl) expEl.classList.add('show');
  });
}

// â”€â”€ Reset progress â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function resetProgress() {
  if (!confirm('Reset all progress? This clears completed lessons and quiz answers. This cannot be undone.')) return;
  progress = {}; milestones = {};
  localStorage.removeItem('cc-prog');
  localStorage.removeItem('cc-ms');
  localStorage.removeItem('cc-quiz');
  updateProgressUI(); buildSidebar();
  toast('Progress has been reset.');
}

// â”€â”€ Scroll: progress bar + back-to-top â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
window.addEventListener('scroll', function() {
  var scrollable = document.documentElement.scrollHeight - window.innerHeight;
  var pct = scrollable > 0 ? (window.scrollY / scrollable * 100) : 0;
  var fill = document.getElementById('rpfill');
  if (fill) fill.style.width = pct + '%';
  var btt = document.getElementById('bttBtn');
  if (btt) btt.classList.toggle('show', window.scrollY > 300);
});

// â”€â”€ Keyboard shortcuts: 1-4 for quiz options â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
document.addEventListener('keydown', function(e) {
  if (['INPUT','TEXTAREA','SELECT'].indexOf(e.target.tagName) >= 0) return;
  var n = parseInt(e.key);
  if (n >= 1 && n <= 4) {
    var items = document.querySelectorAll('.q-item');
    for (var i = 0; i < items.length; i++) {
      var active = items[i].querySelectorAll('.q-opt:not(.disabled)');
      if (active.length > 0) { if (active[n-1]) active[n-1].click(); break; }
    }
  }
});

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// MODULES â€” each lesson.content is a lazy function called on render
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•

// â”€â”€ Build Modals â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
(function() {
  var gc = document.getElementById('glosContent');
  if (gc) {
    gc.innerHTML = GLOSSARY.sort(function(a,b){ return a.t.localeCompare(b.t); }).map(function(g) {
      return '<div class="gl-term"><dt>' + g.t + '</dt><dd>' + g.d + '</dd></div>';
    }).join('');
  }

  var cc = document.getElementById('csContent');
  if (cc) {
    cc.innerHTML = CHEAT_SHEET.map(function(s) {
      var rows = s.rows.map(function(r) {
        return '<tr><td><code style="background:transparent;border:none;padding:0;color:#a78bfa">' + r[0] + '</code></td><td>' + r[1] + '</td></tr>';
      }).join('');
      return '<h3 style="margin:1.25rem 0 .5rem">' + s.section + '</h3><table><thead><tr><th style="width:40%">Command</th><th>Description</th></tr></thead><tbody>' + rows + '</tbody></table>';
    }).join('');
  }

  var tc = document.getElementById('tsContent');
  if (tc) {
    tc.innerHTML = TROUBLESHOOTING.map(function(t) {
      return '<div class="ts-item"><div class="ts-q" onclick="togTS(this)"><span>' + t.q + '</span><span style="font-size:.7rem">&#9660;</span></div><div class="ts-a">' + t.a + '</div></div>';
    }).join('');
  }
})();

// â”€â”€ Init â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
buildSidebar();
updateProgressUI();
showWelcome();
