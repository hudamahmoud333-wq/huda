
import ApiService from "./ApiService.js";

let api = new ApiService();

// html Element

let navItems = document.querySelectorAll(".nav-item");
let views = document.querySelectorAll(".view");


let countrySelect = document.querySelector("#global-country")
let citySelect = document.querySelector("#global-city");

let holidaysContainer = document.querySelector("#holidays-content");


let eventsContainer = document.querySelector("#events-content");


let weatherContainer = document.querySelector("#weather-content")


let longWeekendsContainer = document.querySelector("#lw-content")




let currencyAmount = document.querySelector("#currency-amount")
let currencyFrom = document.querySelector("#currency-from")
let currencyTo = document.querySelector("#currency-to")
let convertBtn = document.querySelector("#convert-btn")
let currencyResult = document.querySelector("#currency-result")
let popularCurrencies = document.querySelector("#popular-currencies")
let swapCurrenciesBtn = document.querySelector("#swap-currencies-btn")
currencyFrom.innerHTML = `
<option value="USD">USD</option>
`;

currencyTo.innerHTML = `
<option value="EGP">EGP</option>
`;

currencyFrom.value = "USD";
currencyTo.value = "EGP";


let sunTimesContainer = document.querySelector("#sun-times-content");

// =========================================

// event views 

for (let i = 0; i < navItems.length; i++) {

    navItems[i].addEventListener("click", function (e) {

        e.preventDefault();
        // console.log(this.dataset.view);

        let view = this.dataset.view;

        showView(view);

    });

}

function showView(view) {
    for (let i = 0; i < views.length; i++) {

        views[i].classList.remove("active");

    }
    for (let i = 0; i < navItems.length; i++) {

        navItems[i].classList.remove("active");

    }

    document.getElementById(`${view}-view`).classList.add("active");

    document.querySelector(`[data-view="${view}"]`).classList.add("active");

}
// =============================================

//^^ Countries
async function loadCountries() {

    let countries = await api.getCountries();

    displayCountries(countries);

}


function displayCountries(countries) {

    let cartona = "";

    for (let i = 0; i < countries.length; i++) {

        cartona += `
           <option
    value="${countries[i].countryCode}"
    data-name="${countries[i].name}"
>
    ${countries[i].name}  ${countries[i].countryCode}
</option>
        `;

    }

    countrySelect.innerHTML = `
        <option value="">Select Country</option>
        ${cartona}
    `;
}




countrySelect.addEventListener("change", function () {

      let countryCode = countrySelect.value;

    let countryName =
        countrySelect.options[countrySelect.selectedIndex].dataset.name;

    updateFlags(countryCode, countryName);

  console.log(countryCode);
console.log(document.querySelector("#holiday-flag").src);

    if (countryCode != "") {

        loadHolidays(countryCode);
        loadLongWeekends(countryCode);
        loadCities(countryName);
        loadCountryDetails(countryCode);


    } else {

        holidaysContainer.innerHTML = "";
        longWeekendsContainer.innerHTML = "";
        citySelect.innerHTML = `<option value="">Select City</option>`;

    }

});



async function loadCountryDetails(countryCode) {

    let country = await api.getCountryDetails(countryCode);

    console.log(country);

    displayCountryDetails(country);

}
function displayCountryDetails(country) {

    console.log(country);

}


//^^ city 


async function loadCities(countryName) {

    let result = await api.getCities(countryName);

    console.log(result);

    displayCities(result.data);

}


function displayCities(cities) {

    let cartona = `<option value="">Select City</option>`;

    for (let i = 0; i < cities.length; i++) {

        cartona += `
            <option value="${cities[i]}">
                ${cities[i]}
            </option>
        `;

    }

    citySelect.innerHTML = cartona;

}



citySelect.addEventListener("change", function () {

    console.log(citySelect.value);

});

// Holidays

async function loadHolidays(countryCode) {

    let holidays = await api.getHolidays(2026, countryCode);

    console.log(holidays);

    displayHolidays(holidays);

}

