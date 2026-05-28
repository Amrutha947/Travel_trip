import {useState} from 'react'

const DateSelection = props => {
  const {startDate, setStartDate, endDate, setEndDate, nextStep, prevStep} =
    props

  const [errorMsg, setErrorMsg] = useState('')

  const onClickNext = () => {
    if (startDate === '') {
      setErrorMsg('Select start date')
    } else if (endDate === '') {
      setErrorMsg('Select end date')
    } else if (endDate < startDate) {
      setErrorMsg('The end date cannot be less than the start date')
    } else {
      setErrorMsg('')
      nextStep()
    }
  }

  return (
    <div>
      <h1>Date Selection</h1>

      <p>Select your Start and End Date</p>

      <div>
        {/* FIX: Added colon to match test criteria */}
        <label htmlFor="startDate">Start Date:</label>

        <input
          id="startDate"
          type="date"
          value={startDate}
          onChange={event => setStartDate(event.target.value)}
        />
      </div>

      <div>
        {/* FIX: Added colon and removed nested <p> tag */}
        <label htmlFor="endDate">End Date:</label>

        <input
          id="endDate"
          type="date"
          value={endDate}
          onChange={event => setEndDate(event.target.value)}
        />
      </div>

      {errorMsg !== '' && <p>{errorMsg}</p>}

      <button type="button" onClick={prevStep}>
        Previous
      </button>

      <button type="button" onClick={onClickNext}>
        Next
      </button>
    </div>
  )
}

export default DateSelection
