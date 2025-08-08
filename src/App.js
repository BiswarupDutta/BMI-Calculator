import "./App.css";
import React, { useState } from "react";

function App() {
  const [weight, setWeight] = useState(0);
  const [height, setHeight] = useState(0);
  const [bmi, setBmi] = useState("");
  const [message, setMessage] = useState("");

  //logic
  let calBmi = (e) => {
    e.preventDefault();
    if (weight === 0 || height === 0) {
      alert("please enter a valid height and weight");
    } else {
      let bmi = (weight / (height * height)) * 703;
      setBmi(bmi.toFixed(1));

      if (bmi < 25) {
        setMessage("You are under weight");
      } else if (bmi > 25 && bmi < 75) {
        setMessage("You are healthy");
      } else {
        setMessage("You are over weight");
      }
    }
  };

  let reload = () => {
    window.location.reload();
  };

  return (
    <div className="App">
      <div className="container card mt-5 mb-5">
        <div className="card-body">
          <h2 className="card-title">BMI Calculator</h2>
          <form onSubmit={calBmi}>
            <div className="mb-3">
              <label className="form-label">Weight (lbs)</label>
              <input
              className="form-control"
                type="text"
                placeholder="Enter your weight"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Height (inch)</label>
              <input
              className="form-control"
                type="text"
                placeholder="Enter your height"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
              />
            </div>
            <div>
              <button type="submit" className="btn btn-outline-primary">
                Submit
              </button>
              <button
                type="submit"
                onClick={reload}
                className="btn btn-outline-primary"
              >
                Reload
              </button>
            </div>
            <div className="center">
              <h3>Your BMI is:{bmi}</h3>
              <p>{message}</p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;
