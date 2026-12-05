// Giao diện: chỉ lo hiển thị và bắt sự kiện. Mọi luật chơi nằm trong logic.js (test được).
"use strict";

const $ = id => document.getElementById(id);
const KEY = "pmpq_state";
// Đường dẫn Apps Script để đồng bộ giữa các máy (xem apps-script.gs). Để trống = chưa bật tính năng.
const API_URL = "https://script.google.com/macros/s/AKfycbxNoXOEK0M2VkXp4bvRTI5lGw8Jlh4juRH-3U5GpzXuAOY04yuZETPtwdMeMEKjP--p/exec";
const SYNC_KEY = "pmpq_sync";
const LETTERS = ["A", "B", "C", "D", "E", "F"];

const BANK = {};
QUESTIONS.forEach(q => { BANK[q.id] = q; });
// Câu của case study nằm riêng (CASE_QUESTIONS, mỗi câu có trường case): không lẫn vào bản đồ, ôn theo area và đề thi thử rút gọn
// vì thiếu tình huống thì không trả lời được; chúng chỉ xuất hiện trong phần case study của đề đầy đủ, khi luyện từng case và khi ôn câu sai.
const CASE_LIST = CASES;   // CASES và CASE_QUESTIONS khai báo trong questions.js
const CASE_BY_ID = {};
CASE_LIST.forEach(c => { CASE_BY_ID[c.id] = c; });
CASE_QUESTIONS.forEach(q => { BANK[q.id] = q; });
const ALL_IDS = QUESTIONS.concat(CASE_QUESTIONS).map(q => q.id);
// Ranh giới các phần của đề: đề đầy đủ có khối case study ở đầu thì phần 1 là case study.
const boundsOf = qids => Logic.sectionBounds(qids.length, qids.filter(id => BANK[id] && BANK[id].case).length);
const NODES = Logic.nodesOf(QUESTIONS);
const NODE_BY_ID = {};
NODES.forEach(n => { NODE_BY_ID[n.id] = n; });

// window.__today cho phép test giả lập ngày khác; dùng thật thì luôn là ngày hôm nay.
const today = () => window.__today || Logic.dateKey(new Date());
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const fmtDate = key => key.split("-").reverse().join("/");
const fmtClock = sec => {
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
  const p = n => String(n).padStart(2, "0");
  return h ? h + ":" + p(m) + ":" + p(s) : p(m) + ":" + p(s);
};
const pct = (r, total) => total ? Math.round(100 * r / total) : null;
const starsHtml = n => '<span class="star">' + "★".repeat(n) + '<span class="off">' + "★".repeat(3 - n) + "</span></span>";

// ===== Lưu trữ =====
function load() {
  try { return Logic.normalizeState(JSON.parse(localStorage.getItem(KEY))); }
  catch (e) { return Logic.emptyState(); }
}
function persist() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); }
  catch (e) { toast("Không lưu được tiến độ: trình duyệt đang chặn bộ nhớ."); }
}
// Mọi lần lưu do người dùng gây ra đều hẹn một lần đồng bộ (gộp lại nếu lưu liên tiếp).
function save() { persist(); scheduleSync(); }
// Ghi mốc thời gian khi đổi cài đặt: đồng bộ dùng mốc này để biết máy nào chỉnh sau.
function touchSettings() { state.settings.t = Date.now(); }

let state = load();
let view = "home";
let session = null;

// ===== Thông báo nhỏ (xếp hàng để không đè nhau) =====
const toasts = [];
let toastBusy = false;
function toast(msg) { toasts.push(msg); if (!toastBusy) nextToast(); }
function nextToast() {
  const el = $("toast"), m = toasts.shift();
  if (!m) { toastBusy = false; el.hidden = true; return; }
  toastBusy = true;
  el.textContent = m;
  el.hidden = false;
  setTimeout(nextToast, 2400);
}

function applyVi() { document.body.classList.toggle("hide-vi", !state.settings.vi); }

// ===== Phần thưởng =====
function checkDailyGoal() {
  const d = state.days[today()];
  if (d && d.answered >= state.settings.goal && !d.bonus) {
    d.bonus = true;
    state.xp += 20;
    toast("🎯 Đạt mục tiêu hôm nay! +20 XP");
    return 20;
  }
  return 0;
}

function checkBadges() {
  const t = today();
  Logic.earnedBadges(state, t).forEach(id => {
    if (state.badges[id]) return;
    state.badges[id] = t;
    const b = Logic.BADGES.find(x => x.id === id);
    toast(b.icon + " Huy hiệu mới: " + b.name);
  });
}

function dueList() { return Logic.dueIds(state.cards, today(), ALL_IDS); }

function nextNode() {
  const stars = n => (state.nodes[n.id] && state.nodes[n.id].stars) || 0;
  const open = NODES.filter(n => Logic.nodeUnlocked(n, NODES, state.nodes));
  return open.find(n => stars(n) === 0) || open.find(n => stars(n) < 3) || null;
}
const nodeLabel = n => Logic.DOMAIN_SHORT[n.domain] + " · Màn " + (n.index + 1);

// ===== Các mục chính =====
function renderTop() {
  const lv = Logic.levelInfo(state.xp);
  $("top-stats").innerHTML =
    '<span class="chip">🔥 ' + Logic.streak(state.days, today()) + '</span>' +
    '<span class="chip">Lv ' + lv.level + '<span class="ttl"> · ' + esc(lv.title) + "</span></span>";
}

function render() {
  document.querySelectorAll("#nav button").forEach(b => {
    const on = b.dataset.view === view;
    b.classList.toggle("on", on);
    if (on) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
  });
  $("view").innerHTML = ({ home: viewHome, map: viewMap, area: viewArea, mock: viewMock, stats: viewStats })[view]();
  renderTop();
}

function setView(v) { view = v; render(); window.scrollTo(0, 0); }

function viewHome() {
  const t = today();
  const left = Logic.daysBetween(t, state.settings.exam);
  const heroNum = left > 0 ? left : left === 0 ? "0" : "—";
  const heroTitle = left > 1 ? "Còn " + left + " ngày đến kỳ thi"
    : left === 1 ? "Ngày mai là kỳ thi"
    : left === 0 ? "Hôm nay là ngày thi"
    : "Đã qua " + (-left) + " ngày kể từ ngày thi";
  const lv = Logic.levelInfo(state.xp);
  const day = state.days[t] || { answered: 0, correct: 0 };
  const goal = state.settings.goal;
  const ans = Logic.totalAnswered(state), cor = Logic.totalCorrect(state);
  const acc = pct(cor, ans);
  const due = dueList().length;
  const nn = nextNode();

  const ds = Logic.domainStats(state, QUESTIONS);
  let weak = null;
  Logic.DOMAINS.forEach(d => {
    const n = ds[d].right + ds[d].wrong;
    if (n >= 5) { const a = ds[d].right / n; if (a < 0.85 && (!weak || a < weak.a)) weak = { d, a }; }
  });

  return `
    ${resumeCardHtml()}
    <section class="card hero">
      <div class="hero-num">${heroNum}<small>NGÀY</small></div>
      <div>
        <h1>${heroTitle}</h1>
        <p>${fmtDate(state.settings.exam)} · ${Logic.EXAM.questions} câu · ${Logic.EXAM.minutes} phút</p>
      </div>
    </section>

    <section class="stat-grid">
      <div class="stat"><div class="k">Cấp độ</div><div class="v">Lv ${lv.level}</div>
        <div class="s">${esc(lv.title)} · ${lv.into}/${lv.need} XP</div>
        <div class="bar"><i style="width:${Math.round(100 * lv.into / lv.need)}%"></i></div></div>
      <div class="stat"><div class="k">Chuỗi ngày học</div><div class="v">🔥 ${Logic.streak(state.days, t)}</div>
        <div class="s">ngày liên tiếp</div></div>
      <div class="stat"><div class="k">Mục tiêu hôm nay</div><div class="v">${day.answered}/${goal}</div>
        <div class="s">${day.answered >= goal ? "Đã đạt mục tiêu 🎉" : "câu hỏi"}</div>
        <div class="bar"><i style="width:${Math.min(100, Math.round(100 * day.answered / goal))}%"></i></div></div>
      <div class="stat"><div class="k">Độ chính xác</div><div class="v">${acc === null ? "—" : acc + "%"}</div>
        <div class="s">${cor}/${ans} câu đúng</div></div>
    </section>

    <section class="actions">
      <button type="button" class="action primary" data-act="next-node">
        <span class="ic">▶️</span>
        <span><b>${nn ? "Học tiếp" : "Đã qua hết các màn"}</b>
        <span class="s">${nn ? esc(nodeLabel(nn)) + " · " + nn.qids.length + " câu" : "Chọn một màn ở Bản đồ để chơi lại"}</span></span>
      </button>
      <button type="button" class="action" data-act="review" ${due ? "" : "disabled"}>
        <span class="ic">🔁</span>
        <span><b>Ôn tập hôm nay</b>
        <span class="s">${due ? due + " câu đến hạn ôn lại" : "Chưa có câu nào đến hạn"}</span></span>
      </button>
      <button type="button" class="action" data-act="mock">
        <span class="ic">📝</span>
        <span><b>Thi thử</b>
        <span class="s">${Logic.mockSize(QUESTIONS.length)} câu bấm giờ, có phân tích theo domain</span></span>
      </button>
    </section>
    ${weak ? '<div class="hint">Domain cần luyện thêm: <b>' + Logic.DOMAIN_ICON[weak.d] + " " + esc(Logic.DOMAIN_SHORT[weak.d]) +
      "</b> (" + Math.round(weak.a * 100) + "% đúng). Chơi lại các màn của domain này ở Bản đồ.</div>" : ""}
  `;
}

function viewMap() {
  const ds = Logic.domainStats(state, QUESTIONS);
  return Logic.DOMAINS.map(d => {
    const st = ds[d];
    const nodes = NODES.filter(n => n.domain === d).map(n => {
      const unlocked = Logic.nodeUnlocked(n, NODES, state.nodes);
      const stars = (state.nodes[n.id] && state.nodes[n.id].stars) || 0;
      const cls = !unlocked ? "locked" : stars > 0 ? "done" : "open";
      return `<button type="button" class="node ${cls}" data-act="node" data-id="${n.id}"
          aria-label="${esc(nodeLabel(n))}${unlocked ? "" : ", chưa mở"}">
        ${unlocked ? "" : '<span class="lock">🔒</span>'}
        <span class="no">${n.index + 1}</span>
        ${starsHtml(stars)}
        <span class="meta">${n.qids.length} câu</span></button>`;
    }).join("");
    return `
      <section class="domain dom-${d}">
        <div class="domain-head">
          <h2>${Logic.DOMAIN_ICON[d]} ${esc(Logic.DOMAIN_NAME[d])}</h2>
          <span class="tag dom-${d}">~${Math.round(Logic.DOMAIN_WEIGHT[d] * 100)}% đề</span>
        </div>
        <p class="domain-sub">${st.seen}/${st.total} câu đã làm · ${st.mastered} câu đã thuộc</p>
        <div class="node-grid">${nodes}</div>
      </section>`;
  }).join("") + `<p class="note">Làm hết 5 câu là qua màn và mở màn kế tiếp, sai bao nhiêu câu cũng không bị loại. Sai càng ít càng nhiều sao: không sai câu nào được 3 sao, sai 1 câu được 2 sao, sai từ 2 câu được 1 sao. Muốn thêm sao thì chơi lại màn. Tỷ lệ domain trong đề thi theo trang pmi.org: People 33%, Process 41%, Business Environment 26%.</p>`;
}

function setBest(no, key) {
  key = key || "set";
  const rs = state.mocks.filter(m => m[key] === no);
  if (!rs.length) return null;
  const best = Math.max.apply(null, rs.map(m => pct(m.correct, m.total) || 0));
  return { n: rs.length, best };
}

// ===== Bài thi dở (lưu trên máy để làm tiếp sau khi tải lại trang hoặc đóng app) =====
// Đồng hồ tính theo giờ kết thúc cố định (deadline): đóng app thì đồng hồ vẫn chạy, như thi thật.
const MOCK_SAVE_KEY = "pmpq_mock_session";
function saveMockSession() {
  const s = session;
  if (!s || s.mode !== "mock") return;
  try {
    localStorage.setItem(MOCK_SAVE_KEY, JSON.stringify({ v: 2, title: s.title, qids: s.qids, setNo: s.setNo || 0, fullNo: s.fullNo || 0,
      idx: s.idx, ans: s.ans, flags: s.flags, breakStart: s.breakStart || 0, startedAt: s.startedAt, deadline: s.deadline, limit: s.limit }));
  } catch (e) { /* bộ nhớ đầy hoặc bị chặn: vẫn thi được, chỉ không làm tiếp được sau khi tải lại */ }
}
function clearMockSession() { try { localStorage.removeItem(MOCK_SAVE_KEY); } catch (e) { /* bỏ qua */ } }
function loadMockSession() {
  try {
    const o = JSON.parse(localStorage.getItem(MOCK_SAVE_KEY) || "null");
    if (!o || o.v !== 2 || !Array.isArray(o.qids) || !o.qids.length || !o.qids.every(id => BANK[id])) return null;
    if (!Array.isArray(o.ans) || o.ans.length !== o.qids.length || !Array.isArray(o.flags) || o.flags.length !== o.qids.length) return null;
    if (!Number.isInteger(o.idx) || o.idx < 0 || o.idx >= o.qids.length) return null;
    if (![o.startedAt, o.deadline, o.limit].every(x => typeof x === "number" && isFinite(x))) return null;
    o.breakStart = typeof o.breakStart === "number" && isFinite(o.breakStart) ? o.breakStart : 0;
    return o;
  } catch (e) { return null; }
}
// Một ô trả lời của bài thi: null / -1 / [] là chưa làm; số >= 0 hoặc mảng không rỗng là đã làm.
const ansDone = x => Array.isArray(x) ? x.length > 0 : (x !== null && x !== undefined && x >= 0);

