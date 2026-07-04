//======================================================
// FORMHANDLER.GS
// Modul Pengajuan Pergantian Shift
//======================================================

/**
 * Trigger ketika Google Form dikirim
 *
 * Form Responses
 * 0 = Timestamp
 * 1 = Email
 * 2 = Tanggal Shift
 * 3 = Shift
 * 4 = Pegawai Yang Digantikan
 * 5 = Alasan
 */

function onFormSubmit(e) {

  const ss = SpreadsheetApp.getActiveSpreadsheet();

  const sheet = ss.getSheetByName(CONFIG.PENGAJUAN);

  const row = e.values;

  //----------------------------------------------------
  // Ambil data dari Form
  //----------------------------------------------------

  const timestamp = row[0];

const tanggalShift = row[1];

const shift = row[2];

const pegawaiDiganti = row[3];

const alasan = row[4];

const emailPengaju = row[5];

// (row[6] = Pegawai Pengganti jika nanti dipakai)

  //----------------------------------------------------
  // Cari Data Pengaju
  //----------------------------------------------------

  const pegawai = cariPegawaiByEmail(emailPengaju);

  if (pegawai == null) {

    Logger.log("Pegawai tidak ditemukan.");

    return;

  }

  //----------------------------------------------------
  // Pisahkan ID & Nama Pegawai yang Diganti
  //----------------------------------------------------

  const idPegawaiDiganti = ambilIDPegawai(pegawaiDiganti);

  const namaPegawaiDiganti = ambilNamaPegawai(pegawaiDiganti);
  
  const pegawaiPengganti = cariPegawaiByEmail(emailPengaju);

  const pegawaiYangDiganti = cariPegawaiByID(idPegawaiDiganti);


  let statusPegawai = "Menunggu";

  let statusAdmin = "Belum Diproses";

  let status = "Pengajuan Baru";
  if(pegawaiPengganti==null){

  statusPegawai="Ditolak";

  statusAdmin="Ditolak Sistem";

  status="Email tidak dikenal";

}
else if(pegawaiPengganti.id==pegawaiYangDiganti.id){

  statusPegawai="Ditolak";

  statusAdmin="Ditolak Sistem";

  status="Tidak boleh mengganti diri sendiri";

}
  //----------------------------------------------------
  // Membuat ID Transaksi
  //----------------------------------------------------

  const idTransaksi = buatIDTransaksi();

  //----------------------------------------------------
  // Simpan ke Sheet PENGAJUAN_SHIFT
  //----------------------------------------------------

  sheet.appendRow([

    idTransaksi,               // A

    timestamp,                 // B

    pegawaiPengganti.email,             // C

    pegawaiPengganti.id,                // D

    pegawaiPengganti.nama,              // E

    tanggalShift,              // F

    shift,                     // G

    idPegawaiDiganti,          // H

    namaPegawaiDiganti,        // I

    alasan,                    // J

    statusPegawai,                // K Status Pegawai

    statusAdmin,          // L Status Admin

    status,          // M Status

    "",                        // N Tanggal Approve

    ""                         // O Point Dipindahkan

  ]);

  //----------------------------------------------------
  // Log
  //----------------------------------------------------

  Logger.log("====================================");

  Logger.log("TRANSAKSI BERHASIL");

  Logger.log(idTransaksi);

  Logger.log(pegawaiPengganti.nama);

  Logger.log(idPegawaiDiganti);

  Logger.log(namaPegawaiDiganti);

  Logger.log("====================================");

}


//======================================================
// HELPER
//======================================================

/**
 * Mengambil ID Pegawai dari dropdown
 *
 * Contoh:
 * TT006 - APRIANTI
 *
 * hasil:
 * TT006
 */

function ambilIDPegawai(teks) {

  return teks.split("-")[0].trim();

}


/**
 * Mengambil Nama Pegawai dari dropdown
 *
 * Contoh:
 * TT006 - APRIANTI
 *
 * hasil:
 * APRIANTI
 */

function ambilNamaPegawai(teks) {

  return teks.split("-")[1].trim();

}


//======================================================
// UTILITAS
//======================================================

/**
 * Membuat ID Transaksi
 *
 * Contoh:
 *
 * PS-20260705-0001
 */

function buatIDTransaksi() {

  const ss = SpreadsheetApp.getActiveSpreadsheet();

  const sheet = ss.getSheetByName(CONFIG.PENGAJUAN);

  const tanggal = Utilities.formatDate(

    new Date(),

    Session.getScriptTimeZone(),

    "yyyyMMdd"

  );

  const nomor = String(sheet.getLastRow()).padStart(4, "0");

  return "PS-" + tanggal + "-" + nomor;

}