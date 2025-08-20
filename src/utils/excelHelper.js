import * as XLSX from "xlsx";
import { dataURLtoFile } from "./common";

export const excelHelper = (
  data,
  filename,
  sheetName,
  ext,
  generate = false
) => {
  const ws = XLSX.utils.json_to_sheet(data);
  let workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, ws, sheetName);

  if (generate === true) {
    let wbout = XLSX.write(workbook, { bookType: "xlsx", type: "base64" });
    return dataURLtoFile(wbout, filename, ext);
  } else {
    XLSX.writeFile(workbook, `${filename}.${ext || "xlsx"}`);
  }
};

export const excelHelperCustom = (
  dataHeader,
  data,
  filename,
  sheetName,
  ext,
  generate = false
) => {
  const ws = XLSX.utils.aoa_to_sheet(
    [
      [
        dataHeader.P,
        dataHeader.tglProsesTransaksi,
        dataHeader.norekPendebitan,
        dataHeader.totalRecord,
        dataHeader.totalNominal,
      ],
    ],
    { skipHeader: true }
  );
  XLSX.utils.sheet_add_json(ws, data, { origin: "A2", skipHeader: true });
  let workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, ws, sheetName);

  const header = Object.values(data[0]); // columns name
  let wscols = [];
  for (let i = 0; i < header.length; i++) {
    // columns length added
    wscols.push({ wch: header[i].length + 1 });
  }
  ws["!cols"] = wscols;

  if (generate === true) {
    let wbout = XLSX.write(workbook, { bookType: "xlsx", type: "base64" });
    return dataURLtoFile(wbout, filename, ext);
  } else {
    XLSX.writeFile(workbook, `${filename}.${ext || "xlsx"}`);
  }
};

export const excelHelperDOMTable = (filename, sheetName, ext, idTabel) => {
  let workbook = XLSX.utils.book_new();
  const ws = XLSX.utils.table_to_sheet(document.getElementById(idTabel), {
    raw: true,
  });
  XLSX.utils.book_append_sheet(workbook, ws, sheetName);
  XLSX.writeFile(workbook, `${filename}.${ext || "xlsx"}`);
};

export const excelHelperTwoData = (
  firstData,
  secondData,
  filename,
  sheetName,
  ext,
  generate = false
) => {
  const ws = XLSX.utils.json_to_sheet(firstData);
  XLSX.utils.sheet_add_json(ws, secondData, {
    origin: firstData.length + 2,
    skipHeader: true,
  });
  let workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, ws, sheetName);

  if (generate === true) {
    let wbout = XLSX.write(workbook, { bookType: "xlsx", type: "base64" });
    return dataURLtoFile(wbout, filename, ext);
  } else {
    XLSX.writeFile(workbook, `${filename}.${ext || "xlsx"}`);
  }
};
