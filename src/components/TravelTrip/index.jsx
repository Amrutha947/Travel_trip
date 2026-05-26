import {useState} from 'react'
import './index.css'

const steps = [
  'Your Details',
  'Date Selection',
  'Guests',
  'Travel Assistance',
  'Confirmation',
]

const TravelTrip = () => {
  const [step, setStep] = useState(0)

  const [name, setName] = useState('')
  const [start, setStart] = useState('')
  const [end, setEnd] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')

  const [adults, setAdults] = useState(1)
  const [children, setChildren] = useState(0)
  const [infants, setInfants] = useState(0)

  const [travelAssist, setTravelAssist] = useState(false)

  const next = () => setStep(prev => Math.min(prev + 1, 4))
  const prev = () => setStep(prev => Math.max(prev - 1, 0))

  const reset = () => {
    setStep(0)
    setName('')
    setStart('')
    setEnd('')
    setStartDate('')
    setEndDate('')
    setAdults(1)
    setChildren(0)
    setInfants(0)
    setTravelAssist(false)
  }

  return (
    <div className="app-container">

      {/* STEP INDICATOR */}
      <div className="steps-bar">
        {steps.map((s, i) => (
          <div
            key={i}
            className={i === step ? 'step active' : 'step'}
          >
            {s}
          </div>
        ))}
      </div>

      {/* STEP 1 */}
      {step === 0 && (
        <div className="card">
          <h2>Your Details</h2>

          <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
          <input placeholder="Start Location" value={start} onChange={e => setStart(e.target.value)} />
          <input placeholder="End Location" value={end} onChange={e => setEnd(e.target.value)} />

          <button onClick={next}>Next</button>
        </div>
      )}

      {/* STEP 2 */}
      {step === 1 && (
        <div className="card">
          <h2>Date Selection</h2>

          <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} />
          <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} />

          <button onClick={prev}>Previous</button>
          <button onClick={next}>Next</button>
        </div>
      )}

      {/* STEP 3 */}
      {step === 2 && (
        <div className="card">
          <h2>Guests</h2>

          <div>
            Adults
            <button onClick={() => setAdults(Math.max(1, adults - 1))}>-</button>
            {adults}
            <button onClick={() => setAdults(adults + 1)}>+</button>
          </div>

          <div>
            Children
            <button onClick={() => setChildren(Math.max(0, children - 1))}>-</button>
            {children}
            <button onClick={() => setChildren(children + 1)}>+</button>
          </div>

          <div>
            Infants
            <button onClick={() => setInfants(Math.max(0, infants - 1))}>-</button>
            {infants}
            <button onClick={() => setInfants(infants + 1)}>+</button>
          </div>

          <button onClick={prev}>Previous</button>
          <button onClick={next}>Next</button>
        </div>
      )}

      {/* STEP 4 */}
      {step === 3 && (
        <div className="card">
          <h2>Travel Assistance</h2>

          <label>
            <input
              type="checkbox"
              checked={travelAssist}
              onChange={e => setTravelAssist(e.target.checked)}
            />
            Need Travel Assistance
          </label>

          <button onClick={prev}>Previous</button>
          <button onClick={next}>Next</button>
        </div>
      )}

      {/* STEP 5 CONFIRMATION */}
      {step === 4 && (
        <div className="card">
          <h2>Confirmation</h2>

          <p><b>Name:</b> {name}</p>
          <p><b>Start:</b> {start}</p>
          <p><b>End:</b> {end}</p>
          <p><b>Start Date:</b> {startDate}</p>
          <p><b>End Date:</b> {endDate}</p>
          <p><b>Adults:</b> {adults}</p>
          <p><b>Children:</b> {children}</p>
          <p><b>Infants:</b> {infants}</p>
          <p><b>Assistance:</b> {travelAssist ? 'Yes' : 'No'}</p>

          <button onClick={prev}>Previous</button>
          <button onClick={reset}>Confirm</button>
        </div>
      )}

    </div>
  )
}

export default TravelTrip