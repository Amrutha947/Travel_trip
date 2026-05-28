import './index.css'

const Steps = props => {
  const {stepsList, activeStep, successImg} = props

  return (
    <ul className="steps-list">
      {stepsList.map(each => {
        const isCompleted = each.id < activeStep
        const isActive = each.id === activeStep

        return (
          <li key={each.id} className="step-item">
            {isCompleted ? (
              <img
                src={successImg}
                alt={each.displayText}
                className="success-img"
              />
            ) : (
              <p>{each.id}</p>
            )}

            <p className={isActive ? 'active-step' : 'inactive-step'}>
              {each.displayText}
            </p>
          </li>
        )
      })}
    </ul>
  )
}

export default Steps
