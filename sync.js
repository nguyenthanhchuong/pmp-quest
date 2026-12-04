// Đồng bộ tiến độ giữa các thiết bị qua Google Apps Script (xem apps-script.gs).
// Không đụng DOM, nhận hàm fetch từ ngoài vào nên test được bằng máy chủ giả (test.html).
//
// Giao thức (mọi yêu cầu là POST, thân text/plain để khỏi bị chặn CORS preflight):
//   { pin, action: "get" }                      -> { ok, rev, data: "<chuỗi JSON>" | null }
//   { pin, action: "put", baseRev, data }       -> { ok, rev }
//                                               |  { ok: false, conflict: true, rev, data }
// "rev" tăng 1 sau mỗi lần ghi. Ghi kèm baseRev: nếu máy khác vừa ghi xen vào thì máy chủ từ
// chối (conflict) để máy này kéo về, gộp lại rồi ghi lại — không bao giờ ghi đè mù.
const Sync = (() => {
  const MAX_ATTEMPTS = 4;

  async function post(url, fetchFn, body, timeoutMs) {
    const ctl = typeof AbortController === "function" ? new AbortController() : null;
    const timer = ctl ? setTimeout(() => ctl.abort(), timeoutMs || 25000) : null;
    let res;
    try {
      res = await fetchFn(url, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(body),
        signal: ctl ? ctl.signal : undefined
      });
    } catch (e) {
      throw new Error(e && e.name === "AbortError" ? "Quá thời gian chờ" : "Không có kết nối");
    } finally {
      if (timer) clearTimeout(timer);
    }
    if (!res.ok) throw new Error("Máy chủ trả lỗi " + res.status);
    let json;
    try { json = await res.json(); } catch (e) { throw new Error("Phản hồi không đọc được (kiểm tra lại đường dẫn Apps Script)"); }
    return json;
  }

  // opts: { url, pin, getLocal: () => state, fetchFn }
  // Trả về { merged, rev, pushed }. Ném lỗi (message tiếng Việt) nếu thất bại.
  async function run(opts) {
    const { url, pin, getLocal } = opts;
    const fetchFn = opts.fetchFn || fetch.bind(globalThis);
    if (!url) throw new Error("Chưa cấu hình đường dẫn đồng bộ");
    if (!pin) throw new Error("Chưa nhập mã PIN");

    for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
      const got = await post(url, fetchFn, { pin, action: "get" });
      if (!got.ok) throw new Error(got.error || "Máy chủ từ chối");

      let remote = null;
      if (got.data) {
        try { remote = Logic.normalizeState(JSON.parse(got.data)); }
        catch (e) { throw new Error("Dữ liệu trên Google bị hỏng, không đọc được"); }
      }
      // Lấy trạng thái máy này MỚI mỗi vòng: người dùng có thể vừa trả lời thêm câu trong lúc chờ mạng.
      const local = getLocal();
      // Luôn đi qua mergeStates (kể cả khi chưa có gì trên Google) để dữ liệu ghi lên có dạng chuẩn,
      // nhờ đó phép so sánh "có gì mới cần đẩy lên không" không báo nhầm.
      const merged = Logic.mergeStates(local, remote || local);

      if (remote && Logic.stableStringify(merged) === Logic.stableStringify(remote)) {
        return { merged, rev: got.rev, pushed: false };
      }

      const put = await post(url, fetchFn, { pin, action: "put", baseRev: got.rev, data: JSON.stringify(merged) });
      if (put.ok) return { merged, rev: put.rev, pushed: true };
      if (!put.conflict) throw new Error(put.error || "Máy chủ từ chối");
      // Máy khác vừa ghi xen vào: quay lại kéo bản mới nhất rồi gộp lại.
    }
    throw new Error("Máy khác đang ghi liên tục, thử lại sau ít phút");
  }

  return { run };
})();
