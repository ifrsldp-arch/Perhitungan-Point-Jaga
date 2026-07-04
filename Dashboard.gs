/**
 * Membaca seluruh data pegawai
 */
function bacaMasterPegawai(){

  const ss = SpreadsheetApp.getActiveSpreadsheet();

  const sheet = ss.getSheetByName(CONFIG.MASTER);

  if(!sheet){

    SpreadsheetApp.getUi().alert("Sheet Master_Pegawai tidak ditemukan.");

    return;

  }

  const data = sheet.getDataRange().getValues();

  Logger.clear();

  Logger.log("===== MASTER PEGAWAI =====");

  for(let i=1;i<data.length;i++){

    Logger.log(
      "%s | %s | %s | %s | %s",
      data[i][0],
      data[i][1],
      data[i][2],
      data[i][3],
      data[i][4]
    );

  }

  SpreadsheetApp.getUi().alert(
    "Berhasil membaca " + (data.length-1) + " pegawai."
  );

}
/**
 * Cari pegawai berdasarkan ID
 */
function cariPegawaiByID(idPegawai){

  const ss = SpreadsheetApp.getActiveSpreadsheet();

  const sheet = ss.getSheetByName(CONFIG.MASTER);

  const data = sheet.getDataRange().getValues();

  for(let i=1;i<data.length;i++){

    if(data[i][0]==idPegawai){

      return{

        id:data[i][0],

        nama:data[i][1],

        email:data[i][2],

        profesi:data[i][3],

        point:data[i][4]

      };

    }

  }

  return null;

}
/**
 * Cari pegawai berdasarkan Email
 */
function cariPegawaiByEmail(email){

  const ss = SpreadsheetApp.getActiveSpreadsheet();

  const sheet = ss.getSheetByName(CONFIG.MASTER);

  const data = sheet.getDataRange().getValues();

  email = String(email).trim().toLowerCase();

  for(let i=1;i<data.length;i++){

    const emailMaster = String(data[i][2]).trim().toLowerCase();

    if(emailMaster==email){

      return{

        id:data[i][0],

        nama:data[i][1],

        email:data[i][2],

        profesi:data[i][3],

        point:data[i][4]

      };

    }

  }

  return null;

}
/**
 * Mencari pegawai berdasarkan ID
 */
function cariPegawaiByID(idPegawai){

  const ss = SpreadsheetApp.getActiveSpreadsheet();

  const sheet = ss.getSheetByName(CONFIG.MASTER);

  const data = sheet.getDataRange().getValues();

  for(let i=1;i<data.length;i++){

    if(String(data[i][0]).trim()==String(idPegawai).trim()){

      return{

        id:data[i][0],

        nama:data[i][1],

        email:data[i][2],

        profesi:data[i][3],

        point:data[i][4],

        shift:data[i][5]

      };

    }

  }

  return null;

}