export default class ApiService {

//    Countries

    async getCountries() {

        try {

            const response = await fetch("https://date.nager.at/api/v3/AvailableCountries");

            const data = await response.json();

            return data;

        } catch (error) {

            console.log(error);

        }

    }


// Cities 
    async getCities(countryName) {

        try {

            const response = await fetch("https://countriesnow.space/api/v0.1/countries/cities", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    country: countryName
                })

            });

            const data = await response.json();

            return data;

        } catch (error) {

            console.log(error);

        }

    }




 async getCountryDetails(countryCode) {

    try {

        let response = await fetch(

            `https://api.restcountries.com/v5/alpha/${countryCode}`,

            {

                headers: {

                    Authorization: "rc_live_5c10473fbdf140f5b6ec84e45231cce7"

                }

            }

        );

        let data = await response.json();

        return data;

    } catch (error) {

        console.log(error);

    }

}
// Holidays 
    async getHolidays(year, countryCode) {

        try {

            const response = await fetch(`https://date.nager.at/api/v3/PublicHolidays/${year}/${countryCode}`);

            const data = await response.json();

            return data;

        } catch (error) {

            console.log(error);

        }

    }



// Events
async getEvents(cityName, countryCode) {

    try {

        const response = await fetch(
            `https://app.ticketmaster.com/discovery/v2/events.json?apikey=yBKVqnTeTMLJQTDesR7XCVqwFelfEax3&city=${cityName}&countryCode=${countryCode}&size=20`
        );

        const data = await response.json();

        return data;

    } catch (error) {

        console.log(error);

    }

}
//  Long Weekends
    async getLongWeekends(year, countryCode) {

        try {

            const response = await fetch(`https://date.nager.at/api/v3/LongWeekend/${year}/${countryCode}`);

            const data = await response.json();

            return data;

        } catch (error) {

            console.log(error);

        }

    }

// Weather
    async getWeather(latitude, longitude) {

        try {

            const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,wind_direction_10m,uv_index&hourly=temperature_2m,weather_code,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,uv_index_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,wind_direction_10m_dominant&timezone=auto`);

            const data = await response.json();

            return data;

        } catch (error) {

            console.log(error);

        }

    }




    async getCoordinates(cityName) {

        try {

            const response = await fetch(
                `https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=1`
            );

            const data = await response.json();

            return data;

        } catch (error) {

            console.log(error);

        }

    }

// Currency
  async convertCurrency(from, to, amount) {

    try {

        const response = await fetch(
            `https://v6.exchangerate-api.com/v6/b7b1d9b97a7d918ad9eaebb6/pair/${from}/${to}/${amount}`
        );

        const data = await response.json();

        return data;

    } catch (error) {

        console.log(error);

    }

}

    // Sunrise

    async getSunTimes(latitude, longitude, date) {

        try {

            const response = await fetch(`https://api.sunrise-sunset.org/json?lat=${latitude}&lng=${longitude}&date=${date}&formatted=0`);

            const data = await response.json();

            return data;

        } catch (error) {

            console.log(error);

        }

    }

//    Flags

    getFlag(countryCode) {

        return `https://flagcdn.com/w80/${countryCode.toLowerCase()}.png`;

    }

}