function displayHolidays(holidays) {

    let cartona = "";

    for (let i = 0; i < holidays.length; i++) {

        cartona += `
<div class="holiday-card">

    <div class="holiday-card-header">

        <div class="holiday-date-box">
            <span class="day">
                ${new Date(holidays[i].date).getDate()}
            </span>

            <span class="month">
                ${new Date(holidays[i].date).toLocaleString("en", { month: "short" })}
            </span>
        </div>

        <button class="holiday-action-btn">
            <i class="fa-regular fa-heart"></i>
        </button>

    </div>

    <h3>${holidays[i].localName}</h3>

    <p class="holiday-name">${holidays[i].name}</p>

    <div class="holiday-card-footer">

        <span class="holiday-day-badge">
            <i class="fa-regular fa-calendar"></i>
            ${new Date(holidays[i].date).toLocaleDateString("en-US", { weekday: "long" })}
        </span>

        <span class="holiday-type-badge">
            Public
        </span>

    </div>

</div>
`;

    }

    holidaysContainer.innerHTML = cartona;

}


loadCountries();




// events

async function loadEvents(cityName, countryCode) {

    let events = await api.getEvents(cityName, countryCode);

    console.log(events);

    displayEvents(events);

}


function displayEvents(events) {

   if (!events._embedded) {

        eventsContainer.innerHTML = "<h3>No events found</h3>";
        return;

    }

    let eventsList = events._embedded.events;

    let cartona = "";

    for (let i = 0; i < eventsList.length; i++) {

        cartona += `

<div class="event-card">

    <div class="event-card-image">

        <img src="${eventsList[i].images[0].url}" alt="${eventsList[i].name}">

        <span class="event-card-category">
            ${eventsList[i].classifications[0].segment.name}
        </span>

        <button class="event-card-save">
            <i class="fa-regular fa-heart"></i>
        </button>

    </div>

    <div class="event-card-body">

        <h3>${eventsList[i].name}</h3>

        <div class="event-card-info">

            <div>
                <i class="fa-regular fa-calendar"></i>
                ${eventsList[i].dates.start.localDate}
            </div>

            <div>
                <i class="fa-solid fa-location-dot"></i>
                ${eventsList[i]._embedded.venues[0].name}
            </div>

        </div>

        <div class="event-card-footer">

            <button class="btn-event">
                <i class="fa-regular fa-heart"></i>
                Save
            </button>

            <a href="${eventsList[i].url}" target="_blank" class="btn-buy-ticket">
                <i class="fa-solid fa-ticket"></i>
                Buy Tickets
            </a>

        </div>

    </div>

</div>

`;

    }

    document.querySelector("#events-content").innerHTML = cartona;

}



// weather 

citySelect.addEventListener("change", function () {

    loadWeather(citySelect.value);
    loadSunTimes(citySelect.value);
   loadEvents(citySelect.value, countrySelect.value);

});



async function loadWeather(cityName) {

    let coordinates = await api.getCoordinates(cityName);

    let latitude = coordinates.results[0].latitude;

    let longitude = coordinates.results[0].longitude;

    let weather = await api.getWeather(latitude, longitude);
    displayWeather(weather)

    // console.log(weather);

}
loadWeather(citySelect.value);

