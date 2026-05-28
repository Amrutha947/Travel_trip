import {useState} from 'react'

import Steps from './components/Steps'
import YourDetails from './components/YourDetails'
import DateSelection from './components/DateSelection'
import Guests from './components/Guests'
import TravelAssistance from './components/TravelAssistance'
import Confirmation from './components/Confirmation'
import SuccessMessage from './components/SuccessMessage'

import './App.css'

const stepsList = [
  {
    id: 1,
    displayText: 'Your Details',
  },
  {
    id: 2,
    displayText: 'Date Selection',
  },
  {
    id: 3,
    displayText: 'Guests',
  },
  {
    id: 4,
    displayText: 'Travel Assistance',
  },
  {
    id: 5,
    displayText: 'Confirmation',
  },
]

// FIX: Restored original CCBP array keys and complete descriptive strings
const travelOptions = [
  {
    value: 'FLIGHT',
    displayText: 'Flight',
  },
  {
    value: 'TRAIN',
    displayText: 'Train',
  },
  {
    value: 'HOTEL',
    displayText: 'Hotel Booking',
  },
  {
    value: 'CAR',
    displayText: 'Car',
  },
  {
    value: 'BUS',
    displayText: 'Bus',
  },
]

const successImg =
  'https://assets.ccbp.in/frontend/react-js/travel-trip-steps-successfully-completed-img.png'

const App = () => {
  const [activeStep, setActiveStep] = useState(1)

  const [name, setName] = useState('')
  const [startLocation, setStartLocation] = useState('')
  const [endLocation, setEndLocation] = useState('')

  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')

  const [adults, setAdults] = useState(1)
  const [children, setChildren] = useState(0)
  const [infants, setInfants] = useState(0)

  const [isChecked, setIsChecked] = useState(false)
  const [travelOption, setTravelOption] = useState(travelOptions[0].value)

  const [isConfirmed, setIsConfirmed] = useState(false)

  const resetData = () => {
    setActiveStep(1)
    setName('')
    setStartLocation('')
    setEndLocation('')
    setStartDate('')
    setEndDate('')
    setAdults(1)
    setChildren(0)
    setInfants(0)
    setIsChecked(false)
    setTravelOption(travelOptions[0].value)
    setIsConfirmed(false)
  }

  const totalGuests = adults + children + infants

  const renderStep = () => {
    switch (activeStep) {
      case 1:
        return (
          <YourDetails
            name={name}
            setName={setName}
            startLocation={startLocation}
            setStartLocation={setStartLocation}
            endLocation={endLocation}
            setEndLocation={setEndLocation}
            nextStep={() => setActiveStep(2)}
          />
        )

      case 2:
        return (
          <DateSelection
            startDate={startDate}
            setStartDate={setStartDate}
            endDate={endDate}
            setEndDate={setEndDate}
            nextStep={() => setActiveStep(3)}
            prevStep={() => setActiveStep(1)}
          />
        )

      case 3:
        return (
          <Guests
            adults={adults}
            setAdults={setAdults}
            children={children}
            setChildren={setChildren}
            infants={infants}
            setInfants={setInfants}
            nextStep={() => setActiveStep(4)}
            prevStep={() => setActiveStep(2)}
          />
        )

      case 4:
        return (
          <TravelAssistance
            isChecked={isChecked}
            setIsChecked={setIsChecked}
            travelOption={travelOption}
            setTravelOption={setTravelOption}
            travelOptions={travelOptions}
            nextStep={() => setActiveStep(5)}
            prevStep={() => setActiveStep(3)}
          />
        )

      case 5:
        // FIX: Find the correct object to extract the text string ("Flight Booking", "Bus", etc.)
        const matchedOption = travelOptions.find(
          each => each.value === travelOption,
        )
        const travelOptionText = matchedOption
          ? matchedOption.displayText
          : travelOption

        return (
          <Confirmation
            name={name}
            startLocation={startLocation}
            endLocation={endLocation}
            startDate={startDate}
            endDate={endDate}
            guests={totalGuests}
            travelOption={isChecked ? travelOptionText : 'None'}
            prevStep={() => setActiveStep(4)}
            cancelTrip={resetData}
            confirmTrip={() => setIsConfirmed(true)}
          />
        )

      default:
        return null
    }
  }

  return (
    <div className="app-container">
      <h1>Travel Trip</h1>

      {!isConfirmed && (
        <Steps
          stepsList={stepsList}
          activeStep={activeStep}
          successImg={successImg}
        />
      )}

      {isConfirmed ? <SuccessMessage resetData={resetData} /> : renderStep()}
    </div>
  )
}

export default App