function resumeCardHtml() {
  const o = loadMockSession();
  if (!o) return "";
  const brk = Logic.BREAK_SECONDS * 1000;
  const onBreak = o.breakStart && Date.now() - o.breakStart < brk;                 // đang trong giờ nghỉ: đồng hồ thi dừng
  const pauses = Logic.BREAK_PAUSES_CLOCK;
  const eff = o.deadline + (pauses && o.breakStart ? Math.min(brk, Date.now() - o.breakStart) : 0);   // nếu đồng hồ dừng khi nghỉ thì cộng giờ nghỉ vào hạn thi
  const left = Math.round(((onBreak && pauses ? o.deadline + (Date.now() - o.breakStart) : eff) - Date.now()) / 1000);
  const status = onBreak ? "đang nghỉ giải lao, còn " + Math.max(1, Math.ceil((brk - (Date.now() - o.breakStart)) / 60000)) + " phút nghỉ, giờ thi còn " + Math.max(0, Math.ceil(left / 60)) + " phút" + (pauses ? " (đang dừng)" : " (vẫn chạy)")
    : left > 0 ? "còn " + Math.max(1, Math.ceil(left / 60)) + " phút (đồng hồ vẫn chạy khi anh thoát ra)" : "đã hết giờ";
  return `<section class="card resume">
    <h2 class="section-title">⏱ Bài thi đang dở</h2>
    <p><b>${esc(o.title)}</b> · đã làm ${o.ans.filter(ansDone).length}/${o.qids.length} câu${o.flags.some(Boolean) ? " · " + o.flags.filter(Boolean).length + " câu đánh dấu" : ""} · ${status}.</p>
    <div class="btn-row"><button type="button" class="btn primary" data-act="mock-resume">${left > 0 ? "Làm tiếp" : "Xem kết quả"}</button>
    <button type="button" class="btn small danger" data-act="mock-drop">Bỏ bài này</button></div>
  </section>`;
}
function resumeMock() {
  const o = loadMockSession();
  if (!o) { render(); return; }
  const s = { idx: o.idx, mistakes: 0, correct: 0, answers: [], locked: false, picked: -1, picks: [], xp: 0, order: [], timer: null,
    mode: "mock", title: o.title, qids: o.qids, startedAt: o.startedAt, deadline: o.deadline, limit: o.limit,
    ans: o.ans, flags: o.flags, orders: {}, showGrid: false, breakStart: o.breakStart || 0, bounds: boundsOf(o.qids) };
  if (o.setNo) s.setNo = o.setNo;
  if (o.fullNo) s.fullNo = o.fullNo;
  session = s;
  $("quiz").hidden = false;
  document.body.classList.add("noscroll");
  if (s.breakStart && Date.now() - s.breakStart >= Logic.BREAK_SECONDS * 1000) {   // giờ nghỉ đã hết trong lúc anh thoát ra
    if (Logic.BREAK_PAUSES_CLOCK) s.deadline += Logic.BREAK_SECONDS * 1000;
    s.breakStart = 0;
    saveMockSession();
  }
  if (!s.breakStart && Date.now() >= s.deadline) { finishMock(); return; }
  s.timer = setInterval(tick, 1000);
  renderQuestion();
}

// Danh sách case study để luyện từng case (mỗi case: một tình huống và vài câu hỏi, có đáp án ngay sau mỗi câu).
const APPROACH = { agile: "Agile", hybrid: "Hybrid", predictive: "Predictive" };
function caseSectionHtml() {
  if (!CASE_LIST.length) return "";
  const rows = CASE_LIST.map(c => {
    const qs = CASE_QUESTIONS.filter(q => q.case === c.id);
    const seen = qs.filter(q => state.cards[q.id]).length;
    const ok = qs.filter(q => state.cards[q.id] && state.cards[q.id].box >= 2).length;
    return `<button type="button" class="case-row${seen === qs.length ? " done" : ""}" data-act="case" data-id="${c.id}">
      <span class="case-no">${esc(c.id)}</span>
      <span class="case-t"><b>${esc(c.title)}</b><span class="muted">${APPROACH[c.approach]} · ${qs.length} câu${c.exhibit ? " · có bảng số liệu" : ""}</span></span>
      <span class="case-p">${seen ? seen + "/" + qs.length + " đã làm" + (ok ? " · " + ok + " vững" : "") : "Chưa làm"}</span></button>`;
  }).join("");
  return `<section class="card">
    <h2 class="section-title">📋 Case study</h2>
    <p>Đề cương PMP 07/2026 có dạng <b>Case or Scenario</b>: đọc một tình huống chi tiết (có thể kèm bảng số liệu) rồi trả lời một loạt câu hỏi dựa trên đó. Chọn một case để luyện: tình huống luôn nằm ngay trên câu hỏi (bấm tiêu đề để thu gọn), có đáp án và giải thích sau mỗi câu. Các case này cũng nằm ở đầu mỗi đề thi đầy đủ.</p>
    <div class="case-list">${rows}</div>
  </section>`;
}

function viewMock() {
  const n = Logic.mockSize(QUESTIONS.length);
  const avail = {};
  Logic.DOMAINS.forEach(d => { avail[d] = QUESTIONS.filter(q => q.domain === d).length; });
  const c = Logic.mockCounts(n, avail);
  const hist = state.mocks.slice(-5).reverse().map(m => {
    const p = pct(m.correct, m.total);
    return `<li><span>${fmtDate(m.date)}${m.full ? " · Thi thật " + m.full : m.set ? " · Bộ " + m.set : ""}</span><b>${p}% (${m.correct}/${m.total})</b><span class="muted">${Math.max(1, Math.round(m.secs / 60))} phút</span></li>`;
  }).join("");
  const sets = Array.from({ length: Logic.MOCK_SETS }, (_, i) => {
    const no = i + 1, b = setBest(no);
    return `<button type="button" class="node ${b ? "done" : "open"}" data-act="mock-set" data-n="${no}" aria-label="Bộ đề ${no}${b ? ", điểm cao nhất " + b.best + "%" : ", chưa làm"}">
      <span class="no">${no}</span>
      <span class="meta">${b ? b.best + "% · " + b.n + " lần" : "Chưa làm"}</span></button>`;
  }).join("");
  const fullAvail = Logic.mockCounts(Logic.EXAM.questions, avail);
  const fulls = Array.from({ length: Logic.FULL_EXAMS }, (_, i) => {
    const no = i + 1, b = setBest(no, "full");
    return `<button type="button" class="node ${b ? "done" : "open"}" data-act="mock-full" data-n="${no}" aria-label="Đề thi đầy đủ ${no}${b ? ", điểm cao nhất " + b.best + "%" : ", chưa làm"}">
      <span class="no">Đề ${no}</span>
      <span class="meta">${b ? b.best + "% · " + b.n + " lần" : "Chưa làm"}</span></button>`;
  }).join("");
  return `
    ${resumeCardHtml()}
    <section class="card">
      <h2 class="section-title">🎓 Thi thử như thi thật</h2>
      <p>Đề đầy đủ <b>${Logic.EXAM.questions} câu trong ${Logic.EXAM.minutes} phút</b> (4 giờ), không có đáp án giữa chừng, nộp bài mới xem kết quả. Đồng hồ chạy liên tục; nếu anh tải lại trang hoặc thoát app, vào lại sẽ làm tiếp được nhưng giờ vẫn trôi như thi thật.</p>
      <div class="facts">
        <div class="fact"><b>${Logic.EXAM.questions}</b><span>câu hỏi</span></div>
        <div class="fact"><b>${Logic.EXAM.minutes} phút</b><span>thời gian</span></div>
        <div class="fact"><b>${fullAvail.people} · ${fullAvail.process} · ${fullAvail.business}</b><span>People · Process · Business</span></div>
      </div>
      <div class="node-grid set-grid">${fulls}</div>
      <p class="note">${Logic.FULL_EXAMS} đề cố định, trộn từ cả ngân hàng nên mỗi câu có thể nằm ở nhiều đề. ${CASE_QUESTIONS.length ? "Đề mở đầu bằng phần case study (" + Logic.CASES_PER_EXAM + " tình huống, mỗi tình huống nhiều câu hỏi), nghỉ, rồi các câu độc lập chia hai phần, nghỉ giữa chừng: 3 phần." : "Đề chia 3 phần 60 câu."} Trong mỗi phần anh quay lại câu trước, đổi đáp án, đánh dấu câu để xem lại (🔖) và mở lưới ▦ để nhảy tới câu bất kỳ. Hết phần thì bấm "Kết thúc phần" để vào giờ nghỉ tối đa 10 phút (nghỉ xong hoặc bấm "Làm tiếp ngay" là bài thi chạy tiếp); sang phần sau thì không quay lại phần trước được. Nộp bài ở phần cuối mới chấm. Đề cương PMI (07/2026): hai lần nghỉ 10 phút, 240 phút tính chung cho 180 câu; app hiểu 240 phút đã gồm cả giờ nghỉ nên đồng hồ vẫn chạy khi nghỉ. Đề thật nghỉ lần đầu sau phần case study và lần hai khoảng giữa phần câu độc lập; app xếp giống như vậy${CASE_QUESTIONS.length ? "" : " (hiện chưa có câu case study nên chia 3 phần 60 câu)"}.</p>
    </section>
    ${caseSectionHtml()}
    <section class="card">
      <h2 class="section-title">📝 Thi thử rút gọn</h2>
      <p>Làm một lượt câu hỏi bấm giờ như thi thật: không có đáp án giữa chừng, nộp bài mới xem kết quả và giải thích.</p>
      <div class="facts">
        <div class="fact"><b>${n}</b><span>câu hỏi</span></div>
        <div class="fact"><b>${Math.round(Logic.mockSeconds(n) / 60)} phút</b><span>thời gian</span></div>
        <div class="fact"><b>${c.people} · ${c.process} · ${c.business}</b><span>People · Process · Business</span></div>
      </div>
      <button type="button" class="btn primary block" data-act="mock-start">Đề ngẫu nhiên mới</button>
      <p class="note">Đề thật có ${Logic.EXAM.questions} câu trong ${Logic.EXAM.minutes} phút; bài thi thử chia thời gian theo cùng tỷ lệ. Tỷ lệ People/Process/Business là 33/41/26 theo trang pmi.org (kiểm tra 04/12/2026).</p>
    </section>
    <section class="card">
      <h2 class="section-title">Bộ đề cố định</h2>
      <p class="muted" style="font-size:.85rem;margin-bottom:10px">${Logic.MOCK_SETS} bộ, mỗi bộ ${n} câu, cùng tỷ lệ domain. Câu được chia đều giữa các bộ, mỗi câu chỉ xuất hiện ở một vài bộ. Làm lại cùng một bộ vẫn ra đúng các câu đó (thứ tự đáp án được xáo lại). Thêm câu hỏi mới vào ngân hàng thì các bộ sẽ xáo lại.</p>
      <div class="node-grid set-grid">${sets}</div>
    </section>
    <section class="card">
      <h2 class="section-title">Lịch sử thi thử</h2>
      ${hist ? '<ul class="hist">' + hist + "</ul>" : '<p class="muted">Chưa có bài thi thử nào.</p>'}
    </section>`;
}

function viewArea() {
  const as = Logic.areaStats(state, QUESTIONS);
  const rows = Logic.AREAS.map(a => {
    const s = as[a], n = s.right + s.wrong, acc = pct(s.right, n);
    const due = QUESTIONS.filter(q => q.area === a && state.cards[q.id] && state.cards[q.id].due <= today()).length;
    return `<div class="dom-row area-row">
      <div class="top-line"><span>${Logic.AREA_ICON[a]} ${esc(Logic.AREA_NAME[a])}</span><span>${acc === null ? "—" : acc + "% đúng"}</span></div>
      <div class="bar"><i style="width:${pct(s.seen, s.total) || 0}%"></i></div>
      <div class="sub">${s.seen}/${s.total} câu đã làm · ${s.mastered} đã thuộc${due ? " · " + due + " đến hạn ôn" : ""}</div>
      <div class="btn-row" style="margin-top:8px"><button type="button" class="btn small primary" data-act="area" data-id="${a}" ${s.total ? "" : "disabled"}>Luyện ${Math.min(10, s.total)} câu</button></div>
    </div>`;
  }).join("");
  return `
    <section class="card">
      <h2 class="section-title">🧭 Ôn theo PM Area</h2>
      <p class="muted" style="font-size:.85rem">10 Knowledge Area của PMBOK. Mỗi lượt luyện 10 câu của một area, ưu tiên câu đang sai hoặc đến hạn ôn, rồi câu chưa làm. Có đáp án và giải thích ngay sau mỗi câu, không bị loại. Phân loại area là của app, đề thi thật chia theo 3 domain.</p>
    </section>
    <section class="card">${rows}</section>`;
}

function viewStats() {
  const ds = Logic.domainStats(state, QUESTIONS);
  const ans = Logic.totalAnswered(state), cor = Logic.totalCorrect(state);
  const lv = Logic.levelInfo(state.xp);
  const rows = Logic.DOMAINS.map(d => {
    const s = ds[d], n = s.right + s.wrong, a = pct(s.right, n);
    return `<div class="dom-row">
      <div class="top-line"><span>${Logic.DOMAIN_ICON[d]} ${esc(Logic.DOMAIN_SHORT[d])}</span><span>${a === null ? "—" : a + "% đúng"}</span></div>
      <div class="bar"><i style="width:${pct(s.seen, s.total) || 0}%"></i></div>
      <div class="sub">${s.seen}/${s.total} câu đã làm · ${s.mastered} đã thuộc · ${s.right} đúng / ${s.wrong} sai</div></div>`;
  }).join("");
  const badges = Logic.BADGES.map(b => {
    const got = state.badges[b.id];
    return `<div class="badge ${got ? "" : "locked"}"><div class="ic">${b.icon}</div><b>${esc(b.name)}</b><span>${got ? "Đạt " + fmtDate(got) : esc(b.desc)}</span></div>`;
  }).join("");
  const flagged = state.flagged.map(id => BANK[id] ? "<li><b>" + esc(id) + "</b> — " + esc(BANK[id].topic) + "</li>" : "").join("");

  return `
    <section class="card">
      <h2 class="section-title">Tổng quan</h2>
      <p><b>${ans}</b> câu đã trả lời · <b>${pct(cor, ans) === null ? "—" : pct(cor, ans) + "%"}</b> đúng · <b>${state.xp}</b> XP · Lv ${lv.level} (${esc(lv.title)})</p>
    </section>
    <section class="card"><h2 class="section-title">Theo domain</h2>${rows}</section>
    <section class="card"><h2 class="section-title">Huy hiệu</h2><div class="badges">${badges}</div></section>

    <section class="card">
      <h2 class="section-title">Cài đặt</h2>
      <div class="setting"><div><b>Bản dịch tiếng Việt</b><span class="s">Hiện bản Việt dưới đề bài và đáp án</span></div>
        <div class="seg"><button type="button" class="${state.settings.vi ? "on" : ""}" data-act="vi" data-v="1">Bật</button>
        <button type="button" class="${state.settings.vi ? "" : "on"}" data-act="vi" data-v="0">Tắt</button></div></div>
      <div class="setting"><div><b>Mục tiêu mỗi ngày</b><span class="s">Số câu cần trả lời để nhận thưởng</span></div>
        <div class="seg">${[10, 20, 30].map(g => `<button type="button" class="${state.settings.goal === g ? "on" : ""}" data-act="goal" data-v="${g}">${g}</button>`).join("")}</div></div>
      <div class="setting"><div><b>Ngày thi</b><span class="s">Dùng cho bộ đếm ngược</span></div>
        <input type="date" id="exam-date" value="${esc(state.settings.exam)}" aria-label="Ngày thi"></div>
    </section>

    <section class="card">
      <h2 class="section-title">Câu đã báo sai (${state.flagged.length})</h2>
      ${flagged ? '<ul class="flag-list">' + flagged + "</ul>" : '<p class="muted">Chưa có. Bấm "Báo câu sai" sau khi trả lời để đánh dấu câu cần rà lại.</p>'}
      ${flagged ? '<div class="btn-row" style="margin-top:10px"><button type="button" class="btn small" data-act="clear-flags">Xóa danh sách</button></div>' : ""}
    </section>

    ${syncCardHtml()}

    <section class="card">
      <h2 class="section-title">Sao lưu tiến độ</h2>
      <p class="muted" style="margin-bottom:10px">Xuất ra tệp để chuyển thủ công sang thiết bị khác hoặc phòng khi xóa dữ liệu trình duyệt.</p>
      <div class="btn-row">
        <button type="button" class="btn small" data-act="export">⬇️ Xuất tiến độ</button>
        <button type="button" class="btn small" data-act="import">⬆️ Nhập tiến độ</button>
        <button type="button" class="btn small danger" data-act="reset">Xóa toàn bộ</button>
      </div>
    </section>`;
}

