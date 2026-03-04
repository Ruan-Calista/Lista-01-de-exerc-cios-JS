let celsius = parseInt(Math.random()*101);
let fahrenheit = (9/5) * celsius + 32;

console.log(celsius);
console.log(fahrenheit);


document.getElementById("elCelsius").textContent = `Celsius: ${celsius}°C`;
document.getElementById("elFahrenheint").textContent = `Fahrenheit: ${fahrenheit}`;