const SHEET_NAME = "교육결과";

function doPost(e) {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = getOrCreateSheet_(spreadsheet);
  const payload = JSON.parse(e.postData.contents);
  const submittedAt = payload.submittedAt ? new Date(payload.submittedAt) : new Date();

  payload.details.forEach(function(detail) {
    sheet.appendRow([
      submittedAt,
      payload.name,
      payload.score,
      payload.total,
      payload.percent,
      detail.number,
      detail.question,
      detail.selected,
      detail.answer,
      detail.correct ? "정답" : "오답"
    ]);
  });

  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}

function getOrCreateSheet_(spreadsheet) {
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "제출일시",
      "이름",
      "점수",
      "총점",
      "정답률",
      "문항번호",
      "문항",
      "제출답안",
      "정답",
      "결과"
    ]);
  }

  return sheet;
}