function displayWeather(weather) {

    let cartona = `
    <div class="view-header-card gradient-blue">

    <div class="view-header-icon">
        <i class="fa-solid fa-cloud-sun"></i>
    </div>

    <div class="view-header-content">

        <h2>Weather Forecast</h2>

        <p>
            Check 7-day weather forecasts for ${citySelect.value}
        </p>

    </div>

    <div class="view-header-selection">

        <div class="current-selection-badge">

            <img
                src="https://flagcdn.com/w40/${countrySelect.value.toLowerCase()}.png"
                alt="${countrySelect.options[countrySelect.selectedIndex].dataset.name}"
                class="selection-flag"
            >

            <span>
                ${countrySelect.options[countrySelect.selectedIndex].dataset.name}
            </span>

            <span class="selection-city">
                • ${citySelect.value}
            </span>

        </div>

    </div>

</div>

<div class="weather-hero-card weather-sunny">

    <div class="weather-location">

        <i class="fa-solid fa-location-dot"></i>

        <span>${citySelect.value}</span>
        <span class="weather-time">
            ${weather.current.time}
        </span>

    </div>

    <div class="weather-hero-main">

        <div class="weather-hero-left">

            <div class="weather-hero-icon">
                <i class="${getWeatherIcon(weather.current.weather_code)}"></i>
            </div>

            <div class="weather-hero-temp">

                <span class="temp-value">
                    ${weather.current.temperature_2m}
                </span>

                <span class="temp-unit">°C</span>

            </div>

        </div>

        <div class="weather-hero-right">

            <div class="weather-condition">
          ${getWeatherDescription(weather.current.weather_code)}
            </div>

            <div class="weather-feels">
                Feels like ${weather.current.apparent_temperature}°C
            </div>

            <div class="weather-high-low">

                <span class="high">
                    <i class="fa-solid fa-arrow-up"></i>
                    ${weather.daily.temperature_2m_max[0]}°
                </span>

                <span class="low">
                    <i class="fa-solid fa-arrow-down"></i>
                    ${weather.daily.temperature_2m_min[0]}°
                </span>

            </div>

        </div>

    </div>

</div>

<div class="weather-details-grid">

    <div class="weather-detail-card">

        <div class="detail-icon humidity">
            <i class="fa-solid fa-droplet"></i>
        </div>

        <div class="detail-info">

            <span class="detail-label">Humidity</span>

            <span class="detail-value">
                ${weather.current.relative_humidity_2m}%
            </span>

        </div>

    </div>

    <div class="weather-detail-card">

        <div class="detail-icon wind">
            <i class="fa-solid fa-wind"></i>
        </div>

        <div class="detail-info">

            <span class="detail-label">Wind</span>

            <span class="detail-value">
                ${weather.current.wind_speed_10m} km/h
            </span>

        </div>

    </div>

    <div class="weather-detail-card">

        <div class="detail-icon uv">
            <i class="fa-solid fa-sun"></i>
        </div>

        <div class="detail-info">

            <span class="detail-label">UV Index</span>

            <span class="detail-value">
                ${weather.current.uv_index}
            </span>

        </div>

    </div>

    <div class="weather-detail-card">

        <div class="detail-icon precip">
            <i class="fa-solid fa-cloud-rain"></i>
        </div>

        <div class="detail-info">

            <span class="detail-label">Precipitation</span>

            <span class="detail-value">
                ${weather.hourly.precipitation_probability[0]}%
            </span>

        </div>

    </div>

</div>

<div class="weather-section">

    <h3 class="weather-section-title">

        <i class="fa-solid fa-clock"></i>

        Hourly Forecast

    </h3>

    <div class="hourly-scroll">

        ${displayHourly(weather)}

    </div>

</div>

<div class="weather-section">

    <h3 class="weather-section-title">

        <i class="fa-solid fa-calendar-week"></i>

        7-Day Forecast

    </h3>

    <div class="forecast-list">

        ${displayForecast(weather)}

    </div>

</div>

`;

    weatherContainer.innerHTML = cartona;

}




function displayHourly(weather) {

    let cartona = "";

    for (let i = 0; i < 24; i++) {

        cartona += `

<div class="hourly-item">

    <span class="hourly-time">

        ${weather.hourly.time[i].split("T")[1]}

    </span>

    <div class="hourly-icon">

       <i class="${getWeatherIcon(weather.hourly.weather_code[i])}"></i>

    </div>

    <span class="hourly-temp">

        ${weather.hourly.temperature_2m[i]}°

    </span>

</div>

`;

    }

    return cartona;

}






function displayForecast(weather) {

    let cartona = "";

    for (let i = 0; i < 7; i++) {

        cartona += `

<div class="forecast-day">

    <div class="forecast-day-name">

        <span class="day-label">

            ${new Date(weather.daily.time[i]).toLocaleDateString("en-US", {
                weekday: "short"
            })}

        </span>

        <span class="day-date">

            ${new Date(weather.daily.time[i]).getDate()}

        </span>

    </div>

    <div class="forecast-icon">

       <i class="${getWeatherIcon(weather.daily.weather_code[i])}"></i>

    </div>

    <div class="forecast-temps">

        <span class="temp-max">

            ${weather.daily.temperature_2m_max[i]}°

        </span>

        <span class="temp-min">

            ${weather.daily.temperature_2m_min[i]}°

        </span>

    </div>

    <div class="forecast-precip">

        <i class="fa-solid fa-droplet"></i>

        <span>

            ${weather.daily.precipitation_probability_max[i]}%

        </span>

    </div>

</div>

`;

    }

    return cartona;

}




