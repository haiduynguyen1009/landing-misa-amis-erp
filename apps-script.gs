// Dán vào Tiện ích mở rộng > Apps Script của Google Sheet nhận đăng ký,
// rồi Triển khai > Tùy chọn triển khai mới > Ứng dụng web
// (Thực thi dưới tên: Tôi; Ai có quyền truy cập: Bất kỳ ai).
// Lấy URL kết thúc bằng /exec điền vào CONFIG.formEndpoint trong index.html.

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var p = e.parameter;
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    sheet.appendRow([
      new Date(),
      text(p.name),
      text(p.phone),
      text(p.company),
      text(p.size),
      text(p.interest)
    ]);
    return ContentService.createTextOutput("ok");
  } finally {
    lock.releaseLock();
  }
}

// Giữ số 0 đầu của số điện thoại và chặn công thức do người lạ gửi vào.
function text(v) {
  return "'" + String(v || "").slice(0, 300);
}
