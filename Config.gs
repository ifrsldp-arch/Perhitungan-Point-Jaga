/**
 * Membuat menu ketika Spreadsheet dibuka
 */
function onOpen() {

  SpreadsheetApp.getUi()
    .createMenu("🏥 Point Farmasi")
    .addItem("Tes Sistem", "tesSistem")
    .addSeparator()
    .addItem("Baca Master Pegawai", "bacaMasterPegawai")
    .addItem("Tes Hitung Shift", "tesHitungShift")
    .addToUi();

}


/**
 * Tes koneksi Apps Script
 */
function tesSistem(){

  SpreadsheetApp.getUi().alert(
    "Sistem Point Farmasi berhasil berjalan."
  );

}