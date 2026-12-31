import { createFileRoute } from '@tanstack/react-router'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
export const Route = createFileRoute('/about')({ component: About })
import { CalendarComp } from '../components/global/CalendarComp'
import TableComp from '../components/global/TableComp'

import ExcelJS from 'exceljs'

function About() {
  const [displ, setDispl] = useState('Cal')

  const years = []
  const startYear = parseInt(
    new Date().getFullYear().toString().substring(2, 4),
  )
  const [nowYear, setNowYear] = useState(startYear)

  var i = 0
  var rangeY = 14
  for (; i < rangeY; i++) {
    years.push(startYear - rangeY + i)
  }

  years.push(startYear)

  var k = 0
  for (; k < rangeY; k++) {
    years.push(startYear + k)
  }

  const changeView = () => {
    if (displ == 'Cal') {
      setDispl('tab')
    } else if (displ == 'tab') {
      setDispl('Cal')
    } else {
      setDispl('Cal')
    }
  }
  // <option value="primo">{year}</option>
  return (
    <>
      <div className="pt-10 pl-5 pr-5 pb-5">
        <div className="w-full h-full flex-col flex justify-center items-center">
          <p>funziona </p>
          <select name="semestre" id="semestre">
            <option value="primo">1° semestre</option>
            <option value="secondo">2° semestre</option>
          </select>
          <div>
            Anno:
            <select name="announi" id="anno">
              <option value="primo">Primo</option>
              <option value="secondo">Secondo</option>
              <option value="terzo">Terzo</option>
              <option value="quarto">Quarto</option>
              <option value="quinto">Quinto</option>
            </select>
          </div>
          <div>
            20
            <select name="annonorm" id="semestre">
              {years.map((year) => (
                <>
                  {year == startYear ? (
                    <option selected value="primo">
                      {year}
                    </option>
                  ) : (
                    <option value="primo">{year}</option>
                  )}
                </>
              ))}
            </select>
            /20{startYear}
          </div>

          <Button
            className="bg-red-600 cursor-pointer text-amber-50"
            onClick={changeView}
          >
            vw
          </Button>
        </div>
        {displ == 'Cal' ? <CalendarComp /> : <TableComp />}
      </div>
    </>
  )
}
