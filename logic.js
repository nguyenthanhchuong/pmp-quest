// Toàn bộ luật chơi và tính toán — không đụng DOM, test độc lập được (xem test.html).
const Logic = (() => {
  const DOMAINS = ["people", "process", "business"];
  const DOMAIN_NAME = {
    people: "People (Con người)",
    process: "Process (Quy trình)",
    business: "Business Environment (Môi trường kinh doanh)"
  };
  const DOMAIN_SHORT = { people: "People", process: "Process", business: "Business Env." };
  const DOMAIN_ICON = { people: "👥", process: "⚙️", business: "🏢" };
  const ID_PREFIX = { people: "P", process: "R", business: "B" };

  // Số câu và thời gian thi: đọc từ trang pmi.org ngày 03/12/2026.
  const EXAM = { questions: 180, minutes: 240 };
  // Tỷ lệ domain dùng để chọn câu thi thử. CHƯA kiểm chứng với đề cương hiện hành
  // (trang PMI chỉ liệt kê tên 3 domain, không ghi phần trăm) — sửa tại đây nếu khác.
  const DOMAIN_WEIGHT = { people: 0.42, process: 0.50, business: 0.08 };

  const NODE_SIZE = 5;
  const MAX_MISTAKES = 3;
  const LEVEL_XP = 150;
  const TITLES = ["Thực tập sinh", "Điều phối viên", "Trưởng nhóm", "Quản lý dự án", "Giám đốc dự án", "Chuyên gia PMP"];
  const BOX_DAYS = { 1: 0, 2: 1, 3: 3, 4: 7, 5: 14 };
  const MASTER_BOX = 5;

  // ===== Ngày tháng (theo giờ máy, không dùng UTC để khỏi lệch ngày) =====
  const pad = n => String(n).padStart(2, "0");
  function dateKey(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function parseKey(key) { const [y, m, d] = key.split("-").map(Number); return new Date(y, m - 1, d); }
  function addDays(key, n) { const d = parseKey(key); d.setDate(d.getDate() + n); return dateKey(d); }
  function daysBetween(a, b) {
    const [ya, ma, da] = a.split("-").map(Number), [yb, mb, db] = b.split("-").map(Number);
    return Math.round((Date.UTC(yb, mb - 1, db) - Date.UTC(ya, ma - 1, da)) / 86400000);
  }

  // ===== Cấp độ =====
  function levelInfo(xp) {
    const level = Math.floor(xp / LEVEL_XP) + 1;
    const title = TITLES[Math.min(Math.floor((level - 1) / 2), TITLES.length - 1)];
    return { level, into: xp % LEVEL_XP, need: LEVEL_XP, title };
  }

  // ===== Ôn lại ngắt quãng (hộp Leitner 1-5) =====
  // Câu mới: đúng vào hộp 2, sai vào hộp 1. Sai luôn về hộp 1, đến hạn ngay hôm nay.
  // Đúng khi chưa đến hạn thì giữ nguyên — nếu không, chơi lại màn bản đồ nhiều lần sẽ
  // đẩy câu lên hộp cao dù chưa thực sự nhớ lâu.
  function applyAnswer(card, correct, today) {
    const r = (card ? card.r : 0) + (correct ? 1 : 0);
    const w = (card ? card.w : 0) + (correct ? 0 : 1);
    if (!card || !correct || card.due <= today) {
      let box;
      if (!card) box = correct ? 2 : 1;
      else if (!correct) box = 1;
      else box = Math.min(card.box + 1, MASTER_BOX);
      return { box, due: addDays(today, BOX_DAYS[box]), r, w };
    }
    return { box: card.box, due: card.due, r, w };
  }

  function dueIds(cards, today, ids) {
    return ids
      .filter(id => cards[id] && cards[id].due <= today)
      .sort((a, b) => cards[a].due.localeCompare(cards[b].due) || cards[a].box - cards[b].box);
  }

  // ===== Màn chơi =====
  function stars(mistakes) { return mistakes >= MAX_MISTAKES ? 0 : 3 - mistakes; }

  function nodesOf(questions) {
    const nodes = [];
    DOMAINS.forEach(domain => {
      const ids = questions.filter(q => q.domain === domain).map(q => q.id);
      for (let i = 0, n = 0; i < ids.length; i += NODE_SIZE, n++) {
        nodes.push({ id: domain + "-" + n, domain, index: n, qids: ids.slice(i, i + NODE_SIZE) });
      }
    });
    return nodes;
  }

  function nodeUnlocked(node, nodes, progress) {
    if (node.index === 0) return true;
    const prev = nodes.find(x => x.domain === node.domain && x.index === node.index - 1);
    return !!(prev && progress[prev.id] && progress[prev.id].stars >= 1);
  }

  function shuffle(arr, rnd) {
    rnd = rnd || Math.random;
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // ===== Chuỗi ngày học =====
  function streak(days, today) {
    let d = days[today] && days[today].answered > 0 ? today : addDays(today, -1);
    let n = 0;
    while (days[d] && days[d].answered > 0) { n++; d = addDays(d, -1); }
    return n;
  }

  // ===== Thi thử =====
  function mockCounts(n, avail) {
    const total = DOMAINS.reduce((s, d) => s + (avail[d] || 0), 0);
    n = Math.min(n, total);
    const raw = DOMAINS.map(d => ({ d, v: n * DOMAIN_WEIGHT[d] }));
    const counts = {};
    let used = 0;
    raw.forEach(r => { counts[r.d] = Math.floor(r.v); used += counts[r.d]; });
    raw.slice().sort((a, b) => (b.v - Math.floor(b.v)) - (a.v - Math.floor(a.v))).forEach(r => {
      if (used < n) { counts[r.d]++; used++; }
    });
    let over = 0;
    DOMAINS.forEach(d => {
      const have = avail[d] || 0;
      if (counts[d] > have) { over += counts[d] - have; counts[d] = have; }
    });
    while (over > 0) {
      let moved = false;
      for (const d of DOMAINS) {
        if (over > 0 && counts[d] < (avail[d] || 0)) { counts[d]++; over--; moved = true; }
      }
      if (!moved) break;
    }
    return counts;
  }

  function pickMock(questions, n, rnd) {
    const byDomain = {}, avail = {};
    DOMAINS.forEach(d => {
      byDomain[d] = questions.filter(q => q.domain === d).map(q => q.id);
      avail[d] = byDomain[d].length;
    });
    const counts = mockCounts(n, avail);
    let picked = [];
    DOMAINS.forEach(d => { picked = picked.concat(shuffle(byDomain[d], rnd).slice(0, counts[d])); });
    return shuffle(picked, rnd);
  }

  function mockSize(total) { return Math.min(60, total); }
  function mockSeconds(n) { return Math.round(n * EXAM.minutes * 60 / EXAM.questions); }

  // ===== Trạng thái lưu trên máy =====
  function emptyState() {
    return {
      v: 1, xp: 0, days: {}, cards: {}, nodes: {}, badges: {}, flagged: [], mocks: [],
      settings: { vi: true, goal: 10, exam: "2027-01-26" }
    };
  }

  const isObj = x => x && typeof x === "object" && !Array.isArray(x);

  function normalizeState(raw) {
    const s = emptyState();
    if (!isObj(raw)) return s;
    if (typeof raw.xp === "number" && raw.xp >= 0) s.xp = raw.xp;
    ["days", "cards", "nodes", "badges"].forEach(k => { if (isObj(raw[k])) s[k] = raw[k]; });
    if (Array.isArray(raw.flagged)) s.flagged = raw.flagged.filter(x => typeof x === "string");
    if (Array.isArray(raw.mocks)) s.mocks = raw.mocks.filter(isObj);
    if (isObj(raw.settings)) {
      if (typeof raw.settings.vi === "boolean") s.settings.vi = raw.settings.vi;
      if ([10, 20, 30].includes(raw.settings.goal)) s.settings.goal = raw.settings.goal;
      if (typeof raw.settings.exam === "string" && /^\d{4}-\d{2}-\d{2}$/.test(raw.settings.exam)) s.settings.exam = raw.settings.exam;
    }
    return s;
  }

  function parseImport(text) {
    let raw;
    try { raw = JSON.parse(text); } catch (e) { return null; }
    if (!isObj(raw) || raw.v !== 1 || !isObj(raw.days) || !isObj(raw.cards)) return null;
    return normalizeState(raw);
  }

  // ===== Thống kê =====
  function totalAnswered(s) { return Object.values(s.days).reduce((t, d) => t + (d.answered || 0), 0); }
  function totalCorrect(s) { return Object.values(s.days).reduce((t, d) => t + (d.correct || 0), 0); }

  function domainStats(s, questions) {
    const out = {};
    DOMAINS.forEach(d => { out[d] = { total: 0, seen: 0, right: 0, wrong: 0, mastered: 0 }; });
    questions.forEach(q => {
      const o = out[q.domain], c = s.cards[q.id];
      o.total++;
      if (c) { o.seen++; o.right += c.r; o.wrong += c.w; if (c.box >= MASTER_BOX) o.mastered++; }
    });
    return out;
  }

  const BADGES = [
    { id: "first", icon: "✨", name: "Khởi động", desc: "Trả lời câu hỏi đầu tiên", check: s => totalAnswered(s) >= 1 },
    { id: "c25", icon: "🎯", name: "25 câu đúng", desc: "Tổng cộng 25 câu trả lời đúng", check: s => totalCorrect(s) >= 25 },
    { id: "c100", icon: "🏅", name: "100 câu đúng", desc: "Tổng cộng 100 câu trả lời đúng", check: s => totalCorrect(s) >= 100 },
    { id: "star3", icon: "⭐", name: "Ba sao đầu tiên", desc: "Qua một màn không sai câu nào", check: s => Object.values(s.nodes).some(n => n.stars === 3) },
    { id: "streak3", icon: "🔥", name: "Chuỗi 3 ngày", desc: "Học 3 ngày liên tiếp", check: (s, t) => streak(s.days, t) >= 3 },
    { id: "streak7", icon: "🌋", name: "Chuỗi 7 ngày", desc: "Học 7 ngày liên tiếp", check: (s, t) => streak(s.days, t) >= 7 },
    { id: "mock", icon: "📝", name: "Thi thử đầu tiên", desc: "Hoàn thành một bài thi thử", check: s => s.mocks.length >= 1 },
    { id: "master10", icon: "🧠", name: "Thuộc 10 câu", desc: "10 câu đã lên hộp ôn cao nhất", check: s => Object.values(s.cards).filter(c => c.box >= MASTER_BOX).length >= 10 }
  ];

  function earnedBadges(s, today) { return BADGES.filter(b => b.check(s, today)).map(b => b.id); }

  // ===== Kiểm tra ngân hàng câu hỏi (chạy trong test.html) =====
  function validateBank(questions) {
    const errors = [];
    if (!Array.isArray(questions) || !questions.length) return ["Ngân hàng câu hỏi trống"];
    const seen = new Set();
    const text = x => typeof x === "string" && x.trim().length > 0;
    questions.forEach((q, i) => {
      const at = "Câu #" + (i + 1) + (q && q.id ? " (" + q.id + ")" : "");
      if (!q || !text(q.id)) { errors.push(at + ": thiếu id"); return; }
      if (seen.has(q.id)) errors.push(at + ": id bị trùng");
      seen.add(q.id);
      if (!DOMAINS.includes(q.domain)) errors.push(at + ": domain không hợp lệ");
      else if (q.id.charAt(0) !== ID_PREFIX[q.domain]) errors.push(at + ": tiền tố id không khớp domain");
      if (!text(q.topic)) errors.push(at + ": thiếu topic");
      if (!q.q || !text(q.q.en) || !text(q.q.vi)) errors.push(at + ": đề bài thiếu en hoặc vi");
      if (!Array.isArray(q.opts) || q.opts.length !== 4) errors.push(at + ": phải có đúng 4 đáp án");
      else {
        q.opts.forEach((o, k) => { if (!o || !text(o.en) || !text(o.vi)) errors.push(at + ": đáp án " + (k + 1) + " thiếu en hoặc vi"); });
        if (new Set(q.opts.map(o => o && o.en)).size !== 4) errors.push(at + ": có đáp án tiếng Anh trùng nhau");
      }
      if (!Number.isInteger(q.a) || q.a < 0 || q.a > 3) errors.push(at + ": đáp án đúng (a) phải là 0-3");
      if (!text(q.exp)) errors.push(at + ": thiếu giải thích");
    });
    return errors;
  }

  return {
    DOMAINS, DOMAIN_NAME, DOMAIN_SHORT, DOMAIN_ICON, DOMAIN_WEIGHT, EXAM, NODE_SIZE, MAX_MISTAKES, LEVEL_XP, BOX_DAYS, MASTER_BOX, BADGES,
    dateKey, parseKey, addDays, daysBetween, levelInfo, applyAnswer, dueIds, stars, nodesOf, nodeUnlocked,
    shuffle, streak, mockCounts, pickMock, mockSize, mockSeconds, emptyState, normalizeState, parseImport,
    totalAnswered, totalCorrect, domainStats, earnedBadges, validateBank
  };
})();
