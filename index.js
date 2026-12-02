const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");
const locationName = document.getElementById("location-name");
const currentDate = document.getElementById("current-date");
const mainWeatherIcon = document.querySelector(".main-weather-icon");
const currentTemp = document.getElementById("current-temp");
const feelsLikeTemp = document.getElementById("feels-like-temp");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("wind-speed");
const precipitation = document.getElementById("precipitation");
const days = document.querySelectorAll(".day");
const maxTemps = document.querySelectorAll(".max-temp");
const dailyWeatherIcons = document.querySelectorAll(".daily-weather-icon");
const minTemps = document.querySelectorAll(".min-temp");
const hourlyWeatherIcons = document.querySelectorAll(".hourly-weather-icon");
const hourlyTimes = document.querySelectorAll(".hourly-time");
const hourlyTemps = document.querySelectorAll(".hourly-temp");

const date = new Date();
currentDate.textContent = date.toLocaleDateString("en-US", {
  weekday: "long",
  month: "short",
  day: "numeric",
  year: "numeric",
});
// console.log(date.getDay());

searchBtn.addEventListener("click", () => {
  const searchValue = searchInput.value;

  fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${searchValue}&count=10&language=en&format=json`,
  )
    .then((res) => res.json())
    .then((data) => {
      // MAIN INFO SECTION
      const latitude = data.results[0].latitude;
      const longitude = data.results[0].longitude;
      const name = data.results[0].name;
      const country = data.results[0].country;
      locationName.textContent = `${name}, ${country}`;
      // console.log(data);

      fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=temperature_2m_max,temperature_2m_min,weather_code&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,precipitation,weather_code&hourly=temperature_2m,weather_code`,
      )
        .then((res) => res.json())
        .then((data) => {
          const weatherCode = data.current.weather_code;

          setIcon(mainWeatherIcon, weatherCode);

          console.log(mainWeatherIcon.src);
          // SECONDARY INFO SECTION
          currentTemp.textContent = `${Math.round(data.current.temperature_2m)}°`;
          feelsLikeTemp.textContent = `${Math.round(data.current.apparent_temperature)}°`;
          humidity.textContent = `${data.current.relative_humidity_2m}%`;
          precipitation.textContent = `${Math.round(data.current.precipitation)} mm`;
          windSpeed.textContent = `${Math.round(data.current.wind_speed_10m)} km/h`;

          console.log(data.current.precipitation);

          days.forEach((day, index) => {
            const currentDate = new Date(data.daily.time[index]);

            // console.log(currentDate);

            day.textContent = currentDate.toLocaleDateString("en-US", {
              weekday: "short",
            });
          });

          maxTemps.forEach((maxTemp, index) => {
            maxTemp.textContent = `${Math.round(data.daily.temperature_2m_max[index])}°`;
          });

          minTemps.forEach((minTemp, index) => {
            minTemp.textContent = `${Math.round(data.daily.temperature_2m_min[index])}°`;
          });

          dailyWeatherIcons.forEach((icon, index) => {
            const weatherCode = data.daily.weather_code[index];
            // console.log(weatherCode);

            setIcon(icon, weatherCode);
          });

          hourlyWeatherIcons.forEach((icon, index) => {
            const weatherCode = data.hourly.weather_code[index];
            // console.log(weatherCode);

            setIcon(icon, weatherCode);
          });

          const currentHour = new Date().getHours();

          const currentHourIndex = data.hourly.time.findIndex((time) => {
            return new Date(time).getHours() === currentHour;
          });

          hourlyTimes.forEach((time, index) => {
            const currentDate = new Date(
              data.hourly.time[currentHourIndex + index],
            );

            time.textContent = currentDate.toLocaleTimeString("en-US", {
              hour: "numeric",
            });
          });

          hourlyTemps.forEach((temp, index) => {
            temp.textContent = `${Math.round(data.hourly.temperature_2m[currentHourIndex + index])}°`;
          });

          // console.log(data.hourly.time);
          // console.log(currentDate.getDay());
          // console.log(data.daily.temperature_2m_max);
          // console.log(data.daily);
        });
    });
});

function setIcon(icon, weatherCode) {
  if (weatherCode === 0) {
    icon.src = "./assets/images/icon-sunny.webp";
  } else if (weatherCode === 1) {
    icon.src = "./assets/images/icon-partly-cloudy.webp";
  } else if (weatherCode === 3) {
    icon.src = "./assets/images/icon-overcast.webp";
  } else if (weatherCode <= 49) {
    icon.src = "./assets/images/icon-fog.webp";
  } else if (weatherCode <= 57) {
    icon.src = "./assets/images/icon-drizzle.webp";
  } else if (weatherCode <= 69) {
    icon.src = "./assets/images/icon-rain.webp";
  } else if (weatherCode <= 79) {
    icon.src = "./assets/images/icon-snow.webp";
  } else if (weatherCode <= 99) {
    icon.src = "./assets/images/storm.webp";
  }
}
