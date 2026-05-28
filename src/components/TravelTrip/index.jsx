import './index.css'
<div className="main-container">
  <h1 className="heading">Travel Trip</h1>

  <div className="steps-container">
    <div className="step-card active-step">
      <p>1</p>
      <p>Your Details</p>
    </div>

    <div className="step-card">
      <p>2</p>
      <p>Date</p>
    </div>

    <div className="step-card">
      <p>3</p>
      <p>Guests</p>
    </div>
  </div>

  <h1 className="form-title">Your Details</h1>

  <p className="description">Enter your travel information</p>

  <label className="label">Name</label>
  <input className="input-field" placeholder="Enter your name" />

  <label className="label">Start Location</label>
  <input className="input-field" placeholder="Starting place" />

  <label className="label">End Location</label>
  <input className="input-field" placeholder="Destination" />

  <button className="next-btn">Next →</button>
</div> //  Write your code here
