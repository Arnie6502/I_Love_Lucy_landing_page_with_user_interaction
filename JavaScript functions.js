function askForCountry() {
let country = prompt ("What country are you from?");
if (
  country === "Brazil" ||
  country === "brazil" ||
  country === "BRAZIL" ||
  country === "Brasil" ||
  country === "Portugal" ||
  country === "PORTUGAL" ||
  country === "pORTugal")
  {
    alert("You speak Portuguese! 🙌");} 
else {
  alert("Go learn Portuguese! 👍");
}
} // Closing the askForCountry function
askForCountry();