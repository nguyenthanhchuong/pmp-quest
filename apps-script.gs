/**
 * PMP Quest - phần chạy trên Google (Apps Script) để đồng bộ tiến độ giữa các máy.
 *
 * Script này chỉ LƯU và TRẢ nguyên một khối dữ liệu tiến độ. Việc gộp dữ liệu hai máy
 * nằm ở trình duyệt (logic.js), nên đổi luật gộp không cần deploy lại script này.
 *
 * CÁCH CÀI (làm một lần):
 *  1. Tạo một Google Sheet MỚI, đặt tên "PMP Quest - Tien do". Không dùng chung với sổ chi tiêu.
 *  2. Trong Sheet: Tiện ích mở rộng (Extensions) > Apps Script.
 *  3. Xoá hết code mẫu, dán toàn bộ file này vào, rồi bấm LƯU (Ctrl+S).
 *  4. Đặt mã PIN, KHÔNG ghi vào code:
 *     Project Settings (bánh răng bên trái) > Script Properties >
 *     Add script property > Property: PIN | Value: mã riêng của anh > Save.
 *  5. Chạy hàm thuQuyen (chọn hàm trong ô phía trên rồi bấm Chạy) để Google xin quyền
 *     truy cập Sheet. Chấp nhận quyền. Khung "Nhật ký thực thi" phải hiện "Quyền đã thông".
 *  6. Bấm Triển khai (Deploy) > Tuỳ chọn triển khai mới (New deployment)
 *     - Loại: Ứng dụng web (Web app)
 *     - Thực thi với tư cách (Execute as): Tôi (Me)
 *     - Ai có quyền truy cập (Who has access): Bất kỳ ai (Anyone)
 *  7. Copy URL nhận được (dạng https://script.google.com/macros/s/.../exec), gửi cho em để
 *     đưa vào app. Mở URL đó trên trình duyệt sẽ thấy dòng "PMP Quest sync: sẵn sàng".
 *
 * ĐỔI PIN VỀ SAU: sửa giá trị trong Script Properties, có hiệu lực ngay, không phải deploy lại.
 * SỬA CODE VỀ SAU: phải Deploy > Manage deployments > Edit > Version: New version > Deploy,
 * nếu không bản đang chạy vẫn là code cũ.
 *
 * "Anyone" là bắt buộc để trang web gọi được, nhưng mọi yêu cầu đều phải kèm đúng PIN,
 * và nhập sai nhiều lần sẽ bị khoá tạm.
 */

function layPin_() {
  return PropertiesService.getScriptProperties().getProperty("PIN");
}

// ===== Khoá tạm khi nhập sai PIN nhiều lần (giống hai sổ chi tiêu) =====
// URL nằm trong repo public nên PIN là lớp chắn duy nhất; không có khoá này thì người lạ
// dò PIN được không giới hạn.
const KHOA_BAC = [
  { tuLan: 12, giay: 1800 },
  { tuLan:  8, giay:  300 },
  { tuLan:  5, giay:   60 }
];
const CACHE_DEM = "pin_sai_lien_tiep";
const CACHE_KHOA_DEN = "pin_khoa_den";
const DEM_HET_HAN_GIAY = 3600;

function cache_() { return CacheService.getScriptCache(); }

function conPhaiChoGiay_() {
  const den = Number(cache_().get(CACHE_KHOA_DEN) || 0);
  if (!den) return 0;
  const con = Math.ceil((den - Date.now()) / 1000);
  return con > 0 ? con : 0;
}

function ghiNhanSaiPin_() {
  // Khoá script khi cộng dồn: kẻ dò PIN bắn nhiều yêu cầu song song, không có khoá thì
  // các luồng cùng đọc một giá trị cũ và bộ đếm gần như đứng yên.
  const lock = LockService.getScriptLock();
  try { lock.waitLock(5000); } catch (err) { return 0; }
  try {
    const c = cache_();
    const soLan = Number(c.get(CACHE_DEM) || 0) + 1;
    c.put(CACHE_DEM, String(soLan), DEM_HET_HAN_GIAY);
    const bac = KHOA_BAC.find(b => soLan >= b.tuLan);
    if (bac) {
      c.put(CACHE_KHOA_DEN, String(Date.now() + bac.giay * 1000), bac.giay + 60);
      return bac.giay;
    }
    return 0;
  } finally {
    lock.releaseLock();
  }
}

function xoaDauVetSaiPin_() {
  cache_().removeAll([CACHE_DEM, CACHE_KHOA_DEN]);
}

function moTaThoiGian_(giay) {
  if (giay >= 60) return Math.ceil(giay / 60) + " phút";
  return giay + " giây";
}

function reply_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

// ===== Kho dữ liệu trong Sheet "TienDo" =====
// Ô A2 = số phiên bản (rev), B2 = lần ghi cuối, C2 = số mảnh dữ liệu.
// Dữ liệu cắt thành mảnh <= 40.000 ký tự nằm ở cột A từ dòng 5, vì một ô Sheet chỉ chứa
// tối đa 50.000 ký tự mà tiến độ học sẽ lớn dần.
// Mỗi mảnh có dấu "~" ở đầu: nếu mảnh bắt đầu bằng chữ số hoặc dấu "=" thì Sheet tự đổi
// thành số / công thức và làm hỏng dữ liệu. Khi đọc thì bỏ dấu "~" đi.
const SHEET_TIEN_DO = "TienDo";
const DONG_MANH_DAU = 5;
const MANH_TOI_DA = 40000;
const DU_LIEU_TOI_DA = 1000000;   // 1 triệu ký tự: rộng gấp hàng chục lần dữ liệu thật