function getWeatherDescription(code) {

    if (code == 0) {
        return "Clear Sky";
    }

    if (code >= 1 && code <= 3) {
        return "Cloudy";
    }

    if (code >= 45 && code <= 48) {
        return "Fog";
    }

    if (code >= 51 && code <= 67) {
        return "Rain";
    }

    if (code >= 71 && code <= 77) {
        return "Snow";
    }

    if (code >= 80 && code <= 82) {
        return "Rain Showers";
    }

    if (code >= 95) {
        return "Thunderstorm";
    }

    return "Unknown";

}




function getWeatherIcon(code) {

    let icon = "";

    if (code == 0) {
        icon = "fa-solid fa-sun";
    }
    else if (code >= 1 && code <= 3) {
        icon = "fa-solid fa-cloud-sun";
    }
    else {
        icon = "fa-solid fa-cloud";
    }

    return icon;

}


//^^ Long Weekends 

async function loadLongWeekends(countryCode) {

    let longWeekends = await api.getLongWeekends(2026, countryCode);

    // console.log(longWeekends);
    displayLongWeekends(longWeekends);

}

function displayLongWeekends(longWeekends) {

    let cartona = "";

    for (let i = 0; i < longWeekends.length; i++) {

        cartona += `

<div class="lw-card">

    <div class="lw-card-header">

        <span class="lw-badge">
            <i class="fa-solid fa-calendar-days"></i>
            ${longWeekends[i].dayCount} Days
        </span>

        <button class="holiday-action-btn">
            <i class="fa-regular fa-heart"></i>
        </button>

    </div>

    <h3>Long Weekend</h3>

    <div class="lw-dates">

        <i class="fa-regular fa-calendar"></i>

        ${longWeekends[i].startDate}
        -
        ${longWeekends[i].endDate}

    </div>

    <div class="lw-info-box ${longWeekends[i].needBridgeDay ? "warning" : "success"}">

        <i class="fa-solid fa-circle-info"></i>

        ${longWeekends[i].needBridgeDay
                ? "Requires taking a bridge day off"
                : "No extra days off needed!"
            }

    </div>

</div>

`;
    }

    longWeekendsContainer.innerHTML = cartona;

}



// currency 


convertBtn.addEventListener("click", function () {

    convertCurrency();

});





async function convertCurrency() {

    let from = currencyFrom.value;
    let to = currencyTo.value;
    let amount = currencyAmount.value;

    let result = await api.convertCurrency(from, to, amount);

    currencyResult.innerHTML = `
<div class="conversion-display">

    <div class="conversion-from">
        <span class="amount">${amount}</span>
        <span class="currency-code">${from}</span>
    </div>

    <div class="conversion-equals">
        <i class="fa-solid fa-equals"></i>
    </div>

    <div class="conversion-to">
        <span class="amount">${result.conversion_result.toFixed(2)}</span>
        <span class="currency-code">${to}</span>
    </div>

</div>

<div class="exchange-rate-info">
    <p>
        1 ${from} = ${result.conversion_rate} ${to}
    </p>

    <small>
        Last Update:
        ${result.time_last_update_utc}
    </small>
</div>
`;

}

function displayCurrency(currency) {

    let cartona = "";

    let currencies = Object.keys(currency.conversion_rates);

    for (let i = 0; i < currencies.length; i++) {

        cartona += `
        <option value="${currencies[i]}">
            ${currencies[i]}
        </option>
        `;

    }

    currencyFrom.innerHTML = cartona;
    currencyTo.innerHTML = cartona;
    currencyFrom.value = "USD";
currencyTo.value = "EGP";

}


// sun times 
async function loadSunTimes(cityName) {

    let coordinates = await api.getCoordinates(cityName);

    let latitude = coordinates.results[0].latitude;

    let longitude = coordinates.results[0].longitude;

    let today = new Date().toISOString().split("T")[0];

    let sunTimes = await api.getSunTimes(latitude, longitude, today);

   displaySunTimes(sunTimes);

}

loadSunTimes(citySelect.value);



