import ExcelJS from "exceljs/dist/es5";
import e from "express";

enum Giorno {
  Lunedì = " Lunedì",
  Martedì = "Martedì",
  Mercoledì = "Mercoledì",
  Giovedì = "Giovedì",
  Venerdì = " Venerdì",
}

type Oraz = 9 | 10 | 11 | 12 | 14 | 15 | 16 | 17 | 18;

var annoSc = 2026;
var semestre: 1 | 2 = 1;
let tbls = 15;
type lang = "it" | "eng";

const workbook = new ExcelJS.Workbook();

const orsheet = workbook.addWorksheet("Orario Docenti");
const tovIns = 0;

class Sheetz {
  name;
  sheet;
  tot_tb = 0;
  startSpace = 5;
  tot_btm = 0;
  lang;
  constructor(name: String, anno: 1 | 2 | 3, lang: lang = "it") {
    this.name = name;
    this.lang = lang;
    this.sheet = createSheet(name, anno, lang);
  }

  createTablez(name: String) {
    createTable(this.sheet, name, this.startSpace, this.lang);
    this.startSpace += tbls;
    this.tot_tb++;
  }

  addBottom(v1: String, v2: String, v3: String, v4: String): void {
    this.sheet.getRow(this.startSpace + this.tot_btm).values = [
      v1,
      v2,
      v3,
      ,
      ,
      ,
      ,
      ,
      ,
      v4,
    ];
    this.tot_btm++;
  }

  addBottomEng(v1: String, v2: String, v3: String): void {
    if (this.lang == "eng") {
      this.sheet.getRow(this.startSpace - 2 + this.tot_btm).values = [
        v1,
        v2,
        ,
        ,
        v3,
        ,
        ,
        ,
        ,
      ];
      this.tot_btm++;
    }
  }

  addValue(
    nome: String,
    aula: String,
    giorno: Giorno,
    inizio: Oraz,
    fine: Oraz,
    tbl: number,
  ) {
    if (inizio <= fine) {
      let colv = getColVal(giorno);
      var cellCheck = [];
      while (inizio <= fine) {
        const rowv = (inizio - 1 + (tbl - 1) * tbls).toString();
        const cellv1 = colv.charAt(0) + rowv;
        const cellv2 = colv.charAt(1) + rowv;
        if (inizio - 1 != 12) {
          cellCheck.push(cellv1, cellv2);
        }

        inizio++;
      }

      var goAhead: Boolean = true;

      cellCheck.forEach((value) => {
        let respz = this.sheet.getCell(value).value == null;
        if (!respz) {
          goAhead = false;
        }
      });

      if (goAhead) {
        cellCheck.forEach((value, index) => {
          if (index % 2 == 0) {
            this.sheet.getCell(value).value = nome;
          } else {
            this.sheet.getCell(value).value = aula;
          }
        });
      }
    }
  }
}

function createSheet(name: String, anno: 1 | 2 | 3, lang: lang) {
  const sheet = workbook.addWorksheet(name);

  sheet.mergeCells("A1:K1");
  sheet.getCell("A1").alignment = { vertical: "middle", horizontal: "center" };
  let titolo =
    lang == "it" ? "Orario Lezioni A.A. " : "Timetable 1st semester - A.Y. ";
  sheet.getCell("A1").value = titolo + annoSc + "/" + (annoSc + 1).toString();

  sheet.mergeCells("A2:B2");
  sheet.mergeCells("D2:J2");
  if (lang == "it") {
    sheet.getCell("A2").value = "Anno: ";
    sheet.getCell("C2").value = anno.toString();
    sheet.getCell("A3").value = "Semestre:";
    sheet.getCell("C3").value = semestre.toString();
  } else {
    sheet.getCell("A2").value = "Master of Science:";
    sheet.getCell("D2").value = "LM18 - Computer Science";
    sheet.getCell("A3").value = "Year:";
    sheet.getCell("D3").value = anno == 1 ? "1st" : "2nd";
  }

  sheet.getRow(1).font = { name: "Arial", bold: true };

  return sheet;
}