function sheetTienDo_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_TIEN_DO);
  if (!sh) {
    sh = ss.insertSheet(SHEET_TIEN_DO);
    sh.getRange(1, 1, 1, 3).setValues([["Phiên bản", "Lần ghi cuối", "Số mảnh"]]).setFontWeight("bold");
    sh.getRange(2, 1, 1, 3).setValues([[0, "", 0]]);
    sh.getRange(4, 1).setValue("Dữ liệu tiến độ (đừng sửa tay)").setFontWeight("bold");
    sh.setFrozenRows(1);
  }
  return sh;
}

function docKho_() {
  const sh = sheetTienDo_();
  const meta = sh.getRange(2, 1, 1, 3).getValues()[0];
  const rev = Number(meta[0]) || 0;
  const n = Number(meta[2]) || 0;
  if (n < 1) return { rev: rev, data: null };
  const rows = sh.getRange(DONG_MANH_DAU, 1, n, 1).getValues();
  const data = rows.map(function (r) { return String(r[0]).slice(1); }).join("");
  return { rev: rev, data: data };
}

function ghiKho_(data) {
  const sh = sheetTienDo_();
  const cu = Number(sh.getRange(2, 3).getValue()) || 0;
  const manh = [];
  for (let i = 0; i < data.length; i += MANH_TOI_DA) manh.push(["~" + data.slice(i, i + MANH_TOI_DA)]);

  // Ghi mảnh trước, ghi số phiên bản SAU CÙNG: nếu chết giữa chừng thì phiên bản cũ vẫn
  // trỏ tới số mảnh cũ, người đọc không thấy dữ liệu nửa cũ nửa mới với phiên bản mới.
  if (cu > manh.length) sh.getRange(DONG_MANH_DAU + manh.length, 1, cu - manh.length, 1).clearContent();
  sh.getRange(DONG_MANH_DAU, 1, manh.length, 1).setValues(manh);
  const rev = (Number(sh.getRange(2, 1).getValue()) || 0) + 1;
  sh.getRange(2, 1, 1, 3).setValues([[rev, new Date().toISOString(), manh.length]]);
  return rev;
}

function doGet() {
  // Chỉ để anh mở URL kiểm tra đã deploy đúng chưa. Không trả dữ liệu, không cần PIN.
  return ContentService.createTextOutput("PMP Quest sync: sẵn sàng")
    .setMimeType(ContentService.MimeType.TEXT);
}

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents);
    const pinThat = layPin_();

    // Chưa cài PIN thì KHOÁ HẲN: nếu bỏ qua bước này, pinThat là null và người gửi pin
    // null/thiếu sẽ khớp -> mở toang.
    if (!pinThat) {
      return reply_({ ok: false, error: "Chưa cài PIN: vào Project Settings > Script Properties, thêm khoá PIN." });
    }

    // Đang khoá thì chặn TRƯỚC, không so PIN, kẻo kẻ dò vẫn biết mã đúng qua việc thử lúc sắp hết khoá.
    const choGiay = conPhaiChoGiay_();
    if (choGiay > 0) {
      return reply_({ ok: false, error: "Sai PIN nhiều lần, tạm khoá. Thử lại sau " + moTaThoiGian_(choGiay) + "." });
    }

    if (typeof body.pin !== "string" || body.pin !== pinThat) {
      const khoaGiay = ghiNhanSaiPin_();
      if (khoaGiay > 0) {
        return reply_({ ok: false, error: "Sai PIN nhiều lần, tạm khoá. Thử lại sau " + moTaThoiGian_(khoaGiay) + "." });
      }
      return reply_({ ok: false, error: "PIN không đúng" });
    }
    xoaDauVetSaiPin_();

    // Mọi thao tác đọc/ghi kho đều trong khoá: hai máy gọi cùng lúc thì lần lượt, không xen nhau.
    const lock = LockService.getScriptLock();
    try { lock.waitLock(15000); } catch (err) {
      return reply_({ ok: false, error: "Máy chủ đang bận, thử lại sau vài giây" });
    }
    try {
      if (body.action === "get") {
        const k = docKho_();
        return reply_({ ok: true, rev: k.rev, data: k.data });
      }

      if (body.action === "put") {
        if (typeof body.data !== "string" || !body.data) return reply_({ ok: false, error: "Thiếu dữ liệu" });
        if (body.data.length > DU_LIEU_TOI_DA) return reply_({ ok: false, error: "Dữ liệu quá lớn" });
        const k = docKho_();
        // Máy khác đã ghi xen vào kể từ lần máy này đọc: từ chối, trả bản mới để máy gọi gộp lại.
        if (Number(body.baseRev) !== k.rev) {
          return reply_({ ok: false, conflict: true, rev: k.rev, data: k.data });
        }
        return reply_({ ok: true, rev: ghiKho_(body.data) });
      }
    } finally {
      lock.releaseLock();
    }

    return reply_({ ok: false, error: "Không rõ yêu cầu: " + body.action });
  } catch (err) {
    return reply_({ ok: false, error: String(err) });
  }
}

// Chạy MỘT LẦN để Google xin quyền truy cập Sheet (xem bước 5 ở đầu file).
// Google chỉ xin quyền cho đúng nhánh code đang chạy; deploy xong mà chưa có đoạn nào
// đụng tới Sheet chạy qua thì lần đồng bộ đầu tiên mới văng lỗi quyền.
function thuQuyen() {
  const k = docKho_();
  const msg = "Quyền đã thông. Phiên bản hiện tại: " + k.rev + ", " + (k.data ? k.data.length + " ký tự" : "chưa có dữ liệu") + ".";
  Logger.log(msg);   // hiện ở khung "Nhật ký thực thi" (Execution log) bên dưới
  return msg;
}