// ===== Đồng bộ giữa các thiết bị =====
// Luật gộp nằm ở Logic.mergeStates, giao thức mạng ở sync.js; ở đây chỉ nối vào giao diện.
const syncInfo = { busy: false, pending: false, err: "", timer: null };

function syncCfg() {
  try { return JSON.parse(localStorage.getItem(SYNC_KEY)) || {}; } catch (e) { return {}; }
}
function saveSyncCfg(c) {
  try { localStorage.setItem(SYNC_KEY, JSON.stringify(c)); } catch (e) { /* trình duyệt chặn bộ nhớ: bỏ qua */ }
}
function syncEnabled() { return !!(API_URL && syncCfg().pin); }

function syncStatusText() {
  if (syncInfo.busy) return "Đang đồng bộ...";
  const last = syncCfg().last;
  const when = last ? new Date(last) : null;
  const p = n => String(n).padStart(2, "0");
  const lastTxt = when ? " Lần cuối thành công: " + p(when.getHours()) + ":" + p(when.getMinutes()) + " " + p(when.getDate()) + "/" + p(when.getMonth() + 1) + "." : "";
  if (syncInfo.err) return "⚠️ Chưa đồng bộ được: " + syncInfo.err + "." + lastTxt;
  return when ? "✅ Đã đồng bộ lúc " + p(when.getHours()) + ":" + p(when.getMinutes()) + " " + p(when.getDate()) + "/" + p(when.getMonth() + 1) + "." : "Chưa đồng bộ lần nào.";
}
function updateSyncUi() { const el = $("sync-status"); if (el) el.textContent = syncStatusText(); }

function syncCardHtml() {
  const head = '<section class="card"><h2 class="section-title">Đồng bộ giữa các thiết bị</h2>';
  if (!API_URL) return head + '<p class="muted">Chưa bật. Cần cài một lần phần lưu trữ trên Google (xem README), sau đó học trên máy nào cũng tự khớp tiến độ.</p></section>';
  if (!syncEnabled()) {
    return head + `<p class="muted" style="margin-bottom:10px">Nhập cùng một mã PIN trên mọi thiết bị để tiến độ tự khớp nhau. PIN chỉ lưu trên máy này.</p>
      <div class="btn-row"><input type="password" id="sync-pin" class="sync-pin" placeholder="Mã PIN" autocomplete="off" aria-label="Mã PIN đồng bộ">
      <button type="button" class="btn small primary" data-act="sync-on">Bật đồng bộ</button></div>
      ${syncInfo.err ? '<p class="muted" id="sync-status" style="margin-top:8px">⚠️ ' + esc(syncInfo.err) + "</p>" : ""}</section>`;
  }
  return head + `<p class="muted" id="sync-status" style="margin-bottom:10px">${esc(syncStatusText())}</p>
    <p class="muted" style="margin-bottom:10px;font-size:.85rem">Tự đồng bộ khi mở app và sau mỗi lần học. Mất mạng vẫn học bình thường, có mạng lại sẽ tự khớp.</p>
    <div class="btn-row"><button type="button" class="btn small" data-act="sync-now">🔄 Đồng bộ ngay</button>
    <button type="button" class="btn small" data-act="sync-off">Tắt trên máy này</button></div></section>`;
}

function enableSync() {
  const el = $("sync-pin");
  const pin = el ? el.value.trim() : "";
  if (!pin) { toast("Nhập mã PIN trước."); return; }
  syncInfo.err = "";
  saveSyncCfg({ pin });
  render();
  runSync(true);
}

// Hẹn đồng bộ sau 4 giây kể từ lần lưu cuối, để một buổi học 20 câu chỉ gọi mạng một lần.
function scheduleSync() {
  if (!syncEnabled()) return;
  clearTimeout(syncInfo.timer);
  syncInfo.timer = setTimeout(() => runSync(false), 4000);
}

async function runSync(manual) {
  const cfg = syncCfg();
  if (!API_URL || !cfg.pin) return;
  if (syncInfo.busy) { syncInfo.pending = true; return; }
  syncInfo.busy = true;
  syncInfo.err = "";
  updateSyncUi();
  try {
    const r = await Sync.run({ url: API_URL, pin: cfg.pin, getLocal: () => state });
    // Trong lúc chờ mạng người dùng có thể đã trả lời thêm câu: gộp vào trạng thái HIỆN TẠI chứ không thay thế.
    const merged = Logic.mergeStates(state, r.merged);
    const sMerged = Logic.stableStringify(merged);
    const changed = sMerged !== Logic.stableStringify(state);
    if (changed) {
      state = merged;
      persist();
      applyVi();
      renderTop();
      const typing = document.activeElement && document.activeElement.id === "sync-pin";
      if (!session && !typing) render();
    }
    // Máy này có thêm thứ mà bản vừa đẩy lên chưa có -> đồng bộ thêm một lượt.
    if (sMerged !== Logic.stableStringify(r.merged)) syncInfo.pending = true;
    saveSyncCfg(Object.assign({}, syncCfg(), { last: Date.now() }));
    if (manual) toast(changed ? "Đã cập nhật tiến độ từ thiết bị khác." : "Đã đồng bộ.");
  } catch (e) {
    syncInfo.err = e && e.message ? e.message : "lỗi không rõ";
    if (/PIN/.test(syncInfo.err)) saveSyncCfg({});   // sai PIN thì bỏ PIN đã lưu để nhập lại
    if (manual) toast("Đồng bộ lỗi: " + syncInfo.err);
    if (!syncEnabled() && view === "stats" && !session) render();
  } finally {
    syncInfo.busy = false;
    updateSyncUi();
    if (syncInfo.pending) { syncInfo.pending = false; scheduleSync(); }
  }
}

// ===== Sự kiện các mục chính =====
document.addEventListener("click", e => {
  const navBtn = e.target.closest("#nav button");
  if (navBtn) { setView(navBtn.dataset.view); return; }

  const el = e.target.closest("#view [data-act]");
  if (!el) return;
  const act = el.dataset.act;
  if (act === "next-node") { const n = nextNode(); n ? startNode(n) : setView("map"); }
  else if (act === "review") startReview();
  else if (act === "mock" || act === "mock-start") { act === "mock" ? setView("mock") : startMock(); }
  else if (act === "mock-set") startMock(Number(el.dataset.n));
  else if (act === "case") startCase(el.dataset.id);
  else if (act === "mock-full") {
    if (confirm("Đây là đề " + Logic.EXAM.questions + " câu, " + Logic.EXAM.minutes + " phút (4 giờ). Đồng hồ chạy ngay khi bắt đầu. Bắt đầu?")) startMock(0, Number(el.dataset.n));
  }
  else if (act === "mock-resume") resumeMock();
  else if (act === "mock-drop") { if (confirm("Bỏ bài thi đang dở? Kết quả sẽ không được lưu.")) { clearMockSession(); render(); } }
  else if (act === "area") startArea(el.dataset.id);
  else if (act === "node") {
    const n = NODE_BY_ID[el.dataset.id];
    if (!Logic.nodeUnlocked(n, NODES, state.nodes)) toast("🔒 Qua màn trước (ít nhất 1 sao) để mở màn này.");
    else startNode(n);
  }
  else if (act === "vi") { state.settings.vi = el.dataset.v === "1"; touchSettings(); applyVi(); save(); render(); }
  else if (act === "goal") { state.settings.goal = Number(el.dataset.v); touchSettings(); save(); render(); }
  else if (act === "clear-flags") { state.flagged = []; save(); render(); }
  else if (act === "sync-on") enableSync();
  else if (act === "sync-now") runSync(true);
  else if (act === "sync-off") { saveSyncCfg({}); syncInfo.err = ""; render(); toast("Đã tắt đồng bộ trên máy này."); }
  else if (act === "export") exportProgress();
  else if (act === "import") importProgress();
  else if (act === "reset") {
    if (confirm("Xóa toàn bộ tiến độ (XP, chuỗi ngày, màn đã qua, câu ôn tập, huy hiệu)? Không thể hoàn tác." + (syncCfg().pin ? " Các thiết bị đã bật đồng bộ cũng sẽ bị xóa." : ""))) {
      const keep = state.settings;
      state = Logic.emptyState();
      state.settings = keep;
      // epoch mới: các máy khác khi đồng bộ sẽ bỏ dữ liệu cũ thay vì làm nó sống lại.
      state.epoch = Date.now();
      save(); render(); toast("Đã xóa tiến độ.");
    }
  }
});

document.addEventListener("change", e => {
  if (e.target.id !== "exam-date") return;
  if (/^\d{4}-\d{2}-\d{2}$/.test(e.target.value)) { state.settings.exam = e.target.value; touchSettings(); save(); render(); }
});

function exportProgress() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "pmp-quest-tien-do-" + today() + ".json";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function importProgress() {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = ".json,application/json";
  input.addEventListener("change", () => {
    const file = input.files && input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const imported = Logic.parseImport(String(reader.result));
      if (!imported) { toast("Tệp không đúng định dạng PMP Quest."); return; }
      if (confirm("Thay toàn bộ tiến độ hiện tại bằng tiến độ trong tệp này?" + (syncCfg().pin ? " Các thiết bị đã bật đồng bộ cũng sẽ bị thay." : ""))) {
        state = imported;
        state.epoch = Date.now();   // nhập tệp = thay thế, kể cả trên các máy khác khi đồng bộ
        save(); applyVi(); render(); toast("Đã nhập tiến độ.");
      }
    };
    reader.readAsText(file);
  });
  input.click();
}

// ===== Màn chơi =====
function startSession(opts) {
  const s = Object.assign({ idx: 0, mistakes: 0, correct: 0, answers: [], locked: false, picked: -1, xp: 0, order: [], timer: null }, opts);
  s.startedAt = Date.now();
  if (s.mode === "mock") {
    s.limit = Logic.mockSeconds(s.qids.length);
    s.deadline = s.startedAt + s.limit * 1000;
    s.ans = s.qids.map(() => null);          // câu trả lời từng câu (số, mảng, hoặc null = chưa làm)
    s.flags = s.qids.map(() => false);       // đánh dấu xem lại
    s.orders = {};                           // thứ tự đáp án cố định từng câu, để quay lại vẫn thấy y như cũ
    s.showGrid = false;
    s.bounds = boundsOf(s.qids);   // đề đầy đủ: phần case study, nghỉ, rồi câu độc lập chia đôi, nghỉ (không có case thì 3 phần 60 câu)
    s.breakStart = 0;
    s.timer = setInterval(tick, 1000);
  }
  session = s;
  $("quiz").hidden = false;
  document.body.classList.add("noscroll");
  saveMockSession();
  renderQuestion();
}

function closeSession() {
  if (session && session.timer) clearInterval(session.timer);
  if (session && session.mode === "mock") clearMockSession();
  session = null;
  $("quiz").hidden = true;
  $("quiz").innerHTML = "";
  document.body.classList.remove("noscroll");
  render();
}

function startNode(n) { startSession({ mode: "node", title: nodeLabel(n), qids: Logic.shuffle(n.qids), nodeId: n.id }); }

function startReview() {
  const ids = dueList().slice(0, 10);
  if (!ids.length) { toast("Chưa có câu nào đến hạn ôn."); return; }
  startSession({ mode: "review", title: "Ôn tập", qids: ids });
}

function startMock(setNo, fullNo) {
  if (loadMockSession() && !confirm("Đang có một bài thi dở. Bắt đầu bài mới sẽ bỏ bài đó. Tiếp tục?")) return;
  if (fullNo) {
    const ids = Logic.fullExams(QUESTIONS, null, CASE_QUESTIONS)[fullNo - 1];
    startSession({ mode: "mock", title: "Thi thật · Đề " + fullNo, qids: ids, fullNo });
  } else if (setNo) {
    const ids = Logic.mockSets(QUESTIONS)[setNo - 1];
    startSession({ mode: "mock", title: "Thi thử · Bộ đề " + setNo, qids: ids, setNo });
  } else {
    startSession({ mode: "mock", title: "Thi thử", qids: Logic.pickMock(QUESTIONS, Logic.mockSize(QUESTIONS.length)) });
  }
}

function startCase(id) {
  const c = CASE_BY_ID[id];
  if (!c) return;
  startSession({ mode: "case", title: c.id + " · " + c.title, qids: CASE_QUESTIONS.filter(q => q.case === id).map(q => q.id), caseId: id });
}

function startArea(a) {
  const ids = Logic.pickArea(state, QUESTIONS, a, 10, today());
  if (!ids.length) { toast("Area này chưa có câu hỏi."); return; }
  startSession({ mode: "area", title: Logic.AREA_SHORT[a], qids: ids, area: a });
}

function tick() {
  if (!session || session.mode !== "mock") return;
  if (session.breakStart) {                       // đang nghỉ: chỉ đếm giờ nghỉ, đồng hồ thi đứng yên
    if (!Logic.BREAK_PAUSES_CLOCK && Date.now() >= session.deadline) { finishMock(); return; }   // hết giờ thi ngay trong giờ nghỉ
    const rest = Logic.BREAK_SECONDS * 1000 - (Date.now() - session.breakStart);
    if (rest <= 0) { endBreak(); return; }
    const b = $("q-break");
    if (b) b.textContent = fmtClock(Math.ceil(rest / 1000));
    const bl = $("q-break-left");
    if (bl && !Logic.BREAK_PAUSES_CLOCK) bl.textContent = fmtClock(Math.max(0, Math.round((session.deadline - Date.now()) / 1000)));
    return;
  }
  const left = Math.max(0, Math.round((session.deadline - Date.now()) / 1000));
  const el = $("q-timer");
  if (el) { el.textContent = fmtClock(left); el.parentElement.classList.toggle("warn", left < 300); }
  if (left <= 0) finishMock();
}

// Màn bản đồ không có mạng: góc trên chỉ hiện số câu đúng / sai tới giờ.
const scoreHtml = s => "✅ " + s.correct + " · ❌ " + s.mistakes;

// Tình huống của một case: đoạn văn song ngữ và bảng số liệu (nếu có). Hiện trên mọi câu thuộc case.
const cellHtml = v => typeof v === "string" ? esc(v) : esc(v.en) + '<span class="vi">' + esc(v.vi) + "</span>";
function caseBodyHtml(c) {
  const paras = c.en.map((p, i) => '<p class="case-en">' + esc(p) + '</p><p class="case-vi vi">' + esc(c.vi[i]) + "</p>").join("");
  const x = c.exhibit;
  const ex = x ? `<div class="case-ex"><div class="case-ex-title">${esc(x.title.en)}<span class="vi">${esc(x.title.vi)}</span></div>
    <div class="case-ex-scroll"><table><thead><tr>${x.head.map(h => "<th>" + cellHtml(h) + "</th>").join("")}</tr></thead>
    <tbody>${x.rows.map(r => "<tr>" + r.map(v => "<td>" + cellHtml(v) + "</td>").join("") + "</tr>").join("")}</tbody></table></div></div>` : "";
  return paras + ex;
}
function casePanelHtml(q, open) {
  const c = CASE_BY_ID[q.case];
  if (!c) return "";
  return `<details class="case"${open ? " open" : ""}><summary>📋 Tình huống ${esc(c.id)}: ${esc(c.title)}</summary><div class="case-body">${caseBodyHtml(c)}</div></details>`;
}
document.addEventListener("toggle", e => {
  const d = e.target;
  if (session && d.classList && d.classList.contains("case") && d.closest("#quiz")) session.caseOpen = d.open;
}, true);

