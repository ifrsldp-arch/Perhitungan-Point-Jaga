/**
 * Cari baris pegawai pada sheet JADWAL
 */
function cariBarisJadwal(idPegawai){

  const ss = SpreadsheetApp.getActiveSpreadsheet();

  const sheet = ss.getSheetByName(CONFIG.JADWAL);

  const data = sheet.getDataRange().getValues();

  for(let i=2;i<data.length;i++){

    if(data[i][0]==idPegawai){

      return i+1;

    }

  }

  return null;

}
/**
 * Menghitung jumlah shift kerja pegawai
 */
function hitungShiftWajib(idPegawai){

  const ss = SpreadsheetApp.getActiveSpreadsheet();

  const sheet = ss.getSheetByName(CONFIG.JADWAL);

  const row = cariBarisJadwal(idPegawai);

  if(row==null){

    return 0;

  }

  const lastColumn = sheet.getLastColumn();

const values = sheet
  .getRange(row,3,1,lastColumn-2)
  .getValues()[0];

  let total = 0;

  values.forEach(function(v){

    if(v=="P" || v=="S" || v=="M"){

      total++;

    }

  });

  return total;

}