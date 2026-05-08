function doGet(e) {
  try {
    const SPREADSHEET_ID = "YOUR_SPREADSHEET_ID_HERE";
    const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);

    let sheet = spreadsheet.getSheetByName("Anggota_Aktif");
    if (!sheet) {
      sheet = spreadsheet.insertSheet("Anggota_Aktif");
      sheet.getRange(1, 1).setValue("Nama Lengkap");
      sheet.getRange(1, 1).setFontWeight("bold").setBackground("#10b981").setFontColor("white");
    }

    const data = sheet.getDataRange().getValues();
    const names = [];

    for (let i = 1; i < data.length; i++) {
      if (data[i][0]) names.push(data[i][0]);
    }

    const uniqueNames = [...new Set(names)].sort();

    const output = ContentService.createTextOutput(JSON.stringify({
      status: "success",
      data: uniqueNames
    })).setMimeType(ContentService.MimeType.JSON);

    // Google Apps Script doesn't perfectly support these headers via ContentService directly, 
    // but we can try to wrap it as JSONP if strictly needed later. For now, JSON is fine if GET is hit properly.
    return output;

  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      status: "error",
      message: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

// Function to apply professional styling
function applyProfessionalFormatting(sheet, headers) {
  // 1. Set/Update Headers (Forces missing columns like "Lokasi" to appear)
  const headerRange = sheet.getRange(1, 1, 1, headers.length);
  headerRange.setValues([headers]);

  // 2. Style Headers
  headerRange.setFontWeight("bold");
  headerRange.setBackground("#10b981"); // Emerald 500
  headerRange.setFontColor("white");
  headerRange.setHorizontalAlignment("center");
  headerRange.setVerticalAlignment("middle");

  // 3. Freeze Header Row
  sheet.setFrozenRows(1);
}

function doPost(e) {
  try {
    const SPREADSHEET_ID = "YOUR_SPREADSHEET_ID_HERE"
    const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID)

    let data;
    try {
      data = JSON.parse(e.postData.contents);
    } catch (parseError) {
      return ContentService.createTextOutput(JSON.stringify({ status: "error", message: "Invalid JSON format" }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    const type = data.type || "registration"

    let sheetName = "";
    let headers = [];
    let rowData = [];

    function saveToAnggota(nama) {
      if (!nama) return;
      let anggotaSheet = spreadsheet.getSheetByName("Anggota_Aktif");
      if (!anggotaSheet) {
        anggotaSheet = spreadsheet.insertSheet("Anggota_Aktif");
        anggotaSheet.getRange(1, 1).setValue("Nama Lengkap");
        anggotaSheet.getRange(1, 1).setFontWeight("bold").setBackground("#10b981").setFontColor("white");
      }

      const existingData = anggotaSheet.getDataRange().getValues();
      let exists = false;
      for (let i = 1; i < existingData.length; i++) {
        if (existingData[i][0] === nama) {
          exists = true;
          break;
        }
      }
      if (!exists) {
        anggotaSheet.appendRow([nama]);
        anggotaSheet.autoResizeColumns(1, 1);
      }
    }

    if (type === "registration") {
      sheetName = "Pendaftaran";
      let sheet = spreadsheet.getSheetByName(sheetName);
      if (!sheet) sheet = spreadsheet.insertSheet(sheetName);

      headers = [
        "Timestamp",
        "Nama Lengkap",
        "Kelas",
        "No. WhatsApp",
        "Minat Pertanian",
        "Alasan Bergabung",
        "Status Validasi"
      ];

      rowData = [
        new Date(), // Timestamp
        data.nama,
        data.kelas,
        `'${data.noWhatsApp}`, // Prevent scientific notation for numbers
        data.minatPertanian,
        data.alasanBergabung,
        data.status || "Pending Review",
      ];

      // Format Sheet properly and ensure headers are there
      applyProfessionalFormatting(sheet, headers);

      // Append new data
      sheet.appendRow(rowData);

      // Cleanup visual layout after row is added
      sheet.autoResizeColumns(1, headers.length);
      const dataRange = sheet.getDataRange();
      dataRange.setVerticalAlignment("middle");

      saveToAnggota(data.nama);

    } else if (type === "attendance") {
      sheetName = "Absensi";
      let sheet = spreadsheet.getSheetByName(sheetName);
      if (!sheet) sheet = spreadsheet.insertSheet(sheetName);

      headers = [
        "Timestamp",
        "Nama Lengkap",
        "Kelas",
        "Agenda/Materi",
        "Status Kehadiran",
        "Lokasi",
        "Keterangan"
      ];

      rowData = [
        new Date(), // Timestamp
        data.nama,
        data.kelas,
        data.agenda,
        data.statusKehadiran,
        data.lokasi || "Tidak Terdeteksi",
        data.keterangan || "-"
      ];

      // Format Sheet properly and ensure headers are there (This solves the missing 'Lokasi' bug)
      applyProfessionalFormatting(sheet, headers);

      // Append new attendance
      sheet.appendRow(rowData);

      // Cleanup visual layout after row is added
      sheet.autoResizeColumns(1, headers.length);
      const dataRange = sheet.getDataRange();
      dataRange.setVerticalAlignment("middle");

      saveToAnggota(data.nama);

    } else if (type === "tugas") {
      sheetName = "Pengumpulan_Tugas";
      let sheet = spreadsheet.getSheetByName(sheetName);
      if (!sheet) sheet = spreadsheet.insertSheet(sheetName);

      headers = [
        "Timestamp",
        "Nama Lengkap",
        "Kategori Tugas",
        "Judul/Keterangan",
        "Link Lampiran",
        "Catatan Tambahan"
      ];

      rowData = [
        new Date(), // Timestamp
        data.nama,
        data.kategori,
        data.judul,
        data.link || "-",
        data.catatan || "-"
      ];

      // Format Sheet properly and ensure headers are there
      applyProfessionalFormatting(sheet, headers);

      // Append new attendance
      sheet.appendRow(rowData);

      // Cleanup visual layout after row is added
      sheet.autoResizeColumns(1, headers.length);
      const dataRange = sheet.getDataRange();
      dataRange.setVerticalAlignment("middle");

      saveToAnggota(data.nama);

    } else if (type === "add_name") {
      saveToAnggota(data.nama);
      return ContentService.createTextOutput(JSON.stringify({ status: "success", message: "Name added successfully" }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    return ContentService.createTextOutput(JSON.stringify({ status: "success" }))
      .setMimeType(ContentService.MimeType.JSON)
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ status: "error", message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON)
  }
}
