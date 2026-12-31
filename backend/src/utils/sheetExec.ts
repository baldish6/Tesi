import ExcelJS from "exceljs/dist/es5";
import {
  Giorno,
  Sheetz,
  printFile,
  getOrario,
  getAule,
} from "../utils/sheethelp.js";

let filename = "prvz.xlsx";

const prova = async () => {
  let sheet1 = new Sheetz("L31 - 1°", 1);

  let sheet2 = new Sheetz("L31 - 2°", 2);
  let sheet3 = new Sheetz("L31 - 3°", 3);

  let sheet4 = new Sheetz("LM18 - 1st", 1, "eng");
  let sheet5 = new Sheetz("LM18 - 2nd", 2, "eng");

  sheet1.createTablez("Informatica per la Comunicazione Digitale");

  sheet2.createTablez("Informatica");
  sheet2.createTablez("Informatica per la Comunicazione Digitale");

  sheet3.createTablez("Informatica");
  sheet3.createTablez("Informatica per la Comunicazione Digitale");

  sheet4.createTablez("prova");
  sheet4.addBottomEng("Acronym", "Denominazione", "Docente");
  sheet4.addBottomEng(
    "BDLT",
    "Blockchain and Distributed Ledger Technologie",
    "Andrea Morichetta - Marcelletti Alessandro",
  );

  sheet1.addBottom("Acronimo", "Corso di Studi", "Denominazione", "Docente");
  sheet1.addBottom(
    "MG P1",
    "INF + ICD",
    "Matematica Generale (Parte 1)",
    "Sonia L'Innocente",
  );
  sheet1.addBottom(
    "PT",
    "INF + ICD",
    "Programmazione Teoria",
    "Michele Loreti",
  );

  //nome , aula , giorno , inizio , fine
  sheet1.addValue("PT", "B1", Giorno.Lunedì, 10, 12, 1);
  sheet2.addValue("ASD-L", "B1", Giorno.Venerdì, 10, 12, 1);
  sheet2.addValue("IRS", "B1", Giorno.Martedì, 9, 10, 2);
  sheet3.addValue("AWMC M2", "LB1", Giorno.Martedì, 9, 12, 2);
  sheet2.addValue("SMM", "LB1", Giorno.Lunedì, 10, 17, 2);

  sheet2.addBottom("Acronimo", "Corso di Studi", "Denominazione", "Docente");
  sheet2.addBottom(
    "ASD-T",
    "INF + ICD",
    "Algoritmi e Strutture Dati Teoria",
    "Emanuela Merelli",
  );

  getOrario();
  getAule();

  // write to a file
  await printFile(filename);
};

export { prova };
