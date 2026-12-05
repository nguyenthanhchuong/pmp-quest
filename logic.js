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

  // 10 Knowledge Area của PMBOK: mỗi câu gắn đúng một area để ôn theo chủ đề.
  const AREAS = ["integration", "scope", "schedule", "cost", "quality", "resource", "communications", "risk", "procurement", "stakeholder"];
  const AREA_NAME = {
    integration: "Tích hợp (Integration)", scope: "Phạm vi (Scope)", schedule: "Tiến độ (Schedule)", cost: "Chi phí (Cost)",
    quality: "Chất lượng (Quality)", resource: "Nguồn lực (Resource)", communications: "Truyền thông (Communications)",
    risk: "Rủi ro (Risk)", procurement: "Mua sắm (Procurement)", stakeholder: "Bên liên quan (Stakeholder)"
  };
  const AREA_SHORT = {
    integration: "Tích hợp", scope: "Phạm vi", schedule: "Tiến độ", cost: "Chi phí", quality: "Chất lượng",
    resource: "Nguồn lực", communications: "Truyền thông", risk: "Rủi ro", procurement: "Mua sắm", stakeholder: "Bên liên quan"
  };
  const AREA_ICON = {
    integration: "🧩", scope: "📐", schedule: "📅", cost: "💰", quality: "✅", resource: "👷", communications: "📣", risk: "⚠️", procurement: "🤝", stakeholder: "🎯"
  };
  const MOCK_SETS = 10;    // số bộ đề thi thử cố định
  // Giờ nghỉ của đề đầy đủ. Đề cương PMP (ECO, tháng 07/2026) ghi: hai lần nghỉ 10 phút; lần đầu sau phần case study,
  // lần hai khoảng giữa phần câu hỏi độc lập; đã bắt đầu nghỉ thì không quay lại phần trước; "in total, 240 minutes to
  // respond to 180 questions". App xếp đề giống vậy: phần case study ở đầu (fullExams, sectionBounds); không có câu case thì chia 3 phần 60 câu.
  // Văn bản PMI không nói rõ đồng hồ có dừng khi nghỉ hay không; em hiểu 240 phút đã gồm cả giờ nghỉ (đồng hồ vẫn chạy),
  // là cách khắt khe hơn. Đổi BREAK_PAUSES_CLOCK thành true nếu muốn đồng hồ dừng khi nghỉ.
  const BREAK_SECONDS = 600;
  const BREAK_PAUSES_CLOCK = false;
  const FULL_EXAMS = 3;    // số đề thi đầy đủ 180 câu
  const MOCK_KEEP = 40;    // số bài thi thử giữ trong lịch sử

  // Số câu và thời gian thi: đọc từ trang pmi.org ngày 03/12/2026.
  const EXAM = { questions: 180, minutes: 240 };
  // Tỷ lệ domain dùng để chọn câu thi thử. Đã đối chiếu trên pmi.org ngày 04/12/2026 (mục "What to Expect on Exam Day",
  // Associated exam content): People 33%, Process 41%, Business Environment 26%. Số cũ 42/50/8 là của đề cương trước.
  const DOMAIN_WEIGHT = { people: 0.33, process: 0.41, business: 0.26 };

  const NODE_SIZE = 5;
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
  // Không có mạng: sai bao nhiêu câu cũng được làm hết màn. Làm xong màn luôn được ít nhất 1 sao
  // (đủ để mở màn kế tiếp); sai càng ít càng nhiều sao: 0 sai = 3 sao, 1 sai = 2 sao, từ 2 sai = 1 sao.
  function stars(mistakes) { return Math.max(1, 3 - mistakes); }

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

  // ===== Bộ đề thi thử cố định =====
  // Bộ đề được TÍNH từ ngân hàng bằng bộ sinh số ngẫu nhiên có hạt giống cố định, nên máy nào cũng ra
  // cùng một bộ đề mà không phải lưu gì. Mỗi bộ đúng tỷ lệ domain; câu được chia đều nhất có thể giữa
  // các bộ (câu ít được dùng nhất vào trước) nên mỗi câu xuất hiện tối đa ceil(số chỗ / số câu) lần và
  // không câu nào lặp trong cùng một bộ. Thêm hoặc bớt câu hỏi sẽ làm các bộ đề xáo lại.
  function seededRng(seed) {
    let a = seed >>> 0;
    return () => {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Chọn n bộ đề; countsFor(s) cho biết bộ thứ s lấy bao nhiêu câu mỗi domain. Câu ít được dùng nhất vào trước.
  function pickSets(questions, n, seed, countsFor) {
    const rnd = seededRng(seed);
    const byDomain = {};
    DOMAINS.forEach(d => { byDomain[d] = questions.filter(q => q.domain === d).map(q => q.id).sort(); });
    const rank = {}, used = {};
    DOMAINS.forEach(d => shuffle(byDomain[d], rnd).forEach((id, i) => { rank[id] = i; used[id] = 0; }));
    const sets = [];
    for (let s = 0; s < n; s++) {
      const counts = countsFor(s);
      let picked = [];
      DOMAINS.forEach(d => {
        const take = byDomain[d].slice().sort((x, y) => used[x] - used[y] || rank[x] - rank[y]).slice(0, counts[d]);
        take.forEach(id => { used[id]++; });
        picked = picked.concat(take);
      });
      sets.push(shuffle(picked, rnd));
    }
    return sets;
  }

  function mockSets(questions, n, size, seed) {
    const avail = {};
    DOMAINS.forEach(d => { avail[d] = questions.filter(q => q.domain === d).length; });
    const counts = mockCounts(size || mockSize(questions.length), avail);
    return pickSets(questions, n || MOCK_SETS, seed || 20261204, () => counts);
  }

  // ===== Đề thi đầy đủ như thi thật (180 câu, 240 phút) =====
  // Cùng cách tính với bộ đề 60 câu nhưng cỡ 180 câu và hạt giống khác. Ngân hàng chưa đủ lớn để các đề
  // không trùng câu nào, nên mỗi câu có thể nằm ở nhiều đề nhất là ceil(số chỗ / số câu) lần.
  // Đề cương PMP 07/2026: đề mở đầu bằng phần case study (tình huống dài + nhiều câu hỏi), nghỉ, rồi tới các câu độc lập.
  // Nếu có câu case study (caseQuestions, mỗi câu có trường case), mỗi đề lấy CASES_PER_EXAM case liền nhau, xếp ĐẦU ĐỀ theo
  // thứ tự case; các câu độc lập chọn để tổng cả đề vẫn đúng tỷ lệ domain. Các case chia đều giữa các đề, không trùng nhau
  // nếu đủ case. Không có câu case thì đề gồm toàn câu độc lập như trước.
  const CASES_PER_EXAM = 4;
  function caseGroups(caseQuestions) {
    const groups = [], at = {};
    (caseQuestions || []).forEach(q => {
      if (at[q.case] === undefined) { at[q.case] = groups.length; groups.push({ id: q.case, qids: [] }); }
      groups[at[q.case]].qids.push(q.id);
    });
    return groups;
  }
  function fullExams(questions, n, caseQuestions) {
    n = n || FULL_EXAMS;
    const groups = caseGroups(caseQuestions);
    if (!groups.length) return mockSets(questions, n, EXAM.questions, 20270126);
    const avail = {}, domOf = {};
    DOMAINS.forEach(d => { avail[d] = questions.filter(q => q.domain === d).length; });
    caseQuestions.forEach(q => { domOf[q.id] = q.domain; });
    const total = mockCounts(EXAM.questions, avail);
    const per = Math.max(1, Math.min(CASES_PER_EXAM, Math.floor(groups.length / n)));
    const blocks = [], rests = [];
    for (let e = 0; e < n; e++) {
      let ids = [];
      for (let j = 0; j < per; j++) ids = ids.concat(groups[(e * per + j) % groups.length].qids);
      const rest = {};
      DOMAINS.forEach(d => { rest[d] = Math.max(0, total[d] - ids.filter(id => domOf[id] === d).length); });
      const sum = () => DOMAINS.reduce((t, d) => t + rest[d], 0);
      const order = f => DOMAINS.slice().sort((a, b) => f(b) - f(a));
      while (ids.length + sum() > EXAM.questions) { const d = order(x => rest[x])[0]; if (rest[d] <= 0) break; rest[d]--; }
      while (ids.length + sum() < EXAM.questions) { const d = order(x => total[x] - rest[x])[0]; if (rest[d] >= avail[d]) break; rest[d]++; }
      blocks.push(ids);
      rests.push(rest);
    }
    return pickSets(questions, n, 20270126, e => rests[e]).map((s, e) => blocks[e].concat(s));
  }

  // Ranh giới các phần của bài thi: đề đầy đủ 180 câu nghỉ hai lần. Có phần case study (caseCount câu đầu đề) thì phần 1 là
  // case study, nghỉ, rồi các câu độc lập chia đôi, nghỉ giữa chừng: [0, caseCount, giữa, 180]. Không có thì chia 3 phần 60 câu
  // [0, 60, 120, 180]. Bài rút gọn chỉ có một phần: [0, n].
  function sectionBounds(n, caseCount) {
    if (n !== EXAM.questions) return [0, n];
    const k = caseCount > 0 && caseCount < n ? caseCount : 0;
    return k ? [0, k, k + Math.round((n - k) / 2), n] : [0, 60, 120, n];
  }

  // ===== Ôn theo PM Area =====
  // Ưu tiên câu từng sai và đã đến hạn, rồi câu chưa làm, rồi câu đã làm đúng (hộp thấp trước).
  function pickArea(s, questions, area, n, today, rnd) {
    const tier = q => {
      const c = s.cards[q.id];
      if (c && c.due <= today) return 0;
      if (!c) return 1;
      return 2 + (c.box || 1) / 10;
    };
    const items = shuffle(questions.filter(q => q.area === area), rnd)
      .map((q, i) => ({ id: q.id, t: tier(q), i }));
    items.sort((a, b) => a.t - b.t || a.i - b.i);
    return shuffle(items.slice(0, n).map(x => x.id), rnd);
  }

  function areaStats(s, questions) {
    const out = {};
    AREAS.forEach(a => { out[a] = { total: 0, seen: 0, right: 0, wrong: 0, mastered: 0 }; });
    questions.forEach(q => {
      const o = out[q.area];
      if (!o) return;
      const c = s.cards[q.id];
      o.total++;
      if (c) { o.seen++; o.right += c.r; o.wrong += c.w; if (c.box >= MASTER_BOX) o.mastered++; }
    });
    return out;
  }

  // ===== Trạng thái lưu trên máy =====
  function emptyState() {
    return {
      v: 1, epoch: 0, xp: 0, days: {}, cards: {}, nodes: {}, badges: {}, flagged: [], mocks: [],
      settings: { vi: true, goal: 10, exam: "2027-01-26", t: 0 }
    };
  }

  const isObj = x => x && typeof x === "object" && !Array.isArray(x);
  const num = x => (typeof x === "number" && isFinite(x) && x >= 0 ? x : 0);

  function normalizeState(raw) {
    const s = emptyState();
    if (!isObj(raw)) return s;
    s.epoch = num(raw.epoch);
    if (typeof raw.xp === "number" && raw.xp >= 0) s.xp = raw.xp;
    ["days", "cards", "nodes", "badges"].forEach(k => { if (isObj(raw[k])) s[k] = raw[k]; });
    if (Array.isArray(raw.flagged)) s.flagged = raw.flagged.filter(x => typeof x === "string");
    if (Array.isArray(raw.mocks)) s.mocks = raw.mocks.filter(isObj);
    if (isObj(raw.settings)) {
      if (typeof raw.settings.vi === "boolean") s.settings.vi = raw.settings.vi;
      if ([10, 20, 30].includes(raw.settings.goal)) s.settings.goal = raw.settings.goal;
      if (typeof raw.settings.exam === "string" && /^\d{4}-\d{2}-\d{2}$/.test(raw.settings.exam)) s.settings.exam = raw.settings.exam;
      s.settings.t = num(raw.settings.t);
    }
    return s;
  }

  // ===== Gộp tiến độ từ hai thiết bị (đồng bộ) =====
  // Gộp theo kiểu "chỉ tiến lên, không lùi": giao hoán (gộp A với B ra cùng kết quả gộp B với A),
  // lũy đẳng (gộp lại lần nữa không đổi gì) và kết hợp. Nhờ vậy máy nào đồng bộ trước hay sau,
  // bao nhiêu lần, kết quả cuối cùng vẫn như nhau.
  //
  // Quy tắc từng phần:
  //  - epoch: lần xóa toàn bộ / nhập tệp. Bên có epoch lớn hơn thắng TOÀN BỘ, nếu không thì
  //    máy kia đồng bộ vào sẽ làm dữ liệu cũ đã xóa sống lại.
  //  - cards: bên trả lời gần nhất (t) quyết định hộp và hạn ôn; số đúng/sai lấy số lớn hơn.
  //  - days: từng trường lấy số lớn hơn (không cộng, vì cộng sẽ nhân đôi dữ liệu đã đồng bộ).
  //  - xp: lấy số lớn hơn. Hai máy cùng học offline rồi mới đồng bộ thì chỉ giữ máy nhiều hơn.
  //  - nodes: nhiều sao hơn thắng. badges, flagged: hợp của hai bên. mocks: hợp, giữ 20 bài mới nhất.
  //  - settings: bên chỉnh sau (t) thắng.
  // Chỉ so các trường KHÔNG bị gộp theo "lấy số lớn" (t, box, due). Nếu so cả tổng đúng+sai thì
  // tổng đó đổi theo từng lần gộp (r và w lấy max riêng nên tổng có thể vượt cả hai bên),
  // làm kết quả phụ thuộc thứ tự gộp ba máy trở lên. Thẻ cũ chưa có t thì so theo hộp rồi hạn.
  function cmpCard(a, b) {
    return (num(a.t) - num(b.t)) || (num(a.box) - num(b.box)) || String(a.due).localeCompare(String(b.due));
  }
  const validCard = c => isObj(c) && Number.isInteger(c.box) && c.box >= 1 && c.box <= MASTER_BOX && typeof c.due === "string";

  function mergeStates(a, b) {
    a = normalizeState(a);
    b = normalizeState(b);
    if (a.epoch !== b.epoch) { const w = a.epoch > b.epoch ? a : b; return mergeStates(w, w); }
    const out = emptyState();
    out.epoch = a.epoch;
    out.xp = Math.max(a.xp, b.xp);

    const ids = new Set(Object.keys(a.cards).concat(Object.keys(b.cards)));
    ids.forEach(id => {
      const x = a.cards[id], y = b.cards[id];
      const vx = validCard(x), vy = validCard(y);
      if (!vx && !vy) return;
      if (!vx || !vy) { out.cards[id] = Object.assign({}, vx ? x : y); return; }
      const win = cmpCard(x, y) >= 0 ? x : y;
      const c = Object.assign({}, win);
      c.r = Math.max(num(x.r), num(y.r));
      c.w = Math.max(num(x.w), num(y.w));
      out.cards[id] = c;
    });

    new Set(Object.keys(a.days).concat(Object.keys(b.days))).forEach(k => {
      const x = isObj(a.days[k]) ? a.days[k] : {}, y = isObj(b.days[k]) ? b.days[k] : {};
      const d = { answered: Math.max(num(x.answered), num(y.answered)), correct: Math.max(num(x.correct), num(y.correct)) };
      if (x.bonus || y.bonus) d.bonus = true;
      out.days[k] = d;
    });

    new Set(Object.keys(a.nodes).concat(Object.keys(b.nodes))).forEach(k => {
      const x = isObj(a.nodes[k]) ? a.nodes[k] : null, y = isObj(b.nodes[k]) ? b.nodes[k] : null;
      if (!x || !y) { out.nodes[k] = Object.assign({}, x || y); return; }
      const d = num(x.stars) - num(y.stars) || String(y.date).localeCompare(String(x.date));
      out.nodes[k] = Object.assign({}, d >= 0 ? x : y);
    });

    new Set(Object.keys(a.badges).concat(Object.keys(b.badges))).forEach(k => {
      const x = a.badges[k], y = b.badges[k];
      out.badges[k] = !x ? y : !y ? x : (String(x) <= String(y) ? x : y);
    });

    out.flagged = Array.from(new Set(a.flagged.concat(b.flagged))).sort();

    const seen = new Set();
    out.mocks = a.mocks.concat(b.mocks)
      .filter(m => { const k = stableStringify(m); if (seen.has(k)) return false; seen.add(k); return true; })
      .sort((m, n) => String(m.date).localeCompare(String(n.date)) || stableStringify(m).localeCompare(stableStringify(n)))
      .slice(-MOCK_KEEP);

    const sa = a.settings, sb = b.settings;
    const pick = sa.t !== sb.t ? (sa.t > sb.t ? sa : sb) : (stableStringify(sa) >= stableStringify(sb) ? sa : sb);
    out.settings = Object.assign({}, pick);
    return out;
  }

  // JSON có khóa sắp xếp: hai trạng thái giống nhau luôn ra cùng một chuỗi, dù khóa thêm theo thứ tự nào.
  function stableStringify(v) {
    if (Array.isArray(v)) return "[" + v.map(stableStringify).join(",") + "]";
    if (isObj(v)) return "{" + Object.keys(v).sort().map(k => JSON.stringify(k) + ":" + stableStringify(v[k])).join(",") + "}";
    return JSON.stringify(v);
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

  // ===== Câu chọn nhiều đáp án =====
  // q.a là số (một đáp án) hoặc mảng vị trí (chọn nhiều). Chấm theo kiểu được-hoặc-mất: phải chọn ĐÚNG và ĐỦ.
  // Câu GHÉP CẶP / PHÂN LOẠI (type "match" | "sort"): xếp từng mục (items) vào một đích (targets). q.place[i] là chỉ số đích
  // đúng của items[i]; không có opts và không có a. Người học trả lời bằng mảng chosen[i] = chỉ số đích đã xếp (-1 = chưa xếp).
  // match: mỗi đích dùng tối đa một lần (đích thừa là nhiễu). sort: nhiều mục cùng một nhóm. Chấm được-hoặc-mất như câu chọn nhiều.
  const isAssign = q => q.type === "match" || q.type === "sort";
  // Câu PULL-DOWN (danh sách thả xuống): type "pull", text.en / text.vi là đoạn văn có các chỗ trống {1}, {2}, {3};
  // blanks[i] = { opts: [{en, vi}], a } là các phương án và vị trí đúng của chỗ trống thứ i. Người học trả lời bằng mảng
  // chosen[i] = chỉ số phương án đã chọn (-1 = chưa chọn). Chấm được-hoặc-mất: đúng cả các chỗ trống mới tính đúng.
  const isPull = q => q.type === "pull";
  const pullScore = (q, chosen) => Array.isArray(chosen) ? q.blanks.filter((b, i) => chosen[i] === b.a).length : 0;
  // Câu HOTSPOT (bấm vào hình): type "hotspot", figure là dữ liệu để app tự vẽ (kind chart | grid | network | gantt | flow), a là mảng
  // chỉ số các vùng bấm đúng (1-3 vùng). Người học trả lời bằng mảng chỉ số vùng đã chọn. Chấm được-hoặc-mất: đúng và đủ các vùng.
  const isHot = q => q.type === "hotspot";
  // Câu THỰC HÀNH (practicum, hands-on với công cụ / số liệu): type "practicum", có bảng số liệu tuỳ chọn (sheet) và 2-6 ô cần điền (blanks).
  // blanks[k] = { kind: "num", label, a, tol, unit?, f? } (điền số, đúng khi |giá trị - a| <= tol; f là công thức, vars là các số của đề, để máy kiểm lại a)
  //           hoặc { kind: "pick", label, opts: [{en, vi}], a } (chọn trong danh sách). Người học trả lời bằng mảng chosen[k]:
  // ô số là chuỗi người học gõ ("" = chưa nhập), ô chọn là chỉ số phương án (-1 = chưa chọn). Chấm được-hoặc-mất: đúng cả các ô.
  const isPrac = q => q.type === "practicum";

  // Tính biểu thức số học an toàn (không dùng eval): + - * / ^ ( ), ×, ÷, hàm sqrt / abs / max / min và biến trong vars. Lỗi thì trả NaN.
  function evalExpr(src, vars) {
    const s = String(src).replace(/×/g, "*").replace(/÷/g, "/").replace(/[−–]/g, "-");
    const re = /\s*(?:(\d+\.?\d*|\.\d+)|([A-Za-z_][A-Za-z_0-9]*)|([-+*/^(),]))/y, tok = [], has = (o, k) => !!o && Object.prototype.hasOwnProperty.call(o, k);
    let p = 0;
    while (p < s.length) {
      re.lastIndex = p;
      const m = re.exec(s);
      if (!m) { if (/^\s*$/.test(s.slice(p))) break; return NaN; }
      tok.push(m[1] !== undefined ? { n: parseFloat(m[1]) } : m[2] !== undefined ? { id: m[2] } : { op: m[3] });
      p = re.lastIndex;
    }
    const FN = { sqrt: Math.sqrt, abs: Math.abs, max: Math.max, min: Math.min };
    let i = 0, bad = false;
    const isOp = o => !!tok[i] && tok[i].op === o;
    function atom() {
      const t = tok[i++];
      if (!t) { bad = true; return NaN; }
      if (t.n !== undefined) return t.n;
      if (t.id !== undefined) {
        if (isOp("(")) {
          i++;
          const args = [];
          if (!isOp(")")) { do { args.push(sum()); } while (isOp(",") && ++i); }
          if (!isOp(")") || !has(FN, t.id) || !args.length) { bad = true; return NaN; }
          i++;
          return FN[t.id].apply(null, args);
        }
        if (has(vars, t.id)) return vars[t.id];
        bad = true; return NaN;
      }
      if (t.op === "(") { const v = sum(); if (!isOp(")")) { bad = true; return NaN; } i++; return v; }
      bad = true; return NaN;
    }
    function power() { const b = atom(); if (isOp("^")) { i++; return Math.pow(b, unary()); } return b; }
    function unary() { if (isOp("-")) { i++; return -unary(); } if (isOp("+")) { i++; return unary(); } return power(); }
    function term() { let v = unary(); while (isOp("*") || isOp("/")) { const o = tok[i++].op, r = unary(); v = o === "*" ? v * r : v / r; } return v; }
    function sum() { let v = term(); while (isOp("+") || isOp("-")) { const o = tok[i++].op, r = term(); v = o === "+" ? v + r : v - r; } return v; }
    const v = sum();
    return bad || i < tok.length || typeof v !== "number" || !isFinite(v) ? NaN : v;
  }
  // Đọc số người học gõ: chấp nhận dấu phẩy thập phân (0,95), dấu phẩy ngăn nghìn (12,500), %, $, ₫ và cả biểu thức (90/95).
  function parseNum(x) {
    if (typeof x === "number") return isFinite(x) ? x : NaN;
    if (typeof x !== "string") return NaN;
    let s = x.trim().replace(/[%$₫\s]/g, "");
    if (!s) return NaN;
    s = /^\d{1,3}(,\d{3})+(\.\d+)?$/.test(s) ? s.replace(/,/g, "") : s.replace(/,/g, ".");
    return evalExpr(s);
  }
  const pracOk = (b, v) => !!b && (b.kind === "num" ? Math.abs(parseNum(v) - b.a) <= b.tol + 1e-9 : v === b.a);
  const pracScore = (q, chosen) => Array.isArray(chosen) ? q.blanks.filter((b, k) => pracOk(b, chosen[k])).length : 0;
  const pracFilled = (q, chosen) => Array.isArray(chosen) ? q.blanks.filter((b, k) => b.kind === "num" ? !isNaN(parseNum(chosen[k])) : Number.isInteger(chosen[k]) && chosen[k] >= 0).length : 0;
  const isMulti = q => !isAssign(q) && !isPull(q) && !isHot(q) && !isPrac(q) && Array.isArray(q.a);
  const correctSet = q => (isAssign(q) ? q.place : isPull(q) || isPrac(q) ? q.blanks.map(b => b.a) : isMulti(q) || isHot(q) ? q.a : [q.a]).slice();
  const assignScore = (q, chosen) => Array.isArray(chosen) ? q.place.filter((t, i) => chosen[i] === t).length : 0;
  function isCorrect(q, chosen) {
    if (isAssign(q)) return assignScore(q, chosen) === q.place.length;
    if (isPull(q)) return pullScore(q, chosen) === q.blanks.length;
    if (isPrac(q)) return pracScore(q, chosen) === q.blanks.length;
    if (isHot(q)) {
      const got = Array.isArray(chosen) ? chosen.filter(i => Number.isInteger(i) && i >= 0) : [];
      return new Set(got).size === got.length && got.length === q.a.length && q.a.every(i => got.includes(i));
    }
    const got = (Array.isArray(chosen) ? chosen : [chosen]).filter(i => Number.isInteger(i) && i >= 0);
    const want = correctSet(q);
    return got.length === want.length && want.every(i => got.includes(i)) && new Set(got).size === got.length;
  }

  // Kiểm tra cấu trúc câu ghép cặp / phân loại. match: 4-5 mục, đích >= số mục (tối đa thừa 1), place khác nhau.
  // sort: 5-6 mục, 2-3 nhóm, mỗi nhóm có ít nhất 1 mục và không nhóm nào quá nửa + 1.
  function assignErrors(q, at, text) {
    const errs = [], match = q.type === "match";
    const okList = (l, n0, n1) => Array.isArray(l) && l.length >= n0 && l.length <= n1 && l.every(x => x && text(x.en) && text(x.vi));
    if (!okList(q.items, match ? 4 : 5, match ? 5 : 6)) errs.push(at + ": items phải có " + (match ? "4-5" : "5-6") + " mục, mỗi mục đủ en và vi");
    if (!Array.isArray(q.items)) return errs;
    if (!okList(q.targets, match ? q.items.length : 2, match ? q.items.length + 1 : 3)) errs.push(at + ": targets phải có " + (match ? "số mục hoặc hơn 1" : "2-3 nhóm") + ", mỗi đích đủ en và vi");
    if (!Array.isArray(q.targets)) return errs;
    if (new Set(q.items.map(x => x && x.en)).size !== q.items.length) errs.push(at + ": có mục tiếng Anh trùng nhau");
    if (new Set(q.targets.map(x => x && x.en)).size !== q.targets.length) errs.push(at + ": có đích tiếng Anh trùng nhau");
    const pl = q.place;
    if (!Array.isArray(pl) || pl.length !== q.items.length || !pl.every(t => Number.isInteger(t) && t >= 0 && t < q.targets.length)) { errs.push(at + ": place phải có một chỉ số đích hợp lệ cho từng mục"); return errs; }
    if (match && new Set(pl).size !== pl.length) errs.push(at + ": ghép cặp thì mỗi đích dùng tối đa một lần");
    if (!match) {
      const cnt = q.targets.map((_, t) => pl.filter(x => x === t).length);
      if (cnt.some(c => c < 1)) errs.push(at + ": mỗi nhóm phải có ít nhất 1 mục");
      if (cnt.some(c => c > Math.floor(pl.length / 2) + 1)) errs.push(at + ": có nhóm chứa quá nhiều mục");
    }
    if (!text(q.exp)) errs.push(at + ": thiếu giải thích");
    return errs;
  }

  // Kiểm tra cấu trúc câu pull-down: 2-3 chỗ trống, mỗi chỗ 3-4 phương án khác nhau, a hợp lệ, {1}..{n} xuất hiện đúng một lần ở en và vi.
  function pullErrors(q, at, text) {
    const errs = [];
    if (!q.text || !text(q.text.en) || !text(q.text.vi)) { errs.push(at + ": thiếu text (đoạn văn có chỗ trống) en hoặc vi"); return errs; }
    if (!Array.isArray(q.blanks) || q.blanks.length < 2 || q.blanks.length > 3) { errs.push(at + ": phải có 2-3 chỗ trống (blanks)"); return errs; }
    q.blanks.forEach((b, i) => {
      const ok = b && Array.isArray(b.opts) && b.opts.length >= 3 && b.opts.length <= 4 && b.opts.every(o => o && text(o.en) && text(o.vi));
      if (!ok) { errs.push(at + ": chỗ trống " + (i + 1) + " phải có 3-4 phương án, mỗi phương án đủ en và vi"); return; }
      if (new Set(b.opts.map(o => o.en)).size !== b.opts.length) errs.push(at + ": chỗ trống " + (i + 1) + " có phương án tiếng Anh trùng nhau");
      if (!Number.isInteger(b.a) || b.a < 0 || b.a >= b.opts.length) errs.push(at + ": chỗ trống " + (i + 1) + ": đáp án đúng (a) ngoài phạm vi");
    });
    ["en", "vi"].forEach(l => {
      const marks = (q.text[l].match(/\{\d+\}/g) || []).slice().sort();
      const want = q.blanks.map((_, i) => "{" + (i + 1) + "}");
      if (JSON.stringify(marks) !== JSON.stringify(want)) errs.push(at + ": text." + l + " phải chứa " + want.join(", ") + " đúng một lần mỗi dấu");
    });
    if (!text(q.exp)) errs.push(at + ": thiếu giải thích");
    return errs;
  }

  // Số vùng bấm của một hình hotspot: chart = số nhãn trục x; grid = hàng x cột (đếm theo hàng); network = số nút; gantt = số công việc; flow = số bước.
  function hotSpots(q) {
    const f = q.figure || {};
    const len = x => Array.isArray(x) ? x.length : 0;
    switch (f.kind) {
      case "chart": return len(f.x);
      case "grid": return len(f.rows) * len(f.cols);
      case "network": return len(f.nodes);
      case "gantt": return len(f.tasks);
      case "flow": return len(f.steps);
      default: return 0;
    }
  }

  // Tính đường găng cho hình network (forward / backward pass): trả về [{ id, es, ef, ls, lf, float }] theo thứ tự nodes,
  // hoặc null nếu mạng có vòng hoặc tham chiếu sai. Dùng để kiểm số liệu câu hỏi và test.
  function cpm(f) {
    if (!f || !Array.isArray(f.nodes) || !Array.isArray(f.edges)) return null;
    const idx = {};
    f.nodes.forEach((n, i) => { idx[n.id] = i; });
    const preds = f.nodes.map(() => []), succs = f.nodes.map(() => []);
    for (const e of f.edges) {
      if (!Array.isArray(e) || e.length !== 2 || idx[e[0]] === undefined || idx[e[1]] === undefined || e[0] === e[1]) return null;
      preds[idx[e[1]]].push(idx[e[0]]); succs[idx[e[0]]].push(idx[e[1]]);
    }
    const order = [], left = preds.map(p => p.length), queue = [];
    left.forEach((c, i) => { if (!c) queue.push(i); });
    while (queue.length) { const i = queue.shift(); order.push(i); succs[i].forEach(j => { if (--left[j] === 0) queue.push(j); }); }
    if (order.length !== f.nodes.length) return null;
    const es = f.nodes.map(() => 0), ef = f.nodes.map(() => 0);
    order.forEach(i => { es[i] = Math.max(0, ...preds[i].map(p => ef[p])); ef[i] = es[i] + f.nodes[i].d; });
    const end = Math.max(...ef), ls = f.nodes.map(() => 0), lf = f.nodes.map(() => end);
    order.slice().reverse().forEach(i => { lf[i] = succs[i].length ? Math.min(...succs[i].map(s => ls[s])) : end; ls[i] = lf[i] - f.nodes[i].d; });
    return f.nodes.map((n, i) => ({ id: n.id, es: es[i], ef: ef[i], ls: ls[i], lf: lf[i], float: ls[i] - es[i] }));
  }

  // Kiểm tra cấu trúc câu hotspot: hình đủ dữ liệu theo từng loại, a là 1-3 vùng khác nhau trong phạm vi, đề có yêu cầu Click / Bấm.
  function hotErrors(q, at, text) {
    const errs = [], f = q.figure, num = v => typeof v === "number" && isFinite(v), int = v => Number.isInteger(v);
    if (!f || !["chart", "grid", "network", "gantt", "flow"].includes(f.kind)) { errs.push(at + ": figure.kind phải là chart, grid, network, gantt hoặc flow"); return errs; }
    if (!f.title || !text(f.title.en) || !text(f.title.vi)) errs.push(at + ": figure.title thiếu en hoặc vi");
    const strs = (l, n0, n1, allowEmpty) => Array.isArray(l) && l.length >= n0 && l.length <= n1 && l.every(x => typeof x === "string" && (allowEmpty || x.trim()));
    if (f.kind === "chart") {
      if (!strs(f.x, 4, 14)) errs.push(at + ": chart.x phải có 4-14 nhãn");
      else if (!Array.isArray(f.series) || f.series.length < 1 || f.series.length > 4) errs.push(at + ": chart.series phải có 1-4 chuỗi");
      else f.series.forEach((s, i) => {
        if (!s || !text(s.name) || !Array.isArray(s.values) || s.values.length !== f.x.length || !s.values.every(v => v === null || num(v)) || s.values.filter(num).length < 2) errs.push(at + ": chuỗi " + (i + 1) + " cần name và values dài đúng bằng x (số hoặc null, ít nhất 2 số)");
        if (s && s.style !== undefined && !["line", "bar"].includes(s.style)) errs.push(at + ": chuỗi " + (i + 1) + ": style phải là line hoặc bar");
      });
      if (f.hlines !== undefined && !(Array.isArray(f.hlines) && f.hlines.every(h => h && num(h.y) && text(h.label)))) errs.push(at + ": chart.hlines sai cấu trúc");
    } else if (f.kind === "grid") {
      if (!strs(f.rows, 1, 5, true) || !strs(f.cols, 2, 6)) errs.push(at + ": grid cần rows (1-5) và cols (2-6) là chuỗi");
      else {
        const okCells = Array.isArray(f.cells) && f.cells.length === f.rows.length && f.cells.every(r => Array.isArray(r) && r.length === f.cols.length && r.every(c => Array.isArray(c) && c.every(x => typeof x === "string" && x.trim())));
        if (!okCells) errs.push(at + ": grid.cells phải là mảng hàng x cột, mỗi ô là mảng chuỗi");
        if (f.heat !== undefined && !(Array.isArray(f.heat) && f.heat.length === f.rows.length && f.heat.every(r => Array.isArray(r) && r.length === f.cols.length && r.every(v => [0, 1, 2, 3].includes(v))))) errs.push(at + ": grid.heat phải là hàng x cột với giá trị 0-3");
      }
    } else if (f.kind === "network") {
      const ok = Array.isArray(f.nodes) && f.nodes.length >= 5 && f.nodes.length <= 9 && f.nodes.every(n => n && text(n.id) && int(n.d) && n.d > 0 && (n.sub === undefined || text(n.sub)));
      if (!ok) errs.push(at + ": network.nodes phải có 5-9 nút, mỗi nút id và d nguyên dương");
      else if (new Set(f.nodes.map(n => n.id)).size !== f.nodes.length) errs.push(at + ": network có id nút trùng nhau");
      else if (!cpm(f)) errs.push(at + ": network.edges tham chiếu sai nút hoặc có vòng");
    } else if (f.kind === "gantt") {
      if (!int(f.weeks) || f.weeks < 4 || f.weeks > 20) errs.push(at + ": gantt.weeks phải là số nguyên 4-20");
      else if (!Array.isArray(f.tasks) || f.tasks.length < 3 || f.tasks.length > 8 || !f.tasks.every(t => t && text(t.name) && int(t.start) && t.start >= 0 && int(t.len) && t.len >= 1 && t.start + t.len <= f.weeks && (t.done === undefined || (num(t.done) && t.done >= 0 && t.done <= 1)) && (t.who === undefined || text(t.who)))) errs.push(at + ": gantt.tasks phải có 3-8 việc, start/len nguyên nằm trong weeks, done 0-1");
      else if (f.marks !== undefined && !(Array.isArray(f.marks) && f.marks.every(m => m && num(m.at) && m.at >= 0 && m.at <= f.weeks && text(m.label)))) errs.push(at + ": gantt.marks sai cấu trúc");
    } else if (f.kind === "flow") {
      if (!Array.isArray(f.steps) || f.steps.length < 4 || f.steps.length > 8 || !f.steps.every(s => s && text(s.text) && (s.sub === undefined || text(s.sub)))) errs.push(at + ": flow.steps phải có 4-8 bước, mỗi bước có text");
    }
    const n = hotSpots(q);
    if (!Array.isArray(q.a) || q.a.length < 1 || q.a.length > 3 || new Set(q.a).size !== q.a.length || !q.a.every(i => int(i) && i >= 0 && i < n)) errs.push(at + ": đáp án đúng (a) phải là 1-3 vùng khác nhau trong phạm vi của hình");
    else {
      const en = q.q && q.q.en || "", vi = q.q && q.q.vi || "";
      if (!/click/i.test(en) || !/bấm/i.test(vi)) errs.push(at + ": đề phải có yêu cầu Click ... (bản Việt Bấm ...)");
      else if (q.a.length > 1 && (!new RegExp("Click " + (q.a.length === 2 ? "TWO" : "THREE"), "i").test(en) || !new RegExp("Bấm " + (q.a.length === 2 ? "HAI" : "BA"), "i").test(vi))) errs.push(at + ": đề phải ghi (Click TWO/THREE.) và (Bấm HAI/BA.) khớp số vùng");
    }
    if (!text(q.exp)) errs.push(at + ": thiếu giải thích");
    return errs;
  }

  // Kiểm tra cấu trúc câu thực hành: bảng (sheet) tuỳ chọn, 2-6 ô cần điền, ít nhất một ô số; mỗi ô {b: k} trong bảng trỏ đúng một ô,
  // không ô nào xuất hiện hai lần; ô số có công thức f thì máy tính lại bằng vars và phải khớp a trong dung sai.
  function pracErrors(q, at, text) {
    const errs = [], num = v => typeof v === "number" && isFinite(v), dual = v => v && text(v.en) && text(v.vi);
    if (!Array.isArray(q.blanks) || q.blanks.length < 2 || q.blanks.length > 6) { errs.push(at + ": phải có 2-6 ô cần điền (blanks)"); return errs; }
    q.blanks.forEach((b, k) => {
      const w = at + ": ô " + (k + 1);
      if (!b || !dual(b.label)) { errs.push(w + " thiếu label en hoặc vi"); return; }
      if (b.kind === "num") {
        if (!num(b.a)) errs.push(w + ": đáp án (a) phải là số");
        if (!num(b.tol) || b.tol <= 0) errs.push(w + ": dung sai (tol) phải là số dương");
        if (b.unit !== undefined && typeof b.unit !== "string") errs.push(w + ": unit phải là chuỗi");
        if (b.f !== undefined) {
          const r = typeof b.f === "string" ? evalExpr(b.f, q.vars || {}) : NaN;
          if (isNaN(r)) errs.push(w + ": công thức f không tính được với vars");
          else if (num(b.a) && num(b.tol) && Math.abs(r - b.a) > b.tol + 1e-9) errs.push(w + ": đáp án a=" + b.a + " lệch công thức f (" + b.f + " = " + r + ") quá dung sai");
        }
      } else if (b.kind === "pick") {
        const ok = Array.isArray(b.opts) && b.opts.length >= 3 && b.opts.length <= 4 && b.opts.every(dual);
        if (!ok) errs.push(w + ": phải có 3-4 phương án, mỗi phương án đủ en và vi");
        else {
          if (new Set(b.opts.map(o => o.en)).size !== b.opts.length) errs.push(w + ": có phương án tiếng Anh trùng nhau");
          if (!Number.isInteger(b.a) || b.a < 0 || b.a >= b.opts.length) errs.push(w + ": đáp án (a) ngoài phạm vi");
        }
      } else errs.push(w + ": kind phải là num hoặc pick");
    });
    if (!q.blanks.some(b => b && b.kind === "num")) errs.push(at + ": phải có ít nhất một ô điền số");
    if (q.vars !== undefined && !(q.vars && typeof q.vars === "object" && Object.values(q.vars).every(num))) errs.push(at + ": vars phải là các số");
    if (q.sheet !== undefined) {
      const x = q.sheet, cell = v => text(v) || dual(v) || (v && Number.isInteger(v.b));
      const ok = x && dual(x.title) && Array.isArray(x.head) && x.head.length >= 2 && x.head.length <= 6 && x.head.every(v => text(v) || dual(v))
        && Array.isArray(x.rows) && x.rows.length >= 2 && x.rows.length <= 8 && x.rows.every(r => Array.isArray(r) && r.length === x.head.length && r.every(cell));
      if (!ok) errs.push(at + ": bảng (sheet) sai cấu trúc");
      else {
        const used = [].concat(...x.rows).filter(v => v && typeof v === "object" && v.b !== undefined).map(v => v.b);
        if (!used.every(k => k >= 0 && k < q.blanks.length) || new Set(used).size !== used.length) errs.push(at + ": ô {b} trong bảng trỏ sai hoặc trùng");
      }
    }
    if (!text(q.exp)) errs.push(at + ": thiếu giải thích");
    return errs;
  }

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
      // id chỉ là mã định danh (một chữ cái + số), KHÔNG mã hoá domain: domain có thể đổi khi đề cương PMI đổi
      if (!/^[A-Z]\d{2,3}$/.test(q.id)) errors.push(at + ": id sai dạng (một chữ cái và 2-3 chữ số)");
      if (!DOMAINS.includes(q.domain)) errors.push(at + ": domain không hợp lệ");
      if (!AREAS.includes(q.area)) errors.push(at + ": area (PM Area) không hợp lệ");
      if (!text(q.topic)) errors.push(at + ": thiếu topic");
      if (!q.q || !text(q.q.en) || !text(q.q.vi)) errors.push(at + ": đề bài thiếu en hoặc vi");
      if (q.type !== undefined && !isAssign(q) && !isPull(q) && !isHot(q) && !isPrac(q)) { errors.push(at + ": type không hợp lệ (chỉ match, sort, pull, hotspot hoặc practicum)"); return; }
      if (isPrac(q)) { pracErrors(q, at, text).forEach(e => errors.push(e)); return; }
      if (isHot(q)) { hotErrors(q, at, text).forEach(e => errors.push(e)); return; }
      if (isPull(q)) { pullErrors(q, at, text).forEach(e => errors.push(e)); return; }
      if (isAssign(q)) { assignErrors(q, at, text).forEach(e => errors.push(e)); return; }
      // Câu một đáp án: đúng 4 lựa chọn, a là số 0-3. Câu chọn nhiều đáp án: a là mảng 2-3 vị trí khác nhau,
      // có 5 hoặc 6 lựa chọn (chọn 2/5 hoặc chọn 3/6 như đề thật).
      const multi = Array.isArray(q.a);
      const nOk = n => multi ? (n === 5 || n === 6) : n === 4;
      if (!Array.isArray(q.opts) || !nOk(q.opts.length)) errors.push(at + (multi ? ": câu chọn nhiều đáp án phải có 5 hoặc 6 lựa chọn" : ": phải có đúng 4 đáp án"));
      else {
        q.opts.forEach((o, k) => { if (!o || !text(o.en) || !text(o.vi)) errors.push(at + ": đáp án " + (k + 1) + " thiếu en hoặc vi"); });
        if (new Set(q.opts.map(o => o && o.en)).size !== q.opts.length) errors.push(at + ": có đáp án tiếng Anh trùng nhau");
      }
      const top = Array.isArray(q.opts) ? q.opts.length : 4;
      if (multi) {
        const okIdx = q.a.length >= 2 && q.a.length <= 3 && new Set(q.a).size === q.a.length
          && q.a.every(i => Number.isInteger(i) && i >= 0 && i < top);
        if (!okIdx) errors.push(at + ": đáp án đúng (a) phải là 2-3 vị trí khác nhau, trong phạm vi các lựa chọn");
        else if (q.a.length >= top - 1) errors.push(at + ": phải có ít nhất 2 lựa chọn sai");
        else if (!/Choose (TWO|THREE)/.test(q.q && q.q.en || "") || !/Chọn (HAI|BA)/.test(q.q && q.q.vi || "")) errors.push(at + ": đề phải ghi rõ số đáp án cần chọn (Choose TWO/THREE, Chọn HAI/BA)");
        else if ((q.a.length === 2) !== /Choose TWO/.test(q.q.en)) errors.push(at + ": số đáp án ghi trong đề không khớp với a");
      } else if (!Number.isInteger(q.a) || q.a < 0 || q.a > 3) errors.push(at + ": đáp án đúng (a) phải là 0-3");
      if (!text(q.exp)) errors.push(at + ": thiếu giải thích");
    });
    return errors;
  }

  // ===== Case study =====
  // cases: [{ id "C01", title, approach (agile|hybrid|predictive), en: [đoạn...], vi: [đoạn...], exhibit? }]
  // exhibit (bảng số liệu, tuỳ chọn): { title {en,vi}, head [{en,vi}], rows [[ô...]] }; ô là chuỗi hoặc {en,vi}.
  // Mỗi câu của case nằm trong caseQuestions và có trường case = mã case; một case có 3-8 câu.
  function validateCases(cases, caseQuestions) {
    const errors = [], text = x => typeof x === "string" && x.trim().length > 0;
    if (!Array.isArray(cases) || !cases.length) return ["Chưa có case study"];
    const ids = new Set();
    cases.forEach((c, i) => {
      const at = "Case #" + (i + 1) + (c && c.id ? " (" + c.id + ")" : "");
      if (!c || !/^C\d{2}$/.test(c.id)) { errors.push(at + ": mã case sai dạng (C và 2 chữ số)"); return; }
      if (ids.has(c.id)) errors.push(at + ": mã case bị trùng");
      ids.add(c.id);
      if (!text(c.title)) errors.push(at + ": thiếu title");
      if (!["agile", "hybrid", "predictive"].includes(c.approach)) errors.push(at + ": approach phải là agile, hybrid hoặc predictive");
      const paras = l => Array.isArray(l) && l.length >= 2 && l.every(text);
      if (!paras(c.en) || !paras(c.vi) || c.en.length !== c.vi.length) errors.push(at + ": tình huống cần ít nhất 2 đoạn, đủ cả en và vi và số đoạn bằng nhau");
      else if (c.en.join(" ").split(/\s+/).length < 120) errors.push(at + ": tình huống quá ngắn (dưới 120 từ)");
      if (c.exhibit !== undefined) {
        const x = c.exhibit, cell = v => text(v) || (v && text(v.en) && text(v.vi));
        const ok = x && x.title && text(x.title.en) && text(x.title.vi) && Array.isArray(x.head) && x.head.length >= 2 && x.head.length <= 6 && x.head.every(cell)
          && Array.isArray(x.rows) && x.rows.length >= 2 && x.rows.length <= 10 && x.rows.every(r => Array.isArray(r) && r.length === x.head.length && r.every(cell));
        if (!ok) errors.push(at + ": bảng số liệu (exhibit) sai cấu trúc");
      }
    });
    const count = {};
    (caseQuestions || []).forEach(q => {
      if (!ids.has(q.case)) errors.push("Câu " + q.id + ": thuộc case không tồn tại (" + q.case + ")");
      count[q.case] = (count[q.case] || 0) + 1;
    });
    ids.forEach(id => { if (!(count[id] >= 3 && count[id] <= 8)) errors.push("Case " + id + ": cần 3-8 câu hỏi (đang có " + (count[id] || 0) + ")"); });
    return errors;
  }

  return {
    CASES_PER_EXAM, caseGroups, validateCases,
    DOMAINS, DOMAIN_NAME, DOMAIN_SHORT, DOMAIN_ICON, DOMAIN_WEIGHT, AREAS, AREA_NAME, AREA_SHORT, AREA_ICON, MOCK_SETS, FULL_EXAMS, MOCK_KEEP, BREAK_SECONDS, BREAK_PAUSES_CLOCK, EXAM, NODE_SIZE, LEVEL_XP, BOX_DAYS, MASTER_BOX, BADGES,
    dateKey, parseKey, addDays, daysBetween, levelInfo, applyAnswer, dueIds, stars, nodesOf, nodeUnlocked,
    shuffle, streak, mockCounts, pickMock, mockSize, mockSeconds, mockSets, fullExams, sectionBounds, pickArea, areaStats, emptyState, normalizeState, parseImport, mergeStates, stableStringify,
    totalAnswered, totalCorrect, domainStats, earnedBadges, validateBank, isAssign, assignScore, isPull, pullScore, isHot, hotSpots, cpm, isPrac, evalExpr, parseNum, pracOk, pracScore, pracFilled, isMulti, correctSet, isCorrect
  };
})();
