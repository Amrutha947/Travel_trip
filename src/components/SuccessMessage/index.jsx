const SuccessMessage = props => {
  const {resetData} = props

  return (
    <div>
      <img
        src="https://assets.ccbp.in/frontend/react-js/travel-trip-steps-successfully-completed-img.png"
        alt="Success"
      />

      <h1>Awesome</h1>

      <p>Your booking has been confirmed</p>

      <button type="button" onClick={resetData}>
        Book New Trip
      </button>
    </div>
  )
}

export default SuccessMessage
