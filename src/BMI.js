import React, { useState } from "react";

function BMI() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState("");
  const [category, setCategory] = useState("");

  const calculateBMI = () => {
    if (weight && height) {
      const result = (weight / (height * height)) * 10000;
      setBmi(result.toFixed(2));

      if (result < 18.5) setCategory("Underweight");
      else if (result < 24.9) setCategory("Normal weight");
      else if (result < 29.9) setCategory("Overweight");
      else setCategory("Obese");
    } else {
      alert("Enter valid values");
    }
  };

  const clearData = () => {
    setWeight("");
    setHeight("");
    setBmi("");
    setCategory("");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>BMI Calculator</h2>

      <input
        type="number"
        placeholder="Weight (kg)"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
      /><br /><br />

      <input
        type="number"
        placeholder="Height (cm)"
        value={height}
        onChange={(e) => setHeight(e.target.value)}
      /><br /><br />

      <button onClick={calculateBMI}>Calculate</button>
      <button onClick={clearData} style={{ marginLeft: "10px" }}>Clear</button>

      <h3>BMI: {bmi}</h3>
      <h4>{category}</h4>
    </div>
  );
}

export default BMI;