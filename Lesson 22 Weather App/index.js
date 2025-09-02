const themeToggleBtn = document.getElementById("themeToggle");
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const currentWeather = document.getElementById("currentWeather");
const forecastGrid = document.getElementById("forecastGrid");

// Get Weather data from Open Mateo
async function getWeather(lat, lon, cityName = "Unknown") {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto&forecast_days=7&current_weather=true`;

  const response = await fetch(url);
  const data = await response.json();
  console.log(data);

  // current weather
  const current = data.current_weather;
  currentWeather.innerHTML = `
   <h2>${cityName}</h2>
        <p class="date">Now</p>
        <p class="temp">${current.temperature}℃</p>
        <p class="condition">Wind: ${current.windspeed}</p>`;

  // 7-day forecast
  forecastGrid.innerHTML = "";
  data.daily.time.forEach((day, index) => {
    const max = data.daily.temperature_2m_max[index];
    const min = data.daily.temperature_2m_min[index];
    forecastGrid.innerHTML += `<div class="forecast-item">
      <strong>${day}</strong><br />
      <i>${max}℃</i>-<i>${min}℃</i>
    </div>`;
  });
}

async function fetchCityCoordinates(city) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`;
  const response = await fetch(url);
  const data = await response.json();

  if (!data.results || data.results.length === 0) {
    currentWeather.innerHTML = `<p>City not found. Please try again.</p>`;
    return;
  }

  // console.log(data);

  const { latitude, longitude, name, country } = data.results[0];
  getWeather(latitude, longitude, `${name}, ${country}`);
}

themeToggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) fetchCityCoordinates(city);
});

// fetchCityCoordinates("nairobi");
