let country = prompt ("What country are you from?");
if (
  country === "Brazil" ||
  country === "brazil" ||
  country === "BRAZIL" ||
  country === "Brasil" ||
  country === "Portugal" ||
  country === "PORTUGAL" ||
  country === "pORTugal") {
    alert("You speak Portuguese! ✅");
} else {
  alert("You don't speak Portuguese! ❌");
} // The else statement will only execute if the first if statement is false.       