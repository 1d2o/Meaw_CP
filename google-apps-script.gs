/**
 * Maew Cosplay - Google Apps Script for Live Google Sheets Sync
 * 
 * วิธีติดตั้ง (ทำครั้งเดียว):
 * 1. เปิด Google Sheet ของร้าน -> เมนู ส่วนขยาย (Extensions) -> Apps Script
 * 2. ลบโค้ดเดิมทั้งหมด แล้ววางโค้ดนี้ลงไป กด Save
 * 3. กด Deploy -> New deployment -> เลือกประเภทเป็น Web app
 * 4. ตั้งค่า Execute as: "Me" และ Who has access: "Anyone" -> กด Deploy
 * 5. คัดลอก Web App URL มาวางในหน้า Admin -> แท็บ "เชื่อมต่อ Google Sheets"
 */

function doGet(e) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var products = readSheetAsObjects(ss, 'Products');
    var bookings = readSheetAsObjects(ss, 'Bookings');
    return jsonResponse({ ok: true, products: products, bookings: bookings });
  } catch (err) {
    return jsonResponse({ ok: false, error: err.toString() });
  }
}

function doPost(e) {
  try {
    var payload = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();

    if (Array.isArray(payload.products)) {
      writeObjectsToSheet(ss, 'Products', [
        'id', 'name', 'category', 'size', 'price', 'deposit', 'status', 'image', 'description', 'createdAt'
      ], payload.products);
    }

    if (Array.isArray(payload.bookings)) {
      writeObjectsToSheet(ss, 'Bookings', [
        'id', 'productId', 'productName', 'customerName', 'contact', 'startDate', 'endDate', 'status', 'note', 'createdAt'
      ], payload.bookings);
    }

    return jsonResponse({
      ok: true,
      syncedAt: new Date().toISOString(),
      productCount: Array.isArray(payload.products) ? payload.products.length : 0,
      bookingCount: Array.isArray(payload.bookings) ? payload.bookings.length : 0
    });
  } catch (err) {
    return jsonResponse({ ok: false, error: err.toString() });
  }
}

function writeObjectsToSheet(ss, sheetName, headers, items) {
  var sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
  }
  sheet.clearContents();

  var rows = [headers];
  for (var i = 0; i < items.length; i++) {
    var item = items[i] || {};
    var row = [];
    for (var h = 0; h < headers.length; h++) {
      var key = headers[h];
      var val = item[key] !== undefined && item[key] !== null ? item[key] : '';
      if (key === 'image' && String(val).indexOf('data:') === 0) {
        val = '[Uploaded Image]';
      }
      row.push(val);
    }
    rows.push(row);
  }

  sheet.getRange(1, 1, rows.length, headers.length).setValues(rows);
  sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold').setBackground('#E0F4FF');
  sheet.setFrozenRows(1);
}

function readSheetAsObjects(ss, sheetName) {
  var sheet = ss.getSheetByName(sheetName);
  if (!sheet) return [];
  var data = sheet.getDataRange().getValues();
  if (data.length < 2) return [];

  var headers = data[0];
  var results = [];
  for (var r = 1; r < data.length; r++) {
    var row = data[r];
    if (!row[0] && !row[1]) continue;
    var obj = {};
    for (var c = 0; c < headers.length; c++) {
      obj[String(headers[c])] = row[c];
    }
    results.push(obj);
  }
  return results;
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