function renderQuestion() {
  const s = session, q = BANK[s.qids[s.idx]];
  if (s.mode === "mock" && s.breakStart) { renderBreak(); return; }
  if (s.mode === "mock" && s.showGrid) { renderGrid(); return; }
  const assign = Logic.isAssign(q), pull = Logic.isPull(q), hot = Logic.isHot(q), prac = Logic.isPrac(q);
  if (pull || prac) {
    // Pull-down / thực hành: thứ tự phương án của từng chỗ trống được xáo (ô điền số thì để trống), cố định trong cả bài thi.
    const ord = (s.mode === "mock" && s.orders[s.idx]) || q.blanks.map(b => b.opts ? Logic.shuffle(b.opts.map((_, i) => i)) : []);
    if (s.mode === "mock") s.orders[s.idx] = ord;
    s.order = ord;
  } else if (hot) {
    s.order = [];                                   // hotspot: các vùng bấm cố định theo hình
  } else if (assign) {
    // Ghép cặp / phân loại: xáo thứ tự các mục; với ghép cặp xáo cả đích để thứ tự không lộ đáp án. Cố định trong cả bài thi.
    const ord = (s.mode === "mock" && s.orders[s.idx]) || { o: Logic.shuffle(q.items.map((_, i) => i)), t: q.type === "match" ? Logic.shuffle(q.targets.map((_, i) => i)) : q.targets.map((_, i) => i) };
    if (s.mode === "mock") s.orders[s.idx] = ord;
    s.order = ord.o; s.torder = ord.t;
  } else {
    s.order = (s.mode === "mock" && s.orders[s.idx]) || Logic.shuffle(q.opts.map((_, i) => i));
    if (s.mode === "mock") s.orders[s.idx] = s.order;
  }
  s.locked = false;
  const saved = s.mode === "mock" ? s.ans[s.idx] : null;     // thi thử: khôi phục lựa chọn đã có khi quay lại câu này
  s.picked = typeof saved === "number" ? saved : -1;
  s.picks = Array.isArray(saved) && !assign && !pull && !hot && !prac ? saved.slice() : [];
  s.prac = prac ? (Array.isArray(saved) && saved.length === q.blanks.length ? saved.slice() : q.blanks.map(b => b.kind === "num" ? "" : -1)) : [];
  s.lastIn = -1;
  s.place = assign ? (Array.isArray(saved) && saved.length === q.items.length ? saved.slice() : q.items.map(() => -1)) : [];
  s.pull = pull ? (Array.isArray(saved) && saved.length === q.blanks.length ? saved.slice() : q.blanks.map(() => -1)) : [];
  s.hot = hot ? (Array.isArray(saved) ? saved.filter(i => Number.isInteger(i) && i >= 0 && i < Logic.hotSpots(q)) : []) : [];
  s.sel = -1;
  const multi = Logic.isMulti(q), need = multi ? q.a.length : 0;
  const nPlaced = prac ? Logic.pracFilled(q, s.prac) : (pull ? s.pull : hot ? s.hot : s.place).filter(x => x >= 0).length;
  const optsHtml = pull || hot || prac ? "" : assign ? assignHtml(q) : `<div class="opts">
          ${s.order.map((orig, di) => `
            <button type="button" class="opt${s.mode === "mock" && (multi ? s.picks.includes(orig) : s.picked === orig) ? " picked" : ""}" data-q="opt" data-i="${di}"${multi ? ` aria-pressed="${s.picks.includes(orig)}"` : ""}>
              <span class="opt-letter">${LETTERS[di]}</span>
              <span class="opt-text"><span class="opt-en">${esc(q.opts[orig].en)}</span><span class="opt-vi vi">${esc(q.opts[orig].vi)}</span></span>
            </button>`).join("")}
        </div>`;
  const sec = s.mode === "mock" ? mockSection(s) : null;
  const last = sec ? s.idx === sec.hi : s.idx === s.qids.length - 1;
  const left = s.mode === "mock" ? Math.max(0, Math.round((s.deadline - Date.now()) / 1000)) : 0;
  const meta = s.mode === "node" ? scoreHtml(s)
    : s.mode === "mock" ? '<span id="q-timer">' + fmtClock(left) + "</span>"
    : (s.idx + 1) + "/" + s.qids.length;

  $("quiz").innerHTML = `
    <div class="quiz-inner">
      <div class="quiz-top">
        <button type="button" class="icon-btn" data-q="quit" aria-label="Thoát">✕</button>
        <div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="${s.qids.length}" aria-valuenow="${s.idx}"><i style="width:${Math.round(100 * s.idx / s.qids.length)}%"></i></div>
        <div class="quiz-meta${left && left < 300 ? " warn" : ""}">${meta}</div>
        ${s.mode === "mock" ? '<button type="button" class="icon-btn" data-q="grid" aria-label="Danh sách câu hỏi" title="Danh sách câu hỏi (G)">▦</button>' : ""}
        <button type="button" class="icon-btn" data-q="vi" aria-label="Bật tắt bản dịch tiếng Việt" title="Bản dịch tiếng Việt">VI</button>
      </div>
      <div class="quiz-body">
        <div class="q-tags">
          <span class="tag dom-${q.domain}">${Logic.DOMAIN_ICON[q.domain]} ${esc(Logic.DOMAIN_SHORT[q.domain])}</span>
          <span class="tag">${Logic.AREA_ICON[q.area]} ${esc(Logic.AREA_SHORT[q.area])}</span>
          <span class="tag">${esc(q.topic)}</span>
          ${prac ? '<span class="tag multi">🧮 Thực hành</span>' : pull ? '<span class="tag multi">🔽 Chọn từ danh sách</span>' : hot ? '<span class="tag multi">🎯 Bấm vào hình</span>' : assign ? '<span class="tag multi">' + (q.type === "match" ? "🧩 Ghép cặp" : "🧲 Phân loại kéo thả") + "</span>" : multi ? '<span class="tag multi">☑ Chọn ' + need + " đáp án</span>" : ""}
          <span class="muted" style="font-size:0.8rem">Câu ${s.idx + 1}/${s.qids.length} · ${esc(s.title)}${sec && sec.n > 1 ? " · Phần " + (sec.k + 1) + "/" + sec.n : ""}${s.mode === "mock" && q.case ? " · Case study" : ""}</span>
        </div>
        ${q.case ? casePanelHtml(q, s.caseOpen !== false) : ""}
        <h2 class="q-en${prac ? " long" : ""}">${esc(q.q.en)}</h2>
        <p class="q-vi vi">${esc(q.q.vi)}</p>
        ${prac ? pracHtml(q) + calcHtml() : pull ? pullHtml(q) : hot ? figureHtml(q) : ""}
        ${optsHtml}
      </div>
      <div class="quiz-foot">
        ${s.mode === "mock" ? `<button type="button" class="btn ghost" data-q="prev" ${s.idx === sec.lo ? "disabled" : ""}>◀ Trước</button>
        <button type="button" class="btn ghost${s.flags[s.idx] ? " on" : ""}" id="q-mark" data-q="mark" aria-pressed="${s.flags[s.idx]}" title="Đánh dấu xem lại (M)">${s.flags[s.idx] ? "🔖 Bỏ dấu" : "🔖 Đánh dấu"}</button>` : ""}
        <button type="button" class="btn primary" id="q-next" data-q="next" ${s.mode === "mock" ? "" : "disabled"}>${s.mode === "mock" ? (last ? (sec.final ? "Xem & nộp bài" : "Xem & kết thúc phần") : "Tiếp ▶") : assign || pull || hot || prac ? "Xác nhận (" + nPlaced + "/" + (pull || prac ? q.blanks.length : hot ? q.a.length : q.items.length) + ")" : multi ? "Xác nhận (0/" + need + ")" : "Xác nhận"}</button>
      </div>
    </div>`;
  if (prac) pracFit();
  $("quiz").scrollTop = 0;
}

