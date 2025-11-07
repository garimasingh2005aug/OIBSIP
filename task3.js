function convertTemperature() {
  const tempInput = document.getElementById("tempInput").value.trim();
  const resultDisplay = document.getElementById("resultDisplay");

  // Validate input is a number
  if (isNaN(tempInput) || tempInput === "") {
    resultDisplay.innerHTML = "<span style='color:red;'>Please enter a valid number.</span>";
    return;
  }

  const tempValue = parseFloat(tempInput);
  const selectedUnit = document.querySelector('input[name="unit"]:checked').value;
  let result = "";

  if (selectedUnit === "celsius") {
    const fahrenheit = (tempValue * 9) / 5 + 32;
    const kelvin = tempValue + 273.15;
    result = `
      <strong>${tempValue}°C</strong> is:<br>
      ${fahrenheit.toFixed(2)}°F<br>
      ${kelvin.toFixed(2)}K
    `;
  } else if (selectedUnit === "fahrenheit") {
    const celsius = ((tempValue - 32) * 5) / 9;
    const kelvin = celsius + 273.15;
    result = `
      <strong>${tempValue}°F</strong> is:<br>
      ${celsius.toFixed(2)}°C<br>
      ${kelvin.toFixed(2)}K
    `;
  } else if (selectedUnit === "kelvin") {
    const celsius = tempValue - 273.15;
    const fahrenheit = (celsius * 9) / 5 + 32;
    result = `
      <strong>${tempValue}K</strong> is:<br>
      ${celsius.toFixed(2)}°C<br>
      ${fahrenheit.toFixed(2)}°F
    `;
  }

  resultDisplay.innerHTML = result;
}
