import { useState } from "react";
import "./App.css";

function App() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [status, setStatus] = useState("");

  const calculateBMI = () => {
    if (!weight || !height) {
      alert("Please enter weight and height");
      return;
    }

    const weightKg = weight / 1000;
    const heightM = height / 100;

    const bmiValue = (
      weightKg /
      (heightM * heightM)
    ).toFixed(1);

    setBmi(Number(bmiValue));

    if (bmiValue < 18.5) {
      setStatus("Underweight");
    } else if (bmiValue < 25) {
      setStatus("Normal Weight");
    } else if (bmiValue < 30) {
      setStatus("Overweight");
    } else {
      setStatus("Obese");
    }
  };

  const resetData = () => {
    setWeight("");
    setHeight("");
    setBmi(null);
    setStatus("");
  };

  let bmiImage = "";

  if (bmi < 18.5) {
    bmiImage =
      "https://cdn-icons-png.flaticon.com/512/1048/1048941.png";
  } else if (bmi < 25) {
    bmiImage =
      "https://cdn-icons-png.flaticon.com/512/4727/4727424.png";
  } else if (bmi < 30) {
    bmiImage =
      "https://cdn-icons-png.flaticon.com/512/2922/2922510.png";
  } else if (bmi >= 30) {
    bmiImage =
      "https://cdn-icons-png.flaticon.com/512/2964/2964514.png";
  }

  return (
    <div className="container">
      <div className="card">
        <h1>🏋️ BMI Calculator</h1>

        <input
          type="number"
          placeholder="Weight (grams)"
          value={weight}
          onChange={(e) =>
            setWeight(e.target.value)
          }
        />

        <input
          type="number"
          placeholder="Height (cm)"
          value={height}
          onChange={(e) =>
            setHeight(e.target.value)
          }
        />

        <button onClick={calculateBMI}>
          Calculate BMI
        </button>

        <button
          className="reset-btn"
          onClick={resetData}
        >
          Reset
        </button>

        {bmi && (
          <div className="result">
            <h2>BMI: {bmi}</h2>

            <p>
              {weight} g = {(weight / 1000).toFixed(2)}
              {" "}kg
            </p>

            <p>
              {height} cm = {(height / 100).toFixed(2)}
              {" "}m
            </p>

            <h3>{status}</h3>

            <img
              src={bmiImage}
              alt="BMI Status"
              className="bmi-image"
            />

          </div>
        )}
      </div>
    </div>
  );
}

export default App;