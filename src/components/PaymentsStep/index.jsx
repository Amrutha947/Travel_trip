import {Component} from 'react'
import './index.css'

class PaymentsStep extends Component {
  state = {
    paymentMethod: 'CARD',
    nameOnCard: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
  }

  onChangePaymentMethod = event => {
    this.setState({paymentMethod: event.target.value})
  }

  onChangeInput = event => {
    const {name, value} = event.target
    this.setState({[name]: value})
  }

  onSubmitPayment = event => {
    event.preventDefault()
    const {nextStep} = this.props

    // Add any validation logic here if required
    nextStep()
  }

  renderCardFields = () => {
    const {nameOnCard, cardNumber, expiryDate, cvv} = this.state
    return (
      <div className="card-fields-container">
        <label className="input-label" htmlFor="nameOnCard">
          NAME ON CARD
        </label>
        <input
          type="text"
          id="nameOnCard"
          name="nameOnCard"
          className="input-field"
          placeholder="John Doe"
          value={nameOnCard}
          onChange={this.onChangeInput}
          required
        />

        <label className="input-label" htmlFor="cardNumber">
          CARD NUMBER
        </label>
        <input
          type="text"
          id="cardNumber"
          name="cardNumber"
          className="input-field"
          placeholder="1234 5678 9101 1121"
          value={cardNumber}
          onChange={this.onChangeInput}
          required
        />

        <div className="expiry-cvv-container">
          <div className="sub-input-container">
            <label className="input-label" htmlFor="expiryDate">
              EXPIRY DATE
            </label>
            <input
              type="text"
              id="expiryDate"
              name="expiryDate"
              className="input-field"
              placeholder="MM/YY"
              value={expiryDate}
              onChange={this.onChangeInput}
              required
            />
          </div>
          <div className="sub-input-container">
            <label className="input-label" htmlFor="cvv">
              CVV
            </label>
            <input
              type="password"
              id="cvv"
              name="cvv"
              className="input-field"
              placeholder="123"
              maxLength="3"
              value={cvv}
              onChange={this.onChangeInput}
              required
            />
          </div>
        </div>
      </div>
    )
  }

  render() {
    const {paymentMethod} = this.state
    const {prevStep} = this.props

    return (
      <form className="payment-form" onSubmit={this.onSubmitPayment}>
        <h1 className="payment-heading">Payment Details</h1>

        <label className="input-label" htmlFor="paymentMethod">
          PAYMENT METHOD
        </label>
        <select
          id="paymentMethod"
          className="input-field"
          value={paymentMethod}
          onChange={this.onChangePaymentMethod}
        >
          <option value="CARD">Credit/Debit Card</option>
          <option value="UPI">UPI / QR Code</option>
          <option value="NET_BANKING">Net Banking</option>
        </select>

        {paymentMethod === 'CARD' ? (
          this.renderCardFields()
        ) : (
          <div className="upi-container">
            <p className="upi-text">
              Scan QR code or use your UPI ID on the next step confirmation.
            </p>
          </div>
        )}

        <div className="buttons-container">
          <button type="button" className="back-btn" onClick={prevStep}>
            Back
          </button>
          <button type="submit" className="confirm-btn">
            Pay & Review
          </button>
        </div>
      </form>
    )
  }
}

export default PaymentsStep