function createTable(
  sheet: any,
  materia: String,
  start: number,
  lang: lang = "it",
) {
  const startv = "B" + start;

  if (lang == "it") {
    sheet.mergeCells(startv + ":K" + start);
    sheet.getCell(startv).alignment = {
      vertical: "middle",
      horizontal: "center",
    };
    sheet.getCell(startv).value = materia;
  }

  let tst2 = [
    "9.00 - 10.00",
    "9.00 - 10.00",
    "10.00 - 11.00",
    "11.00 - 12.00",
    "12.00 - 13.00",
    "13:00 - 14:00",
    "14:00 - 15:00",
    "15:00 - 16:00",
    "16:00 - 17:00",
    "17:00 - 18:00",
    "18:00 - 19:00",
  ];

  let tst_eng = [
    "9am - 10am",
    "9am - 10am",
    "10am - 11am",
    "11am - 12pm",
    "12pm - 1pm",
    "1pm - 2pm",
    "2pm - 3pm",
    "3pm - 4pm",
    "4pm - 5pm",
    "5pm - 6pm",
    "6pm - 7pm",
  ];

  sheet.getColumn(1).font = { name: "Arial" };

  const secondv = lang == "it" ? "Aula" : "Room";

  if (lang == "it") {
    start += 2;
    tst2.forEach(addLeft);
  } else {
    tst_eng.forEach(addLeft);
  }

  function addLeft(value: string | undefined, index: number) {
    if (value != undefined) {
      sheet.getCell("A" + (start + index).toString()).value = value;
    }
  }

  if (lang == "it") {
    sheet.getRow(start).values = [
      ,
      ,
      Giorno.Lunedì.toString(),
      secondv,
      Giorno.Martedì.toString(),
      secondv,
      Giorno.Mercoledì.toString(),
      secondv,
      Giorno.Giovedì.toString(),
      secondv,
      Giorno.Venerdì.toString(),
      secondv,
    ];
  } else {
    sheet.getRow(start).values = [
      ,
      ,
      "Monday",
      secondv,
      "Tuesday",
      secondv,
      "Wednesday",
      secondv,
      "Thursday",
      secondv,
      "Friday",
      secondv,
    ];
  }
}

function getColVal(giorno: Giorno) {
  switch (giorno) {
    case Giorno.Lunedì:
      return "BC";
    case Giorno.Martedì:
      return "DE";
    case Giorno.Mercoledì:
      return "FG";
    case Giorno.Giovedì:
      return "HI";
    case Giorno.Venerdì:
      return "JK";
  }
}

async function printFile(filename: String) {
  // write to a file
  await workbook.xlsx.writeFile(filename);
}

function getOrario() {
  orsheet.mergeCells("A1:J1");
  orsheet.getCell("A1").value =
    "Orario Lezioni " +
    semestre +
    "° semestre A.A. " +
    annoSc +
    "/" +
    (annoSc + 1).toString();
  orsheet.mergeCells("A3:B3");

  orsheet.getCell("A3").value = "Docente";
  orsheet.getCell("C3").value = "Denominazione Corso";
  orsheet.getCell("D3").value = "CFU";
  orsheet.getCell("E3").value = "Sem. ";
  orsheet.getCell("F3").value = "Lun.";
  orsheet.getCell("G3").value = "Mar.";
  orsheet.getCell("H3").value = "Mer.";
  orsheet.getCell("I3").value = "Giov.";
  orsheet.getCell("J3").value = "Ven.";
}

function addOrarioVal(
  docente: String,
  denom: String,
  cfu: number,
  giorni: (number | Giorno)[][],
) {
  const rv = 3;
}

function getAule() {
  const sheet = workbook.addWorksheet("Aule");
}

export { Giorno, Sheetz, printFile, getOrario, getAule };
