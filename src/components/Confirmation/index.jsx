const Confirmation = props => {
  const {
    name,
    startLocation,
    endLocation,
    startDate,
    endDate,
    guests,
    travelOption,
    cancelTrip,
    confirmTrip,
    prevStep,
  } = props

  return (
    <div>
      <h1>Confirmation</h1>
      <p>Confirm your details</p>

      <p>{`Name: ${name}`}</p>
      <p>{`Start Location: ${startLocation}`}</p>
      <p>{`End Location: ${endLocation}`}</p>
      <p>{`Start Date: ${startDate}`}</p>
      <p>{`End Date: ${endDate}`}</p>
      <p>{`Guests: ${guests}`}</p>
      <p>Travel Assistance:</p>
      <p>{travelOption}</p>

      <button type="button" onClick={prevStep}>
        Previous
      </button>
      <button type="button" onClick={cancelTrip}>
        Cancel
      </button>
      <button type="button" onClick={confirmTrip}>
        Confirm and Book
      </button>
    </div>
  )
}

export default Confirmation