function pickOption(di) {
  const s = session;
  if (!s || s.locked || s.showGrid || !$("q-next")) return;
  const q = BANK[s.qids[s.idx]];
  if (Logic.isAssign(q) || Logic.isPull(q) || Logic.isHot(q) || Logic.isPrac(q) || !(di >= 0 && di < q.opts.length)) return;
  const orig = s.order[di];
  if (Logic.isMulti(q)) {
    // Chọn nhiều đáp án: bấm để chọn / bỏ chọn, xác nhận khi đã chọn đủ (thi thử thì chọn tùy ý rồi sang câu tiếp).
    const at = s.picks.indexOf(orig);
    if (at >= 0) s.picks.splice(at, 1); else s.picks.push(orig);
    document.querySelectorAll("#quiz .opt").forEach((b, i) => {
      const on = s.picks.includes(s.order[i]);
      b.classList.toggle("picked", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    const nb = $("q-next"), need = q.a.length;
    if (s.mode === "mock") { s.ans[s.idx] = s.picks.length ? s.picks.slice() : null; saveMockSession(); }
    else { nb.disabled = s.picks.length !== need; nb.textContent = "Xác nhận (" + s.picks.length + "/" + need + ")"; }
    return;
  }
  if (s.mode === "mock") {
    s.picked = s.picked === orig ? -1 : orig;                 // bấm lại đáp án đang chọn thì bỏ chọn
    s.ans[s.idx] = s.picked >= 0 ? s.picked : null;
    document.querySelectorAll("#quiz .opt").forEach((b, i) => b.classList.toggle("picked", s.order[i] === s.picked));
    saveMockSession();
    return;
  }
  // Luyện tập (Học, Ôn tập, PM Area, Case): chạm chỉ chọn, bấm Xác nhận mới chấm và hiện kết quả, đáp án, giải thích.
  if (s.locked) return;
  s.picked = s.picked === orig ? -1 : orig;                   // bấm lại đáp án đang chọn thì bỏ chọn
  document.querySelectorAll("#quiz .opt").forEach((b, i) => { const on = s.order[i] === s.picked; b.classList.toggle("picked", on); b.setAttribute("aria-pressed", on ? "true" : "false"); });
  const nb = $("q-next");
  if (nb) { nb.disabled = s.picked < 0; nb.textContent = "Xác nhận"; }
}

// ===== Ghép cặp / phân loại kéo thả =====
// Trạng thái: s.place[i] = chỉ số đích đã xếp cho mục i (-1 = còn trong khay); s.sel = mục đang được chọn (bấm mục rồi bấm đích).
// Chuột: kéo thả được. Điện thoại: bấm mục rồi bấm đích (kéo thả HTML5 không ổn trên cảm ứng).
// locked = mảng đã chấm: hiện đúng / sai từng mục.
function assignHtml(q, locked) {
  const s = session, match = q.type === "match";
  const done = Array.isArray(locked);
  const chip = (i, placed) => {
    const it = q.items[i];
    const cls = done ? (locked[i] === q.place[i] ? " correct" : " wrong") : (s.sel === i ? " sel" : "");
    return `<button type="button" class="chip${cls}" data-q="${placed ? "unplace" : "pool"}" data-i="${i}" ${done ? "disabled" : 'draggable="true"'}><span class="opt-en">${esc(it.en)}</span><span class="opt-vi vi">${esc(it.vi)}</span></button>`;
  };
  const pool = s.order.filter(i => s.place[i] < 0).map(i => chip(i, false)).join("");
  const slots = s.torder.map(t => {
    const inside = s.order.filter(i => s.place[i] === t).map(i => chip(i, true)).join("");
    return `<div class="slot${done ? " locked" : ""}" data-q="slot" data-t="${t}">
      <div class="slot-label"><span class="opt-en">${esc(q.targets[t].en)}</span><span class="opt-vi vi">${esc(q.targets[t].vi)}</span></div>
      <div class="slot-body">${inside || '<span class="slot-empty">' + (match ? "Ghép mục vào đây" : "Thả mục vào nhóm này") + "</span>"}</div>
    </div>`;
  }).join("");
  const hint = done ? "" : '<p class="assign-hint">' + (match ? "Bấm một mục rồi bấm ô đích để ghép (hoặc kéo thả). Mỗi ô chỉ nhận một mục." : "Bấm một mục rồi bấm nhóm để xếp (hoặc kéo thả). Một nhóm nhận được nhiều mục.") + " Bấm mục đã xếp để gỡ ra.</p>";
  return `<div class="assign ${q.type}${done ? " done" : ""}" id="assign">${hint}
    <div class="pool${s.sel >= 0 ? " armed" : ""}" data-q="pool-area">${pool || '<span class="slot-empty">Đã xếp hết các mục</span>'}</div>
    <div class="slots">${slots}</div></div>`;
}

// "mục → đích; ..." để hiện câu trả lời của người học hoặc đáp án đúng (html = true thì xuống dòng từng cặp).
function assignText(q, place, html) {
  return q.items.map((it, i) => esc(it.en) + " → " + (place[i] >= 0 && place[i] < q.targets.length ? "<b>" + esc(q.targets[place[i]].en) + "</b>" : "(chưa xếp)")).join(html ? "<br>" : "; ");
}

function refreshAssign() {
  const s = session, q = BANK[s.qids[s.idx]];
  const el = $("assign");
  if (!el) return;
  el.outerHTML = assignHtml(q);
  const placed = s.place.filter(x => x >= 0).length;
  if (s.mode === "mock") { s.ans[s.idx] = placed ? s.place.slice() : null; saveMockSession(); }
  else { const nb = $("q-next"); if (nb) { nb.disabled = placed !== q.items.length; nb.textContent = "Xác nhận (" + placed + "/" + q.items.length + ")"; } }
}

// Đặt mục i vào đích t (t = -1: gỡ về khay).
function placeItem(i, t) {
  const s = session;
  if (!s || s.locked || s.showGrid || !$("assign")) return;
  const q = BANK[s.qids[s.idx]];
  if (!Logic.isAssign(q) || !(i >= 0 && i < q.items.length) || !(t >= -1 && t < q.targets.length)) return;
  if (t >= 0 && q.type === "match") { const other = s.place.findIndex((x, k) => x === t && k !== i); if (other >= 0) s.place[other] = -1; }   // ô ghép cặp chỉ nhận một mục
  s.place[i] = t;
  s.sel = -1;
  refreshAssign();
}

// ===== Pull-down (điền chỗ trống bằng danh sách thả xuống) =====
// s.pull[i] = chỉ số phương án đã chọn cho chỗ trống i (-1 = chưa chọn); s.order[i] = thứ tự phương án đã xáo của chỗ trống i.
// locked = mảng đã chấm: hiện đúng / sai từng chỗ trống.
function pullHtml(q, locked) {
  const s = session, done = Array.isArray(locked), withVi = state.settings.vi;
  const fill = (t, f) => esc(t).replace(/\{(\d+)\}/g, (m, n) => f(Number(n) - 1));
  const sel = i => {
    const b = q.blanks[i], cur = done ? locked[i] : s.pull[i];
    const cls = done ? (locked[i] === b.a ? " correct" : " wrong") : "";
    const opts = '<option value="-1"' + (cur < 0 ? " selected" : "") + ">— chọn —</option>" + s.order[i].map(o =>
      '<option value="' + o + '"' + (cur === o ? " selected" : "") + ">" + esc(b.opts[o].en) + (withVi ? " — " + esc(b.opts[o].vi) : "") + "</option>").join("");
    return '<span class="pull-slot"><span class="pull-no">' + (i + 1) + '</span><select class="pull-sel' + cls + '" data-b="' + i + '"' + (done ? " disabled" : "") + ' aria-label="Chỗ trống ' + (i + 1) + '">' + opts + "</select></span>";
  };
  return `<div class="pull${done ? " done" : ""}" id="pull"><p class="pull-en">${fill(q.text.en, sel)}</p><p class="pull-vi vi">${fill(q.text.vi, i => '<b class="pull-mark">(' + (i + 1) + ")</b>")}</p></div>`;
}

// "(1) phương án; (2) ..." để hiện câu trả lời của người học hoặc đáp án đúng (html = true thì xuống dòng từng chỗ trống).
function pullText(q, chosen, html) {
  return q.blanks.map((b, i) => "(" + (i + 1) + ") " + (chosen[i] >= 0 && chosen[i] < b.opts.length ? "<b>" + esc(b.opts[chosen[i]].en) + "</b>" : "(chưa chọn)")).join(html ? "<br>" : "; ");
}

function refreshPull() {
  const s = session;
  if (!s || s.locked || s.showGrid || !$("pull")) return;
  $("pull").outerHTML = pullHtml(BANK[s.qids[s.idx]]);
}

// Người học đổi lựa chọn một chỗ trống (không vẽ lại để hộp chọn không bị đóng giữa chừng).
function onPull(b, v) {
  const s = session;
  if (!s || s.locked || s.showGrid || !$("pull")) return;
  const q = BANK[s.qids[s.idx]];
  if (!Logic.isPull(q) || !(b >= 0 && b < q.blanks.length) || !(v >= -1 && v < q.blanks[b].opts.length)) return;
  s.pull[b] = v;
  const n = s.pull.filter(x => x >= 0).length;
  if (s.mode === "mock") { s.ans[s.idx] = n ? s.pull.slice() : null; saveMockSession(); }
  else { const nb = $("q-next"); if (nb) { nb.disabled = n !== q.blanks.length; nb.textContent = "Xác nhận (" + n + "/" + q.blanks.length + ")"; } }
}

// ===== Thực hành (practicum): bảng số liệu + ô điền số / chọn, có máy tính bấm sẵn =====
// s.prac[k] = ô số: chuỗi người học gõ ("" = chưa nhập); ô chọn: chỉ số phương án (-1 = chưa chọn). s.order[k] = thứ tự phương án đã xáo của ô chọn.
// locked = mảng đã chấm (hoặc câu trả lời trong màn xem lại): hiện đúng / sai từng ô, ô sai kèm đáp án đúng.
const pracNum = v => String(Number(Number(v).toFixed(4)));
function pracVal(b, v) {
  if (b.kind === "num") { const n = Logic.parseNum(v); return isNaN(n) ? "(chưa nhập)" : (typeof v === "number" ? pracNum(v) : String(v).trim()) + (b.unit ? " " + b.unit : ""); }
  return Number.isInteger(v) && v >= 0 && v < b.opts.length ? b.opts[v].en : "(chưa chọn)";
}
function pracHtml(q, locked) {
  const s = session, done = Array.isArray(locked), withVi = state.settings.vi;
  const cell = k => {
    const b = q.blanks[k], cur = done ? locked[k] : s.prac[k];
    const ok = done ? Logic.pracOk(b, cur) : null, cls = done ? (ok ? " correct" : " wrong") : "";
    let ctl;
    if (b.kind === "num") ctl = '<input type="text" inputmode="decimal" autocomplete="off" autocapitalize="off" spellcheck="false" class="prac-in' + cls + '" data-b="' + k + '" value="' + esc(cur == null ? "" : cur) + '"' + (done ? " disabled" : "") + ' placeholder="?" aria-label="' + esc(b.label.en) + '">' + (b.unit ? '<span class="prac-unit">' + esc(b.unit) + "</span>" : "");
    else if (done) ctl = '<span class="prac-pick' + cls + '">' + esc(pracVal(b, cur)) + "</span>";
    else ctl = '<select class="pull-sel prac-sel" data-b="' + k + '" aria-label="' + esc(b.label.en) + '"><option value="-1"' + (cur < 0 ? " selected" : "") + ">— chọn —</option>" + s.order[k].map(o =>
      '<option value="' + o + '"' + (cur === o ? " selected" : "") + ">" + esc(b.opts[o].en) + (withVi ? " — " + esc(b.opts[o].vi) : "") + "</option>").join("") + "</select>";
    const fix = done && !ok ? '<span class="prac-fix">→ ' + esc(pracVal(b, b.a)) + "</span>" : "";
    return '<span class="prac-cell"><span class="pull-no">' + (k + 1) + "</span>" + ctl + fix + "</span>";
  };
  const x = q.sheet, inSheet = new Set([].concat(...(x ? x.rows : [])).filter(v => v && typeof v === "object" && v.b !== undefined).map(v => v.b));
  const sheet = x ? `<div class="case-ex prac-sheet${x.head.length >= 6 ? " dense" : ""}"><div class="case-ex-title">${cellHtml(x.title)}</div><div class="case-ex-scroll"><table><thead><tr>${x.head.map(h => "<th>" + cellHtml(h) + "</th>").join("")}</tr></thead>
    <tbody>${x.rows.map(r => "<tr>" + r.map(v => v && typeof v === "object" && v.b !== undefined ? '<td class="prac-td">' + cell(v.b) + "</td>" : "<td>" + cellHtml(v) + "</td>").join("") + "</tr>").join("")}</tbody></table></div></div>` : "";
  const steps = q.blanks.map((b, k) => inSheet.has(k) ? "" : '<li><div class="prac-label">' + esc(b.label.en) + '<span class="vi">' + esc(b.label.vi) + "</span></div>" + cell(k) + "</li>").join("");
  return `<div class="prac${done ? " done" : ""}" id="prac">${sheet}${steps ? '<ul class="prac-steps">' + steps + "</ul>" : ""}${done ? "" : '<p class="prac-hint">Gõ số vào ô (dùng dấu chấm hoặc phẩy thập phân, làm tròn theo đề; có thể gõ biểu thức như 90/95). Ô có danh sách thì chọn một phương án. Máy tính ở bên dưới.</p>'}</div>`;
}

// "(1) nhãn: giá trị; (2) ..." để hiện câu trả lời của người học hoặc đáp án đúng (html = true thì xuống dòng từng ô).
function pracText(q, chosen, html) {
  return q.blanks.map((b, k) => "(" + (k + 1) + ") " + esc(b.label.en) + ": <b>" + esc(pracVal(b, chosen[k])) + "</b>").join(html ? "<br>" : "; ");
}

function pracSync(q) {
  const s = session, n = Logic.pracFilled(q, s.prac);
  if (s.mode === "mock") { s.ans[s.idx] = n ? s.prac.slice() : null; saveMockSession(); }
  else { const nb = $("q-next"); if (nb) { nb.disabled = n !== q.blanks.length; nb.textContent = "Xác nhận (" + n + "/" + q.blanks.length + ")"; } }
}
function pracCurrent(k, kind) {
  const s = session;
  if (!s || s.locked || s.showGrid || !$("prac")) return null;
  const q = BANK[s.qids[s.idx]];
  return Logic.isPrac(q) && k >= 0 && k < q.blanks.length && q.blanks[k].kind === kind ? q : null;
}
// Người học gõ vào ô số (không vẽ lại để ô không mất con trỏ).
function onPracNum(k, v) {
  const q = pracCurrent(k, "num");
  if (!q) return;
  const s = session;
  s.prac[k] = String(v).slice(0, 24);
  const inp = document.querySelector('#prac input.prac-in[data-b="' + k + '"]');
  if (inp) inp.classList.toggle("invalid", s.prac[k].trim() !== "" && isNaN(Logic.parseNum(s.prac[k])));
  pracSync(q);
}
function onPracPick(k, v) {
  const q = pracCurrent(k, "pick");
  if (!q || !(v >= -1 && v < q.blanks[k].opts.length)) return;
  session.prac[k] = v;
  pracSync(q);
}
function refreshPrac() {
  const s = session;
  if (!s || s.locked || s.showGrid || !$("prac")) return;
  $("prac").outerHTML = pracHtml(BANK[s.qids[s.idx]]);
  pracFit();
}
// Bảng rộng hơn màn hình: thêm dòng nhắc vuốt ngang.
function pracFit() {
  const sc = document.querySelector("#prac .case-ex-scroll");
  if (!sc || document.querySelector("#prac .prac-swipe")) return;
  if (sc.scrollWidth > sc.clientWidth + 2) sc.insertAdjacentHTML("afterend", '<p class="prac-swipe">← vuốt ngang để xem hết bảng →</p>');
}

// Máy tính bấm sẵn (đề thi thật có máy tính trên màn hình). Dùng Logic.evalExpr, không dùng eval.
function calcHtml() {
  const K = [["C", "clr", "fn"], ["⌫", "bs", "fn"], ["(", "(", "fn"], [")", ")", "fn"], ["7", "7"], ["8", "8"], ["9", "9"], ["÷", "/", "op"], ["4", "4"], ["5", "5"], ["6", "6"], ["×", "*", "op"],
    ["1", "1"], ["2", "2"], ["3", "3"], ["−", "-", "op"], ["0", "0"], [".", "."], ["√", "sqrt(", "fn"], ["+", "+", "op"], ["^", "^", "op"], ["→ ô", "put", "fn wide"], ["=", "eq", "eqk"]];
  return '<details class="calc" id="calc"><summary>🧮 Máy tính</summary><input id="calc-d" class="calc-disp" type="text" inputmode="none" autocomplete="off" spellcheck="false" placeholder="0" aria-label="Màn hình máy tính"><div class="calc-keys">' +
    K.map(k => '<button type="button" class="ck ' + (k[2] || "") + '" data-q="calc" data-k="' + k[1] + '">' + k[0] + "</button>").join("") + "</div></details>";
}
function calcEval() {
  const d = $("calc-d");
  if (!d || !d.value.trim()) return NaN;
  const v = Logic.evalExpr(d.value);
  d.classList.toggle("invalid", isNaN(v));
  if (!isNaN(v)) d.value = String(Number(v.toFixed(6)));
  return v;
}
// Điền kết quả vào ô số đang chọn gần nhất (hoặc ô số trống đầu tiên).
function calcPut() {
  const s = session, q = s && BANK[s.qids[s.idx]];
  if (!q || !Logic.isPrac(q) || s.locked) return;
  const v = calcEval();
  if (isNaN(v)) { toast("Chưa có kết quả hợp lệ để điền."); return; }
  const nums = q.blanks.map((b, k) => b.kind === "num" ? k : -1).filter(k => k >= 0);
  const k = s.lastIn >= 0 && nums.includes(s.lastIn) ? s.lastIn : (nums.find(i => !String(s.prac[i]).trim()) ?? nums[0]);
  const inp = document.querySelector('#prac input.prac-in[data-b="' + k + '"]');
  if (!inp) return;
  inp.value = pracNum(v);
  onPracNum(k, inp.value);
  s.lastIn = k;
  toast("Đã điền " + inp.value + " vào ô " + (k + 1) + ".");
}
function calcKey(k) {
  const d = $("calc-d");
  if (!d) return;
  if (k === "clr") { d.value = ""; d.classList.remove("invalid"); }
  else if (k === "bs") d.value = d.value.slice(0, -1);
  else if (k === "eq") calcEval();
  else if (k === "put") calcPut();
  else d.value += { "/": "÷", "*": "×", "-": "−" }[k] || k;
}

// ===== Hotspot (bấm vào hình) =====
// Hình được vẽ từ dữ liệu q.figure (kind chart | grid | network | gantt | flow), không dùng ảnh ngoài. Mỗi vùng bấm có chỉ số
// (xem Logic.hotSpots); s.hot = các vùng đang chọn; locked = mảng đã chấm: vùng đúng xanh, vùng chọn sai đỏ, vùng đúng bị sót nét đứt.
const niceStep = r => { const p = Math.pow(10, Math.floor(Math.log10(r))), m = r / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p; };
const fmtNum = v => String(Number(v.toFixed(2)));
const spotAttr = (i, c, label, svg, extra) => 'class="spot' + (extra ? " " + extra : "") + c + '" data-q="spot" data-i="' + i + '"' + (svg ? ' tabindex="0" role="button"' : "") + ' aria-label="' + esc(label) + '" aria-pressed="' + (/ sel| correct| wrong/.test(c) ? "true" : "false") + '"';

// Tên vùng (để đọc cho người dùng và trong phần giải thích).
function spotName(q, i) {
  const f = q.figure;
  if (f.kind === "chart") return f.x[i];
  if (f.kind === "grid") { const nc = f.cols.length, r = Math.floor(i / nc), c = i % nc; return [f.rows[r] && (f.rowTitle ? f.rowTitle + " " : "") + f.rows[r], (f.colTitle ? f.colTitle + " " : "") + f.cols[c]].filter(Boolean).join(" / "); }
  if (f.kind === "network") return "Hoạt động " + f.nodes[i].id;
  if (f.kind === "gantt") return f.tasks[i].name;
  return f.steps[i].text;
}
const hotText = (q, idxs) => idxs.length ? idxs.map(i => "<b>" + esc(spotName(q, i)) + "</b>").join("; ") : "(chưa chọn)";

function chartFig(f, cls, name) {
  const W = 420, H = 290, L = 48, R = 12, T = 46, B = f.xLabel ? 54 : 38, n = f.x.length, pw = W - L - R, ph = H - T - B, bw = pw / n;
  const all = [].concat(...f.series.map(s => s.values.filter(v => v !== null)), (f.hlines || []).map(h => h.y));
  let lo = f.yMin !== undefined ? f.yMin : Math.min(0, ...all), hi = f.yMax !== undefined ? f.yMax : Math.max(...all);
  const step = niceStep((hi - lo) / 4 || 1);
  if (f.yMin === undefined) lo = Math.floor(lo / step) * step;
  if (f.yMax === undefined) hi = Math.ceil(hi / step) * step;
  if (hi <= lo) hi = lo + step;
  const y = v => T + ph - (v - lo) / (hi - lo) * ph, cx = i => L + bw * (i + 0.5);
  let g = "";
  for (let t = lo; t <= hi + step / 1000; t += step) g += `<line class="fg-grid" x1="${L}" x2="${W - R}" y1="${y(t).toFixed(1)}" y2="${y(t).toFixed(1)}"/><text class="fg-t fg-ty" x="${L - 6}" y="${(y(t) + 4).toFixed(1)}">${fmtNum(t)}</text>`;
  const bars = f.series.map((s, k) => [s, k]).filter(p => p[0].style === "bar"), base = y(Math.max(lo, 0));
  bars.forEach((p, j) => p[0].values.forEach((v, i) => {
    if (v === null) return;
    const w = bw * 0.7 / bars.length, x = cx(i) - bw * 0.35 + j * w;
    g += `<rect class="fg-bar fg-s${p[1]}" x="${x.toFixed(1)}" y="${Math.min(y(v), base).toFixed(1)}" width="${(w - 1).toFixed(1)}" height="${Math.abs(y(v) - base).toFixed(1)}"/>`;
  }));
  f.series.forEach((s, k) => {
    if (s.style === "bar") return;
    let d = "", pen = false;
    s.values.forEach((v, i) => { if (v === null) { pen = false; return; } d += (pen ? "L" : "M") + cx(i).toFixed(1) + "," + y(v).toFixed(1); pen = true; });
    g += `<path class="fg-line fg-s${k}${s.dash ? " dash" : ""}" d="${d}"/>`;
    s.values.forEach((v, i) => { if (v !== null) g += `<circle class="fg-dot fg-s${k}" cx="${cx(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="3"/>`; });
  });
  (f.hlines || []).forEach(h => { g += `<line class="fg-h" x1="${L}" x2="${W - R}" y1="${y(h.y).toFixed(1)}" y2="${y(h.y).toFixed(1)}"/><text class="fg-t fg-hl" x="${W - R - 2}" y="${(y(h.y) - 4).toFixed(1)}">${esc(h.label)}</text>`; });
  f.x.forEach((l, i) => { g += `<text class="fg-t fg-tx${n > 10 ? " small" : ""}" x="${cx(i).toFixed(1)}" y="${T + ph + 15}">${esc(l)}</text>`; });
  if (f.xLabel) g += `<text class="fg-t fg-at" x="${L + pw / 2}" y="${H - 8}">${esc(f.xLabel)}</text>`;
  if (f.yLabel) g += `<text class="fg-t fg-at" transform="rotate(-90)" x="${-(T + ph / 2)}" y="12">${esc(f.yLabel)}</text>`;
  let lx = L, ly = 12;
  f.series.forEach((s, k) => {
    const w = 7 * s.name.length + 30;
    if (lx + w > W - R && lx > L) { lx = L; ly += 16; }
    g += s.style === "bar" ? `<rect class="fg-bar fg-s${k}" x="${lx}" y="${ly - 8}" width="12" height="9"/>` : `<line class="fg-line fg-s${k}${s.dash ? " dash" : ""}" x1="${lx}" x2="${lx + 14}" y1="${ly - 4}" y2="${ly - 4}"/>`;
    g += `<text class="fg-t fg-lg" x="${lx + 19}" y="${ly}">${esc(s.name)}</text>`;
    lx += w;
  });
  f.x.forEach((l, i) => { g += `<g ${spotAttr(i, cls(i), name(i), true)}><rect class="hit" x="${(L + bw * i).toFixed(1)}" y="${T}" width="${bw.toFixed(1)}" height="${ph}"/></g>`; });
  return `<div class="fg-scroll"><svg class="fg-svg" viewBox="0 0 ${W} ${H}" style="min-width:${Math.max(0, n * 30 + 50)}px" role="group" aria-label="${esc(f.title.en)}">${g}</svg></div>`;
}

function networkFig(f, cls, name) {
  const idx = {}, preds = f.nodes.map(() => []);
  f.nodes.forEach((n, i) => { idx[n.id] = i; });
  f.edges.forEach(e => preds[idx[e[1]]].push(idx[e[0]]));
  const lvl = f.nodes.map(() => -1);
  const get = i => lvl[i] >= 0 ? lvl[i] : (lvl[i] = preds[i].length ? 1 + Math.max(...preds[i].map(get)) : 0);
  f.nodes.forEach((_, i) => get(i));
  const nl = Math.max(...lvl) + 1, byLvl = Array.from({ length: nl }, () => []);
  f.nodes.forEach((_, i) => byLvl[lvl[i]].push(i));
  const W = 420, nw = 62, nh = 40, rowH = 78, rows = Math.max(...byLvl.map(l => l.length)), H = rows * rowH + 16, gap = nl > 1 ? (W - 20 - nw) / (nl - 1) : 0;
  const pos = f.nodes.map(() => null);
  byLvl.forEach((l, k) => l.forEach((i, j) => { pos[i] = { x: 10 + k * gap, y: (H * (j + 1)) / (l.length + 1) - nh / 2 - 6 }; }));
  let g = '<defs><marker id="fg-arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path class="fg-arrow" d="M0,0 L8,4 L0,8 z"/></marker></defs>';
  f.edges.forEach(e => {
    const a = pos[idx[e[0]]], b = pos[idx[e[1]]], x1 = a.x + nw, y1 = a.y + nh / 2, x2 = b.x, y2 = b.y + nh / 2, dx = Math.max(10, (x2 - x1) / 2);
    g += `<path class="fg-edge" d="M${x1.toFixed(1)},${y1.toFixed(1)} C${(x1 + dx).toFixed(1)},${y1.toFixed(1)} ${(x2 - dx).toFixed(1)},${y2.toFixed(1)} ${(x2 - 2).toFixed(1)},${y2.toFixed(1)}" marker-end="url(#fg-arr)"/>`;
  });
  f.nodes.forEach((n, i) => {
    const p = pos[i];
    g += `<rect class="fg-node" x="${p.x.toFixed(1)}" y="${p.y.toFixed(1)}" width="${nw}" height="${nh}" rx="7"/><text class="fg-t fg-nid" x="${(p.x + nw / 2).toFixed(1)}" y="${(p.y + 17).toFixed(1)}">${esc(n.id)}</text><text class="fg-t fg-nd" x="${(p.x + nw / 2).toFixed(1)}" y="${(p.y + 32).toFixed(1)}">${n.d} ${esc(f.unit || "")}</text>`;
    if (n.sub) g += `<text class="fg-t fg-sub" x="${(p.x + nw / 2).toFixed(1)}" y="${(p.y + nh + 13).toFixed(1)}">${esc(n.sub)}</text>`;
  });
  f.nodes.forEach((n, i) => { const p = pos[i]; g += `<g ${spotAttr(i, cls(i), name(i), true)}><rect class="hit" x="${(p.x - 4).toFixed(1)}" y="${(p.y - 4).toFixed(1)}" width="${nw + 8}" height="${nh + 8 + (n.sub ? 16 : 0)}" rx="9"/></g>`; });
  return `<svg class="fg-svg" viewBox="0 0 ${W} ${H}" role="group" aria-label="${esc(f.title.en)}">${g}</svg>`;
}

function ganttFig(f, cls, name) {
  const wk = f.weeks, pc = v => (100 * v / wk).toFixed(3) + "%";
  const ticks = Array.from({ length: wk }, (_, i) => `<i style="left:${pc(i)};width:${pc(1)}">${i + 1}</i>`).join("");
  const lines = (f.marks || []).map(m => `<u class="g-mark" style="left:${pc(m.at)}"></u>`).join("");
  const lbls = (f.marks || []).map(m => `<em class="g-mlabel" style="left:${pc(m.at)}">${esc(m.label)}</em>`).join("");
  const rows = f.tasks.map((t, i) => `<button type="button" ${spotAttr(i, cls(i), name(i), false, "g-row")}><span class="g-name">${esc(t.name)}${t.who ? "<small>" + esc(t.who) + "</small>" : ""}</span><span class="g-track">${lines}<i class="g-bar" style="left:${pc(t.start)};width:${pc(t.len)}">${t.done ? '<b style="width:' + (100 * t.done).toFixed(1) + '%"></b>' : ""}</i></span></button>`).join("");
  return `<div class="gantt"><div class="g-head"><span class="g-name">${esc(f.unit === "week" ? "Week" : f.unit || "")}</span><span class="g-track g-scale">${ticks}${lbls}</span></div>${rows}</div>`;
}

function gridFig(f, cls, name) {
  const nc = f.cols.length, hasRow = f.rows.some(r => r);
  let out = (f.colTitle ? `<div class="fg-colt" style="grid-column:${hasRow ? 2 : 1} / -1">${esc(f.colTitle)}</div>` : "") + (hasRow ? `<div class="fg-corner">${esc(f.rowTitle || "")}</div>` : "") + f.cols.map(c => `<div class="fg-colh">${esc(c)}</div>`).join("");
  f.rows.forEach((r, ri) => {
    if (hasRow) out += `<div class="fg-rowl">${esc(r)}</div>`;
    f.cols.forEach((c, ci) => {
      const i = ri * nc + ci, h = f.heat ? f.heat[ri][ci] : 0;
      out += `<button type="button" ${spotAttr(i, cls(i), name(i), false, "gcell heat-" + h)}>${f.cells[ri][ci].map(x => '<span class="gchip">' + esc(x) + "</span>").join("")}</button>`;
    });
  });
  return `<div class="fgrid" style="grid-template-columns:${hasRow ? "minmax(56px,auto) " : ""}repeat(${nc},minmax(0,1fr))">${out}</div>`;
}

function flowFig(f, cls, name) {
  return '<div class="fflow">' + f.steps.map((s, i) => (i ? '<span class="farrow" aria-hidden="true">↓</span>' : "") +
    `<button type="button" ${spotAttr(i, cls(i), name(i), false, "fstep")}><b>${i + 1}</b><span>${esc(s.text)}${s.sub ? "<small>" + esc(s.sub) + "</small>" : ""}</span></button>`).join("") + "</div>";
}

function figureHtml(q, locked) {
  const s = session, f = q.figure, done = Array.isArray(locked), sel = done ? locked : s.hot;
  const cls = i => done ? (q.a.includes(i) ? (sel.includes(i) ? " correct" : " missed") : sel.includes(i) ? " wrong" : "") : (sel.includes(i) ? " sel" : "");
  const draw = { chart: chartFig, grid: gridFig, network: networkFig, gantt: ganttFig, flow: flowFig }[f.kind];
  const hint = done ? "" : '<p class="assign-hint">Bấm vào ' + (q.a.length > 1 ? q.a.length + " vùng" : "một vùng") + " trên hình để chọn; bấm lại để bỏ chọn" + (q.a.length > 1 ? ". Chọn thêm vùng mới thì vùng chọn đầu tiên bị thay." : ".") + (f.kind === "chart" && f.x.length * 30 + 50 > 330 ? " Biểu đồ rộng hơn màn hình: vuốt ngang để xem hết." : "") + "</p>";
  return `<figure class="fig fig-${f.kind}${done ? " done" : ""}" id="fig"><figcaption>${esc(f.title.en)}<span class="vi">${esc(f.title.vi)}</span></figcaption>${draw(f, cls, i => spotName(q, i))}${hint}</figure>`;
}

// Bấm một vùng trên hình: chọn / bỏ chọn; chọn quá số vùng cần thì bỏ vùng chọn sớm nhất (một vùng thì thay luôn).
function pickSpot(i) {
  const s = session;
  if (!s || s.locked || s.showGrid || !$("fig")) return;
  const q = BANK[s.qids[s.idx]];
  if (!Logic.isHot(q) || !(i >= 0 && i < Logic.hotSpots(q))) return;
  const at = s.hot.indexOf(i);
  if (at >= 0) s.hot.splice(at, 1);
  else { s.hot.push(i); while (s.hot.length > q.a.length) s.hot.shift(); }
  const hadFocus = document.activeElement && document.activeElement.closest && document.activeElement.closest("#fig");
  $("fig").outerHTML = figureHtml(q);
  if (hadFocus) { const el = document.querySelector('#fig [data-i="' + i + '"]'); if (el) el.focus({ preventScroll: true }); }
  const n = s.hot.length;
  if (s.mode === "mock") { s.ans[s.idx] = n ? s.hot.slice().sort((a, b) => a - b) : null; saveMockSession(); }
  else { const nb = $("q-next"); if (nb) { nb.disabled = n !== q.a.length; nb.textContent = "Xác nhận (" + n + "/" + q.a.length + ")"; } }
}

function recordAnswer(q, correct) {
  const t = today();
  const day = state.days[t] || (state.days[t] = { answered: 0, correct: 0 });
  day.answered++;
  if (correct) day.correct++;
  state.cards[q.id] = Logic.applyAnswer(state.cards[q.id], correct, t);
  state.cards[q.id].t = Date.now();
}

function answerNow(q, chosen) {
  const s = session;
  s.locked = true;
  const assign = Logic.isAssign(q), pull = Logic.isPull(q), hot = Logic.isHot(q), prac = Logic.isPrac(q);
  const chosenArr = Array.isArray(chosen) ? chosen : [chosen];
  const correct = Logic.isCorrect(q, chosen);
  s.answers.push({ id: q.id, chosen, correct });
  recordAnswer(q, correct);

  let gained = 0;
  if (correct) { s.correct++; gained = s.mode === "node" ? 10 : 5; }
  else s.mistakes++;
  state.xp += gained;
  s.xp += gained;
  s.xp += checkDailyGoal();
  checkBadges();
  save();
  renderTop();

  const want = Logic.correctSet(q);
  const correctDis = assign || pull || hot || prac ? [] : want.map(o => s.order.indexOf(o)).sort((x, y) => x - y);
  if (prac) {
    $("prac").outerHTML = pracHtml(q, chosen);                // tô xanh / đỏ từng ô, ô sai kèm đáp án
    if ($("calc")) $("calc").remove();
  } else if (assign) {
    $("assign").outerHTML = assignHtml(q, chosen);            // tô xanh / đỏ từng mục đã xếp
  } else if (pull) {
    $("pull").outerHTML = pullHtml(q, chosen);                // tô xanh / đỏ từng chỗ trống
  } else if (hot) {
    $("fig").outerHTML = figureHtml(q, chosen);               // tô xanh / đỏ các vùng
  } else document.querySelectorAll("#quiz .opt").forEach((b, i) => {
    b.disabled = true;
    const isWant = want.includes(s.order[i]), isPicked = chosenArr.includes(s.order[i]);
    b.classList.remove("picked");
    if (isWant) b.classList.add("correct");
    if (isWant && !isPicked) b.classList.add("missed");      // đáp án đúng mà bạn bỏ sót
    else if (!isWant && isPicked) b.classList.add("wrong");
  });
  const flagged = state.flagged.includes(q.id);
  const rightN = assign ? Logic.assignScore(q, chosen) : 0;
  const title = correct ? "✅ Chính xác! +" + gained + " XP"
    : prac ? "❌ Chưa đúng: đúng " + Logic.pracScore(q, chosen) + "/" + q.blanks.length + " ô (phải đúng cả " + q.blanks.length + " ô mới được tính)"
    : hot ? "❌ Chưa đúng: phải bấm đúng " + (q.a.length > 1 ? "cả " + q.a.length + " vùng" : "vùng đúng")
    : pull ? "❌ Chưa đúng: đúng " + Logic.pullScore(q, chosen) + "/" + q.blanks.length + " chỗ trống (phải đúng cả " + q.blanks.length + " chỗ trống mới được tính)"
    : assign ? "❌ Chưa đúng: xếp đúng " + rightN + "/" + q.items.length + " mục (phải đúng cả " + q.items.length + " mục mới được tính)"
    : "❌ Chưa đúng. Đáp án đúng là " + correctDis.map(i => LETTERS[i]).join(", ") + (want.length > 1 ? " (phải chọn đúng và đủ " + want.length + " đáp án)" : "");
  $("quiz").querySelector(".quiz-body").insertAdjacentHTML("beforeend", `
    <div class="feedback ${correct ? "ok" : "bad"}" role="status">
      <div class="fb-title">${title}</div>
      ${prac && !correct ? '<div class="exp">Đáp án đúng:<br>' + pracText(q, Logic.correctSet(q), true) + "</div>" : ""}
      ${assign && !correct ? '<div class="exp">Đáp án đúng:<br>' + assignText(q, q.place, true) + "</div>" : ""}
      ${pull && !correct ? '<div class="exp">Đáp án đúng:<br>' + pullText(q, Logic.correctSet(q), true) + "</div>" : ""}
      ${hot && !correct ? '<div class="exp">Vùng đúng: ' + hotText(q, q.a) + "</div>" : ""}
      <div class="exp">${esc(q.exp)}</div>
      <div class="fb-actions"><button type="button" class="btn small" data-q="flag" data-id="${q.id}" ${flagged ? "disabled" : ""}>${flagged ? "🚩 Đã báo" : "🚩 Báo câu sai"}</button></div>
    </div>`);

  const next = $("q-next");
  next.textContent = s.idx === s.qids.length - 1 ? "Xem kết quả" : "Tiếp tục";
  next.disabled = false;
  next.focus();
  $("quiz").querySelector(".feedback").scrollIntoView({ block: "nearest", behavior: "smooth" });
}

function goNext(skipped) {
  const s = session;
  if (!s) return;
  const cur = BANK[s.qids[s.idx]];
  if (s.mode !== "mock" && Logic.isAssign(cur) && !s.locked) {
    if (s.place.every(x => x >= 0)) answerNow(cur, s.place.slice());      // nút Xác nhận: phải xếp hết các mục
    return;
  }
  if (s.mode !== "mock" && Logic.isPrac(cur) && !s.locked) {
    if (Logic.pracFilled(cur, s.prac) === cur.blanks.length) answerNow(cur, s.prac.slice());   // nút Xác nhận: phải điền hết các ô
    return;
  }
  if (s.mode !== "mock" && Logic.isHot(cur) && !s.locked) {
    if (s.hot.length === cur.a.length) answerNow(cur, s.hot.slice().sort((a, b) => a - b));   // nút Xác nhận: phải chọn đủ số vùng
    return;
  }
  if (s.mode !== "mock" && Logic.isPull(cur) && !s.locked) {
    if (s.pull.every(x => x >= 0)) answerNow(cur, s.pull.slice());        // nút Xác nhận: phải chọn hết các chỗ trống
    return;
  }
  if (s.mode !== "mock" && Logic.isMulti(cur) && !s.locked) {
    if (s.picks.length === cur.a.length) answerNow(cur, s.picks.slice());   // nút Xác nhận
    return;
  }
  if (s.mode !== "mock" && !s.locked) {                                      // câu một đáp án: nút Xác nhận
    if (s.picked >= 0) answerNow(cur, s.picked);
    return;
  }
  if (s.mode === "mock") { mockGo(1); return; }
  s.idx++;
  if (s.idx >= s.qids.length) s.mode === "node" ? finishNode() : s.mode === "area" ? finishArea() : s.mode === "case" ? finishCase() : finishReview();
  else renderQuestion();
}

// ===== Thi thử: điều hướng, đánh dấu xem lại, lưới câu hỏi, giờ nghỉ, nộp bài =====
function mockStats(s) {
  const sec = mockSection(s), idxs = [];
  for (let i = sec.lo; i <= sec.hi; i++) idxs.push(i);
  return {
    done: s.ans.filter(ansDone).length, un: s.ans.filter(x => !ansDone(x)).length, flagged: s.flags.filter(Boolean).length,           // cả bài
    secDone: idxs.filter(i => ansDone(s.ans[i])).length, secUn: idxs.filter(i => !ansDone(s.ans[i])).length, secFlagged: idxs.filter(i => s.flags[i]).length   // phần đang làm
  };
}

// Phần hiện tại của bài thi: k (từ 0), n phần, [lo, hi] là chỉ số câu đầu / cuối của phần, final = phần cuối.
function mockSection(s) {
  const b = s.bounds, n = b.length - 1;
  let k = 0;
  while (k < n - 1 && s.idx >= b[k + 1]) k++;
  return { k, n, lo: b[k], hi: b[k + 1] - 1, final: k === n - 1 };
}

function mockGo(delta) {
  const s = session;
  if (!s || s.mode !== "mock") return;
  const sec = mockSection(s);
  if (delta > 0 && s.idx === sec.hi) { s.showGrid = true; renderQuestion(); return; }   // hết phần: mở màn tổng kết (kết thúc phần hoặc nộp bài)
  s.idx = Math.max(sec.lo, Math.min(sec.hi, s.idx + delta));
  saveMockSession();
  renderQuestion();
}

function markCurrent() {
  const s = session;
  if (!s || s.mode !== "mock" || s.showGrid || s.breakStart) return;
  s.flags[s.idx] = !s.flags[s.idx];
  saveMockSession();
  const b = $("q-mark");
  if (b) { b.classList.toggle("on", s.flags[s.idx]); b.setAttribute("aria-pressed", String(s.flags[s.idx])); b.textContent = s.flags[s.idx] ? "🔖 Bỏ dấu" : "🔖 Đánh dấu"; }
}

function toggleGrid(open) {
  const s = session;
  if (!s || s.mode !== "mock" || s.breakStart) return;
  s.showGrid = open === undefined ? !s.showGrid : open;
  renderQuestion();
}

function jumpTo(i) {
  const s = session;
  if (!s || s.mode !== "mock") return;
  const sec = mockSection(s);
  if (i < sec.lo || i > sec.hi) return;           // đã kết thúc phần trước thì không quay lại được
  s.idx = i;
  s.showGrid = false;
  saveMockSession();
  renderQuestion();
}

// Nhảy tới câu kế tiếp (vòng lại từ đầu phần) thỏa điều kiện: chưa làm hoặc đã đánh dấu. Chỉ trong phần hiện tại.
function jumpToNext(kind) {
  const s = session, sec = mockSection(s), len = sec.hi - sec.lo + 1;
  for (let k = 1; k <= len; k++) {
    const i = sec.lo + (s.idx - sec.lo + k) % len;
    if (kind === "mark" ? s.flags[i] : !ansDone(s.ans[i])) { jumpTo(i); return; }
  }
}

function submitMock() {
  const s = session;
  if (!s || s.mode !== "mock" || !mockSection(s).final) return;
  const st = mockStats(s);
  const msg = "Nộp bài thi?" + (st.un ? "\nCòn " + st.un + " câu chưa làm (tính là sai)." : "") + (st.flagged ? "\nCòn " + st.flagged + " câu đang đánh dấu xem lại." : "") + "\nNộp rồi không sửa được.";
  if (confirm(msg)) finishMock();
}

// Kết thúc một phần để vào giờ nghỉ. Như thi thật: đã kết thúc phần thì không quay lại sửa được.
function endSection() {
  const s = session;
  if (!s || s.mode !== "mock") return;
  const sec = mockSection(s);
  if (sec.final) return;
  const st = mockStats(s);
  const msg = "Kết thúc phần " + (sec.k + 1) + "/" + sec.n + " và vào giờ nghỉ?" + (st.secUn ? "\nCòn " + st.secUn + " câu chưa làm trong phần này." : "") + (st.secFlagged ? "\nCòn " + st.secFlagged + " câu đang đánh dấu." : "") + "\nSẽ không quay lại phần này được.";
  if (!confirm(msg)) return;
  s.showGrid = false;
  s.idx = sec.hi + 1;                              // câu đầu của phần sau
  s.breakStart = Date.now();                       // đồng hồ thi dừng từ lúc này
  saveMockSession();
  renderQuestion();
}

function endBreak() {
  const s = session;
  if (!s || s.mode !== "mock" || !s.breakStart) return;
  if (Logic.BREAK_PAUSES_CLOCK) s.deadline += Math.min(Logic.BREAK_SECONDS * 1000, Date.now() - s.breakStart);   // chỉ cộng giờ nghỉ vào hạn thi nếu đồng hồ dừng khi nghỉ
  s.breakStart = 0;
  saveMockSession();
  renderQuestion();
}

function renderBreak() {
  const s = session, sec = mockSection(s);
  const rest = Math.max(0, Math.ceil((Logic.BREAK_SECONDS * 1000 - (Date.now() - s.breakStart)) / 1000));
  const left = Math.max(0, Math.round((s.deadline - (Logic.BREAK_PAUSES_CLOCK ? s.breakStart : Date.now())) / 1000));
  $("quiz").innerHTML = `<div class="quiz-inner"><div class="result">
    <div class="big">☕</div>
    <h2>Giờ nghỉ</h2>
    <div class="score" id="q-break">${fmtClock(rest)}</div>
    <p class="sub">${Logic.BREAK_PAUSES_CLOCK ? "Đồng hồ thi đang dừng." : "Đồng hồ thi vẫn chạy (240 phút đã gồm cả giờ nghỉ)."} Thời gian làm bài còn lại: <b id="q-break-left">${fmtClock(left)}</b>.</p>
    <p class="sub">Hết giờ nghỉ bài thi tự tiếp tục. Tiếp theo là phần ${sec.k + 1}/${sec.n} (câu ${sec.lo + 1} đến ${sec.hi + 1}); không quay lại các phần trước được.</p>
    <div class="result-actions"><button type="button" class="btn primary" data-q="endbreak">▶ Làm tiếp ngay</button></div>
  </div></div>`;
}

function renderGrid() {
  const s = session, st = mockStats(s), sec = mockSection(s);
  const left = Math.max(0, Math.round((s.deadline - Date.now()) / 1000));
  let cells = "";
  for (let i = sec.lo; i <= sec.hi; i++) {
    cells += `<button type="button" class="cell${ansDone(s.ans[i]) ? " done" : ""}${s.flags[i] ? " flag" : ""}${i === s.idx ? " cur" : ""}" data-q="goto" data-i="${i}" aria-label="Câu ${i + 1}${ansDone(s.ans[i]) ? ", đã làm" : ", chưa làm"}${s.flags[i] ? ", đánh dấu" : ""}">${i + 1}</button>`;
  }
  const multiSec = sec.n > 1;
  $("quiz").innerHTML = `
    <div class="quiz-inner">
      <div class="quiz-top">
        <button type="button" class="icon-btn" data-q="quit" aria-label="Thoát">✕</button>
        <div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="${s.qids.length}" aria-valuenow="${st.done}"><i style="width:${Math.round(100 * st.done / s.qids.length)}%"></i></div>
        <div class="quiz-meta${left < 300 ? " warn" : ""}"><span id="q-timer">${fmtClock(left)}</span></div>
        <button type="button" class="icon-btn" data-q="vi" aria-label="Bật tắt bản dịch tiếng Việt" title="Bản dịch tiếng Việt">VI</button>
      </div>
      <div class="quiz-body">
        <h2 class="q-en">${multiSec ? "Phần " + (sec.k + 1) + "/" + sec.n + " · câu " + (sec.lo + 1) + " đến " + (sec.hi + 1) : "Danh sách câu hỏi"}</h2>
        <p class="grid-sum"><b>${st.secDone}</b>/${sec.hi - sec.lo + 1} đã làm · <b>${st.secUn}</b> chưa làm · 🔖 <b>${st.secFlagged}</b> đánh dấu${multiSec ? " (trong phần này; cả bài đã làm " + st.done + "/" + s.qids.length + ")" : ""}</p>
        <div class="btn-row">
          <button type="button" class="btn small" data-q="jump-unans" ${st.secUn ? "" : "disabled"}>Đến câu chưa làm</button>
          <button type="button" class="btn small" data-q="jump-mark" ${st.secFlagged ? "" : "disabled"}>Đến câu đánh dấu</button>
        </div>
        <div class="grid-cells">${cells}</div>
        <p class="grid-legend"><span class="cell done">&nbsp;</span> đã làm · <span class="cell">&nbsp;</span> chưa làm · 🔖 đánh dấu xem lại · viền đậm là câu đang xem</p>
        ${multiSec && !sec.final ? '<p class="grid-legend">Kết thúc phần để vào giờ nghỉ tối đa ' + Math.round(Logic.BREAK_SECONDS / 60) + " phút (" + (Logic.BREAK_PAUSES_CLOCK ? "đồng hồ thi dừng" : "đồng hồ thi vẫn chạy") + "). Sau đó không quay lại phần này được.</p>" : ""}
      </div>
      <div class="quiz-foot">
        <button type="button" class="btn ghost" data-q="grid">Quay lại làm tiếp</button>
        ${sec.final ? '<button type="button" class="btn primary" data-q="submit">Nộp bài</button>' : '<button type="button" class="btn primary" data-q="endsec">Kết thúc phần ' + (sec.k + 1) + "</button>"}
      </div>
    </div>`;
  $("quiz").scrollTop = 0;
}

function resultShell(inner) {
  $("quiz").innerHTML = '<div class="quiz-inner"><div class="result">' + inner + "</div></div>";
  $("quiz").scrollTop = 0;
}

function finishNode() {
  const s = session;
  const stars = Logic.stars(s.mistakes);
  const prev = (state.nodes[s.nodeId] && state.nodes[s.nodeId].stars) || 0;
  if (stars > prev) {
    const bonus = (stars - prev) * 10;
    state.nodes[s.nodeId] = { stars, date: today() };
    state.xp += bonus;
    s.xp += bonus;
  }
  checkBadges();
  save();
  renderTop();

  const node = NODE_BY_ID[s.nodeId];
  const nextN = NODES.find(n => n.domain === node.domain && n.index === node.index + 1);
  resultShell(`
    <div class="big">🎉</div>
    <h2>Hoàn thành màn!</h2>
    <div class="result-stars">${starsHtml(stars)}</div>
    <p class="sub">${esc(s.title)} · ${s.correct}/${s.answers.length} câu đúng · +${s.xp} XP</p>
    ${stars < 3 ? '<p class="sub">Chơi lại màn này để lấy thêm sao. Câu sai đã được thêm vào mục Ôn tập.</p>' : ""}
    <div class="result-actions">
      ${nextN ? '<button type="button" class="btn primary" data-q="nextnode" data-id="' + nextN.id + '">▶ Màn tiếp theo</button>' : ""}
      <button type="button" class="btn${nextN ? "" : " primary"}" data-q="again">🔁 Chơi lại màn này</button>
      <button type="button" class="btn" data-q="to-map">🗺️ Về bản đồ</button>
    </div>`);
}

function finishReview() {
  const s = session;
  checkBadges();
  save();
  renderTop();
  const more = dueList().length;
  resultShell(`
    <div class="big">🔁</div>
    <h2>Ôn xong!</h2>
    <p class="sub">${s.correct}/${s.answers.length} câu đúng · +${s.xp} XP</p>
    <p class="sub">${more ? "Còn " + more + " câu đến hạn ôn." : "Hôm nay không còn câu nào đến hạn."}</p>
    <div class="result-actions">
      ${more ? '<button type="button" class="btn primary" data-q="review-again">Ôn tiếp</button>' : ""}
      <button type="button" class="btn${more ? "" : " primary"}" data-q="to-home">🏠 Về trang chủ</button>
    </div>`);
}

function finishArea() {
  const s = session;
  checkBadges();
  save();
  renderTop();
  const as = Logic.areaStats(state, QUESTIONS)[s.area];
  resultShell(`
    <div class="big">${Logic.AREA_ICON[s.area]}</div>
    <h2>Xong lượt luyện ${esc(Logic.AREA_SHORT[s.area])}</h2>
    <p class="sub">${s.correct}/${s.answers.length} câu đúng · +${s.xp} XP</p>
    <p class="sub">Area này: đã làm ${as.seen}/${as.total} câu, đã thuộc ${as.mastered}. Câu sai đã được thêm vào mục Ôn tập.</p>
    <div class="result-actions">
      <button type="button" class="btn primary" data-q="area-again">Luyện tiếp area này</button>
      <button type="button" class="btn" data-q="to-area">🧭 Chọn area khác</button>
    </div>`);
}

function finishCase() {
  const s = session;
  checkBadges();
  save();
  renderTop();
  const c = CASE_BY_ID[s.caseId], at = CASE_LIST.findIndex(x => x.id === s.caseId), next = CASE_LIST[at + 1];
  resultShell(`
    <div class="big">📋</div>
    <h2>Xong case ${esc(c.id)}</h2>
    <p class="sub">${esc(c.title)} · ${s.correct}/${s.answers.length} câu đúng · +${s.xp} XP</p>
    <p class="sub">Câu sai đã được thêm vào mục Ôn tập (kèm tình huống).</p>
    <div class="result-actions">
      ${next ? '<button type="button" class="btn primary" data-q="case-next" data-id="' + next.id + '">▶ Case tiếp theo</button>' : ""}
      <button type="button" class="btn${next ? "" : " primary"}" data-q="case-again">🔁 Làm lại case này</button>
      <button type="button" class="btn" data-q="to-mock">📋 Về danh sách case</button>
    </div>`);
}

// Câu đã được trả lời: một đáp án (số >= 0) hoặc chọn nhiều (mảng không rỗng).
const hasAnswer = a => Array.isArray(a.chosen) ? a.chosen.length > 0 : a.chosen >= 0;

function finishMock() {
  const s = session;
  if (!s) return;
  clearInterval(s.timer);
  s.timer = null;

  // Chấm từ các lựa chọn hiện có; câu chưa làm tính là sai.
  s.answers = s.qids.map((id, i) => {
    const q = BANK[id], c = s.ans[i];
    const chosen = ansDone(c) ? c : Logic.isMulti(q) || Logic.isAssign(q) || Logic.isPull(q) || Logic.isHot(q) || Logic.isPrac(q) ? [] : -1;
    return { id, chosen, correct: Logic.isCorrect(q, chosen) };
  });

  const byDomain = {};
  Logic.DOMAINS.forEach(d => { byDomain[d] = { c: 0, t: 0 }; });
  let correct = 0;
  s.answers.forEach(a => {
    const q = BANK[a.id];
    byDomain[q.domain].t++;
    if (a.correct) { byDomain[q.domain].c++; correct++; }
    if (hasAnswer(a)) recordAnswer(q, a.correct);
  });
  const xp = correct * 3;
  state.xp += xp;
  const secs = Math.min(s.limit, Math.round((Date.now() - s.startedAt) / 1000));
  const rec = { date: today(), total: s.answers.length, correct, secs, byDomain };
  if (s.setNo) rec.set = s.setNo;
  if (s.fullNo) rec.full = s.fullNo;
  clearMockSession();
  state.mocks.push(rec);
  state.mocks = state.mocks.slice(-Logic.MOCK_KEEP);
  s.xp = xp + checkDailyGoal();
  checkBadges();
  save();
  renderTop();

  const total = s.answers.length, score = pct(correct, total);
  const domRows = Logic.DOMAINS.filter(d => byDomain[d].t).map(d =>
    `<tr><td>${Logic.DOMAIN_ICON[d]} ${esc(Logic.DOMAIN_SHORT[d])}</td><td>${byDomain[d].c}/${byDomain[d].t}</td><td><b>${pct(byDomain[d].c, byDomain[d].t)}%</b></td></tr>`).join("");
  const wrong = s.answers.filter(a => !a.correct).map(a => {
    const q = BANK[a.id];
    return `<details><summary>${esc(q.id)} · ${esc(q.topic)}</summary>
      ${q.case ? casePanelHtml(q, false) : ""}
      <p class="q-en" style="font-size:0.95rem;margin-top:8px">${esc(q.q.en)}</p>
      <p class="q-vi vi">${esc(q.q.vi)}</p>
      ${Logic.isHot(q) ? figureHtml(q, a.chosen) : Logic.isPrac(q) ? pracHtml(q, a.chosen) : ""}
      <p class="ans"><span class="no">Bạn chọn:</span> ${hasAnswer(a) ? (Logic.isPrac(q) ? pracText(q, a.chosen, false) : Logic.isHot(q) ? hotText(q, a.chosen) : Logic.isPull(q) ? pullText(q, a.chosen, false) : Logic.isAssign(q) ? assignText(q, a.chosen, false) : [].concat(a.chosen).map(i => esc(q.opts[i].en)).join("; ")) : "(bỏ qua / chưa làm)"}</p>
      <p class="ans"><span class="yes">Đáp án đúng:</span> ${Logic.isPrac(q) ? pracText(q, Logic.correctSet(q), true) : Logic.isHot(q) ? hotText(q, q.a) : Logic.isPull(q) ? pullText(q, Logic.correctSet(q), true) : Logic.isAssign(q) ? assignText(q, q.place, true) : Logic.correctSet(q).map(i => esc(q.opts[i].en)).join("; ")}</p>
      <p class="ans">${esc(q.exp)}</p>
      <p class="ans"><button type="button" class="btn small" data-q="flag" data-id="${q.id}" ${state.flagged.includes(q.id) ? "disabled" : ""}>🚩 Báo câu sai</button></p>
    </details>`;
  }).join("");

  resultShell(`
    <div class="big">${score >= 70 ? "🏆" : "📘"}</div>
    <h2>Kết quả thi thử</h2>
    <div class="score">${score}%</div>
    <p class="sub">${correct}/${total} câu đúng · ${fmtClock(secs)} · +${s.xp} XP</p>
    <p class="sub">${score >= 70 ? "Đạt mốc ôn luyện 70%" : "Chưa đạt mốc ôn luyện 70%"} (mốc tự đặt để theo dõi, không phải điểm chuẩn của PMI).</p>
    <table class="dom-table"><thead><tr><th>Domain</th><th>Đúng</th><th>Tỷ lệ</th></tr></thead><tbody>${domRows}</tbody></table>
    <div class="wrong-list">${wrong ? "<h3>Các câu cần xem lại (" + s.answers.filter(a => !a.correct).length + ")</h3>" + wrong : "<h3>Không sai câu nào 🎉</h3>"}</div>
    <div class="result-actions">
      <button type="button" class="btn primary" data-q="mock-again">🔁 Thi lại</button>
      <button type="button" class="btn" data-q="to-home">🏠 Về trang chủ</button>
    </div>`);
}

document.addEventListener("click", e => {
  const el = e.target.closest("#quiz [data-q]");
  if (!el || !session && el.dataset.q !== "flag") return;
  const act = el.dataset.q;
  if (act === "opt") pickOption(Number(el.dataset.i));
  else if (act === "pool") { if (!session.locked) { session.sel = session.sel === Number(el.dataset.i) ? -1 : Number(el.dataset.i); refreshAssign(); } }
  else if (act === "unplace") { if (!session.locked) { const i = Number(el.dataset.i); placeItem(i, -1); session.sel = i; refreshAssign(); } }
  else if (act === "slot") { if (session.sel >= 0) placeItem(session.sel, Number(el.dataset.t)); }
  else if (act === "pool-area") { /* bấm vào khay trống: không làm gì */ }
  else if (act === "spot") pickSpot(Number(el.dataset.i));
  else if (act === "next") goNext(false);
  else if (act === "prev") mockGo(-1);
  else if (act === "mark") markCurrent();
  else if (act === "grid") toggleGrid();
  else if (act === "goto") jumpTo(Number(el.dataset.i));
  else if (act === "jump-unans") jumpToNext("un");
  else if (act === "jump-mark") jumpToNext("mark");
  else if (act === "submit") submitMock();
  else if (act === "endsec") endSection();
  else if (act === "endbreak") endBreak();
  else if (act === "vi") { state.settings.vi = !state.settings.vi; touchSettings(); applyVi(); save(); refreshPull(); refreshPrac(); }
  else if (act === "calc") calcKey(el.dataset.k);
  else if (act === "flag") {
    const id = el.dataset.id;
    if (id && !state.flagged.includes(id)) state.flagged.push(id);
    save();
    el.disabled = true;
    el.textContent = "🚩 Đã báo";
    toast("Đã đánh dấu câu này để rà lại.");
  }
  else if (act === "quit") {
    const msg = session.mode === "mock" ? "Thoát bài thi? Kết quả sẽ không được lưu." : "Thoát màn chơi? Các câu đã trả lời vẫn được tính vào tiến độ.";
    if (confirm(msg)) closeSession();
  }
  else if (act === "again") { const n = NODE_BY_ID[session.nodeId]; closeSession(); startNode(n); }
  else if (act === "nextnode") { const n = NODE_BY_ID[el.dataset.id]; closeSession(); startNode(n); }
  else if (act === "review-again") { closeSession(); startReview(); }
  else if (act === "mock-again") { const sn = session.setNo, fn = session.fullNo; closeSession(); startMock(sn, fn); }
  else if (act === "case-again") { const id = session.caseId; closeSession(); startCase(id); }
  else if (act === "case-next") { const id = el.dataset.id; closeSession(); startCase(id); }
  else if (act === "to-mock") { closeSession(); setView("mock"); }
  else if (act === "area-again") { const a = session.area; closeSession(); startArea(a); }
  else if (act === "to-area") { closeSession(); setView("area"); }
  else if (act === "to-map") { closeSession(); setView("map"); }
  else if (act === "to-home") { closeSession(); setView("home"); }
});

// Kéo thả (chuột): kéo mục vào ô đích hoặc về khay.
let dragItem = -1;
document.addEventListener("dragstart", e => {
  const c = e.target.closest && e.target.closest("#assign .chip");
  if (!c || !session || session.locked) return;
  dragItem = Number(c.dataset.i);
  e.dataTransfer.setData("text/plain", String(dragItem));
  e.dataTransfer.effectAllowed = "move";
  c.classList.add("drag");
});
document.addEventListener("dragend", () => {
  dragItem = -1;
  document.querySelectorAll("#assign .drag, #assign .over").forEach(el => el.classList.remove("drag", "over"));
});
document.addEventListener("dragover", e => {
  if (dragItem < 0) return;
  const t = e.target.closest && e.target.closest("#assign .slot, #assign .pool");
  document.querySelectorAll("#assign .over").forEach(el => { if (el !== t) el.classList.remove("over"); });
  if (t) { e.preventDefault(); t.classList.add("over"); }
});
document.addEventListener("drop", e => {
  if (dragItem < 0) return;
  const slot = e.target.closest && e.target.closest("#assign .slot"), pool = e.target.closest && e.target.closest("#assign .pool");
  const i = dragItem;
  dragItem = -1;
  if (slot) { e.preventDefault(); placeItem(i, Number(slot.dataset.t)); }
  else if (pool) { e.preventDefault(); placeItem(i, -1); }
});

// Pull-down: đổi lựa chọn trong danh sách thả xuống.
document.addEventListener("change", e => {
  const el = e.target.closest && e.target.closest("#pull select");
  if (el) onPull(Number(el.dataset.b), Number(el.value));
});

// Thực hành: gõ vào ô số, chọn trong danh sách, nhớ ô đang đứng; Enter nhảy sang ô số kế tiếp (ô cuối thì xác nhận); Enter ở máy tính thì tính.
document.addEventListener("input", e => {
  const el = e.target.closest && e.target.closest("#prac input.prac-in");
  if (el) onPracNum(Number(el.dataset.b), el.value);
});
document.addEventListener("change", e => {
  const el = e.target.closest && e.target.closest("#prac select");
  if (el) onPracPick(Number(el.dataset.b), Number(el.value));
});
document.addEventListener("focusin", e => {
  const el = e.target.closest && e.target.closest("#prac input.prac-in");
  if (el && session) session.lastIn = Number(el.dataset.b);
});
document.addEventListener("keydown", e => {
  if (!session || e.key !== "Enter" || !e.target.matches) return;
  if (e.target.matches("#calc-d")) { e.preventDefault(); calcEval(); return; }
  if (!e.target.matches("#prac input.prac-in")) return;
  e.preventDefault();
  const ins = Array.from(document.querySelectorAll("#prac input.prac-in:not(:disabled)")), at = ins.indexOf(e.target);
  if (at >= 0 && at < ins.length - 1) ins[at + 1].focus();
  else { const nb = $("q-next"); if (nb && !nb.disabled) nb.click(); else e.target.blur(); }
});

// Phím tắt cho máy tính: A-D hoặc 1-4 để chọn, Enter để đi tiếp.
document.addEventListener("keydown", e => {
  if (!session || e.target.matches("input,textarea,select") || e.ctrlKey || e.metaKey || e.altKey) return;
  const k = e.key.toLowerCase();
  const sp = e.target.closest && e.target.closest("[data-q=spot]");
  if (sp && sp.tagName.toLowerCase() === "g" && (k === "enter" || k === " ")) { e.preventDefault(); pickSpot(Number(sp.dataset.i)); return; }   // vùng trên hình SVG: bàn phím
  if (session.mode === "mock") {
    if (session.breakStart) return;
    if (k === "arrowright" && !session.showGrid) { mockGo(1); return; }
    if (k === "arrowleft" && !session.showGrid) { mockGo(-1); return; }
    if (k === "m") { markCurrent(); return; }
    if (k === "g") { toggleGrid(); return; }
    if (k === "escape" && session.showGrid) { toggleGrid(false); return; }
  }
  if ("abcdef".includes(k) && k.length === 1) pickOption("abcdef".indexOf(k));
  else if ("123456".includes(k) && k.length === 1) pickOption(Number(k) - 1);
  else if (k === "enter" && e.target.tagName !== "BUTTON") { const nb = $("q-next"); if (nb && !nb.disabled) nb.click(); }
});

(function init() {
  const errs = Logic.validateBank(QUESTIONS.concat(CASE_QUESTIONS)).concat(Logic.validateCases(CASES, CASE_QUESTIONS));
  if (errs.length) console.warn("Ngân hàng câu hỏi có lỗi:\n" + errs.join("\n"));
  applyVi();
  render();
  if (syncEnabled()) runSync(false);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && syncEnabled() && Date.now() - (syncCfg().last || 0) > 60000) runSync(false);
  });
  window.addEventListener("online", () => { if (syncEnabled()) runSync(false); });
})();
