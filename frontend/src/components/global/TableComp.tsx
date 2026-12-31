import th from '@fullcalendar/react/locales/th'
import React, { useState } from 'react'
import { useFormState } from 'react-dom'

const TableComp = () => {
  const [anno, setAnno] = useState(2026)
  const [annoV, setAnnoV] = useState(1)
  const [semestre, setSemestre] = useState(2)
  const [materia, setMateria] = useState(
    'Informatica - Informatica per la Comunicazione Digitale',
  )

  /* ------------------------------------------------------ */

  const giorni = ['Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì']
  const ore = [
    '09:00 - 10:00',
    '10:00 - 11:00',
    '11:00 - 12:00',
    '12:00 - 13:00',
    '13-00 - 14:00',
    '14:00 - 15:00',
    '15:00 - 16:00',
    '16:00 - 17:00',
    '17:00 - 18:00',
    '18:00 - 19:00',
  ]

  var corso_studi = ''

  const aula = 'B1'

  const splt = materia.split('-')
  corso_studi = splt[0].substring(0, 3).toUpperCase() + ' + '

  const ttl = splt[1].replaceAll(' ', '')

  var sL = ttl.length
  var i = 0
  for (; i < sL; i++) {
    if (ttl.charAt(i) === ttl.charAt(i).toUpperCase()) {
      corso_studi = corso_studi + ttl.charAt(i)
    }
  }

  /* ------------------------------------------------------ */

  class infoVal {
    acronimo
    corsoDiStudio
    denominazione
    docente
    constructor(denom: String, doc: String) {
      this.acronimo = ''
      this.corsoDiStudio = corso_studi
      this.denominazione = denom
      this.docente = doc

      const vlgh = denom.split(' ')

      vlgh.forEach((v) => {
        if (v[0] == '(') {
          this.acronimo = this.acronimo + ' ' + v[1]
        } else {
          this.acronimo = this.acronimo + v[0]
        }
      })
    }
  }

  const info1 = new infoVal(
    'Matematica Generale (Parte 1)',
    "Sonia L'Innocente",
  )

  const info2 = new infoVal('Programmazione Teoria', 'Michele Loreti')

  const totvl = [info1, info2]

  class entryVal {
    materiaId
    ore: Date[] = []
    constructor(materiaId: String, ora: Date) {
      this.materiaId = materiaId
      this.ore.push(ora)
    }
    addOra(ora: Date) {
      this.ore.push(ora)
    }
  }

  return (
    <div>
      <p>
        ability to check hour , total from website = ? total hour inserted ???
      </p>
      <div className="w-full flex justify-center items-center font-bold text-lg">
        Orario Lezioni A.A. : {anno}/{anno + 1}
      </div>
      <div>Anno:{annoV}</div>
      <div>Semestre:{semestre}</div>
      <div className="w-full flex justify-center items-center font-bold text-lg">
        {materia}
      </div>
      <div className="h-4"></div>
      <table>
        <tr>
          <th></th>
          {giorni.map((giorno) => (
            <>
              <th>{giorno}</th>
              <th>Aula</th>
            </>
          ))}
        </tr>
        <tr></tr>
        {ore.map((ora) => (
          <>
            <tr>
              {ora == '13-00 - 14:00' ? (
                <td className="opacity-0">{ora}</td>
              ) : (
                <td className="ltdg">{ora}</td>
              )}
              {giorni.map(() => (
                <>
                  <td></td>
                  <td></td>
                </>
              ))}
            </tr>
          </>
        ))}
      </table>
      <div className="h-3.5"></div>
      <table>
        <tr>
          <th colSpan={1}>onimoonimo</th>
          <th colSpan={1}>Corso di studi</th>
          <th colSpan={8}>Denominazione</th>
          <th colSpan={1}>Docente</th>
        </tr>

        {totvl.map((vl) => (
          <tr>
            <td>{vl.acronimo}</td>
            <td>{vl.corsoDiStudio}</td>
            <td className="brlf">{vl.denominazione}</td>
            <td className="nbrd"></td>
            <td className="nbrd"></td>
            <td className="nbrd"></td>
            <td className="nbrd"></td>
            <td className="nbrd"></td>
            <td className="nbrd"></td>
            <td className="nbrd"></td>

            <td>{vl.docente}</td>
          </tr>
        ))}
      </table>
    </div>
  )
}

export default TableComp
