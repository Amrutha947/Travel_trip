import {useState} from 'react'

const YourDetails = props => {
  const {
    name,
    setName,
    startLocation,
    setStartLocation,
    endLocation,
    setEndLocation,
    nextStep,
  } = props

  const [error, setError] = useState('')

  const onNext = () => {
    if (name === '') {
      setError('Enter your name')
    } else if (startLocation === '') {
      setError('Enter your start location')
    } else if (endLocation === '') {
      setError('Enter your end location')
    } else {
      setError('')
      nextStep()
    }
  }

  return (
    <form>
      <h1>Your Details</h1>

      <p>Enter your name and location details</p>

      <label htmlFor="name">Name</label>
      <input
        id="name"
        type="text"
        value={name}
        onChange={e => setName(e.target.value)}
      />

      <label htmlFor="startLocation">Start Location</label>
      <input
        id="startLocation"
        type="text"
        value={startLocation}
        onChange={e => setStartLocation(e.target.value)}
      />

      <label htmlFor="endLocation">End Location</label>
      <input
        id="endLocation"
        type="text"
        value={endLocation}
        onChange={e => setEndLocation(e.target.value)}
      />

      <button type="button" onClick={onNext}>
        Next
      </button>

      {error !== '' && <p>{error}</p>}
    </form>
  )
}

export default YourDetails
