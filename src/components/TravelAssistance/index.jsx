const TravelAssistance = props => {
  const {
    isChecked,
    setIsChecked,
    travelOption,
    setTravelOption,
    travelOptions,
    nextStep,
    prevStep,
  } = props

  return (
    <div>
      <h1>Travel Assistance</h1>
      <p>Select your travel assistance</p>

      <label htmlFor="travel">Travel Assistance Needed</label>
      <input
        id="travel"
        type="checkbox"
        checked={isChecked}
        onChange={event => {
          setIsChecked(event.target.checked)
        }}
      />

      {isChecked && (
        <select
          value={travelOption}
          onChange={event => setTravelOption(event.target.value)}
        >
          {travelOptions.map(each => (
            <option key={each.value} value={each.value}>
              {each.displayText}
            </option>
          ))}
        </select>
      )}

      <button type="button" onClick={prevStep}>
        Previous
      </button>
      <button type="button" onClick={nextStep}>
        Next
      </button>
    </div>
  )
}

export default TravelAssistance
