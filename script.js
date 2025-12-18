const searchInput = document.getElementById("search-input");
const weatherImg = document.getElementById("weather-img");
const btn = document.querySelector("button");
const apiKey = "af78ba8bce8a1b3b91ee9facb265a756";
const apiUrl =
  "https://api.openweathermap.org/data/2.5/weather?&units=metric&q=";

async function getWeatherData(city) {
  const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

  if (response.status == 404) {
    document.querySelector(".weather").style.display = "none";
    document.querySelector(".error").style.display = "block";
    searchInput.value = "";
  } else {
    let data = await response.json();
    document.getElementById("city").innerHTML = data.name;
    document.getElementById("temperature").innerHTML =
      Math.round(data.main.temp) + "°C";
    document.getElementById("humidity").innerHTML = data.main.humidity + "%";
    document.getElementById("wind").innerHTML = data.wind.speed + " Km/h";

    if (data.weather[0].main == "Clouds") {
      weatherImg.src = "images/clouds.png";
    } else if (data.weather[0].main == "Clear") {
      weatherImg.src = "images/clear.png";
    } else if (data.weather[0].main == "Rain") {
      weatherImg.src = "images/rain.png";
    } else if (data.weather[0].main == "Drizzle") {
      weatherImg.src = "images/drizzle.png";
    } else if (data.weather[0].main == "Mist") {
      weatherImg.src = "images/mist.png";
    }
  }
}

btn.addEventListener("click", () => {
  getWeatherData(searchInput.value);
  document.querySelector(".weather").style.display = "block";
  document.querySelector(".error").style.display = "none";
  searchInput.value = "";
});