function displaySunTimes(sunTimes) {
   

let cartona = `

<div class="sun-main-card">

    <div class="sun-main-header">

        <div class="sun-location">

            <h2>
                <i class="fa-solid fa-location-dot"></i>
                ${citySelect.value}
            </h2>

            <p>Sun times for your selected location</p>

        </div>

        <div class="sun-date-display">

            <div class="date">
                ${new Date().toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric"
                })}
            </div>

            <div class="day">
                ${new Date().toLocaleDateString("en-US", {
                    weekday: "long"
                })}
            </div>

        </div>

    </div>

    <div class="sun-times-grid">

        <div class="sun-time-card dawn">

            <div class="icon">
                <i class="fa-solid fa-moon"></i>
            </div>

            <div class="label">Dawn</div>

            <div class="time">
                ${new Date(sunTimes.results.civil_twilight_begin).toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit"
                })}
            </div>

            <div class="sub-label">Civil Twilight</div>

        </div>

        <div class="sun-time-card sunrise">

            <div class="icon">
                <i class="fa-solid fa-sun"></i>
            </div>

            <div class="label">Sunrise</div>

            <div class="time">
                ${new Date(sunTimes.results.sunrise).toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit"
                })}
            </div>

            <div class="sub-label">Golden Hour Start</div>

        </div>

        <div class="sun-time-card noon">

            <div class="icon">
                <i class="fa-solid fa-sun"></i>
            </div>

            <div class="label">Solar Noon</div>

            <div class="time">
                ${new Date(sunTimes.results.solar_noon).toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit"
                })}
            </div>

            <div class="sub-label">Sun at Highest</div>

        </div>

        <div class="sun-time-card sunset">

            <div class="icon">
                <i class="fa-solid fa-sun"></i>
            </div>

            <div class="label">Sunset</div>

            <div class="time">
                ${new Date(sunTimes.results.sunset).toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit"
                })}
            </div>

            <div class="sub-label">Golden Hour End</div>

        </div>

        <div class="sun-time-card dusk">

            <div class="icon">
                <i class="fa-solid fa-moon"></i>
            </div>

            <div class="label">Dusk</div>

            <div class="time">
                ${new Date(sunTimes.results.civil_twilight_end).toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit"
                })}
            </div>

            <div class="sub-label">Civil Twilight</div>

        </div>

        <div class="sun-time-card daylight">

            <div class="icon">
                <i class="fa-solid fa-hourglass-half"></i>
            </div>

            <div class="label">Day Length</div>

            <div class="time">
                ${Math.floor(sunTimes.results.day_length / 3600)}h ${Math.floor((sunTimes.results.day_length % 3600) / 60)}m
            </div>

            <div class="sub-label">Total Daylight</div>

        </div>

    </div>

</div>

<div class="day-length-card">

    <h3>
        <i class="fa-solid fa-chart-pie"></i>
        Daylight Distribution
    </h3>

    <div class="day-progress">

        <div class="day-progress-bar">

            <div
                class="day-progress-fill"
                style="width:${(sunTimes.results.day_length / 86400) * 100}%">
            </div>

        </div>

    </div>

    <div class="day-length-stats">

        <div class="day-stat">

            <div class="value">
                ${Math.floor(sunTimes.results.day_length / 3600)}h
                ${Math.floor((sunTimes.results.day_length % 3600) / 60)}m
            </div>

            <div class="label">
                Daylight
            </div>

        </div>

        <div class="day-stat">

            <div class="value">
                ${((sunTimes.results.day_length / 86400) * 100).toFixed(1)}%
            </div>

            <div class="label">
                of 24 Hours
            </div>

        </div>

        <div class="day-stat">

            <div class="value">
                ${Math.floor((86400 - sunTimes.results.day_length) / 3600)}h
                ${Math.floor(((86400 - sunTimes.results.day_length) % 3600) / 60)}m
            </div>

            <div class="label">
                Darkness
            </div>

        </div>

    </div>

</div>
`;

    sunTimesContainer.innerHTML = cartona;

}



// Flags 

const flags = [
    document.querySelector("#selected-country-flag"),
    document.querySelector("#holiday-flag"),
    document.querySelector("#events-flag"),
    document.querySelector("#lw-flag"),
    document.querySelector("#sun-flag")
]

function updateFlags(countryCode, countryName) {

    console.log(flags);

    flags.forEach(function (flag) {

        if (flag) {

            flag.src = `https://flagcdn.com/w40/${countryCode.toLowerCase()}.png`;
            flag.alt = countryName;

        }

    });

}
