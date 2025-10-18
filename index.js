const weatherForm = document.querySelector('.weatherForm');
const cityInput = document.querySelector('.cityInput');
const card = document.querySelector('.card');
const api_key = 'a03e65475920d633504e815316fd3617';

weatherForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const city = cityInput.value.trim();

    if (city) {
        try {
            const weatherData = await getWeatherData(city);
            displayWeatherInfo(weatherData);
        } catch (error) {
            console.error(error);
            displayError(error);
        }
    } else {
        displayError('Please enter a city.');
    }
});

async function getWeatherData(city) {
    const api_url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}`;

    const response = await fetch(api_url);

    if (!response.ok) {
        throw new Error('Could not fetch weather data.');
    }
    return await response.json();
}

function displayWeatherInfo(data) {
    // Destructuring assignment.   i use let instead of const because of the special case below
    let {
        name: city,
        main: { temp, humidity },
        weather: [{ description, id: weatherId }],
    } = data;

    card.textContent = '';
    card.style.display = 'flex';

    const cityDisplay = document.createElement('h1');
    const tempDisplay = document.createElement('p');
    const humidityDisplay = document.createElement('p');
    const descDisplay = document.createElement('p');
    const weatherEmoji = document.createElement('p');

    // Special case for Irbid Governorate
    if (city == 'Irbid Governorate') {
        city = 'Irbid';
    }
    // End special case

    cityDisplay.textContent = city;
    tempDisplay.textContent = `${(temp - 273.15).toFixed(1)}°C`;
    humidityDisplay.textContent = `Humidity: ${humidity}%`;
    descDisplay.textContent = description;
    weatherEmoji.textContent = getWeatherEmoji(weatherId);

    cityDisplay.classList.add('cityDisplay');
    tempDisplay.classList.add('tempDisplay');
    humidityDisplay.classList.add('humidityDisplay');
    descDisplay.classList.add('descDisplay');
    weatherEmoji.classList.add('weatherEmoji');

    card.appendChild(cityDisplay);
    card.appendChild(tempDisplay);
    card.appendChild(humidityDisplay);
    card.appendChild(descDisplay);
    card.appendChild(weatherEmoji);
}

function getWeatherEmoji(weatherId) {

    switch(true){
        case (weatherId >= 200 && weatherId < 300):
            return '⛈️'; // Thunderstorm
        case (weatherId >= 300 && weatherId < 500):
            return '🌦️'; // Drizzle
        case (weatherId >= 500 && weatherId < 600):
            return '🌧️';
        case (weatherId >= 600 && weatherId < 700):
            return '❄️'; // Snow
        case (weatherId >= 700 && weatherId < 800):
            return '🌫️'; // Atmosphere
        case (weatherId === 800):
            return '☀️'; // Clear
        case (weatherId > 800 && weatherId < 810):
            return '☁️'; // Clouds
        default:
            return '❓'; // Unknown
    }

}

function displayError(message) {
    const errorDisplay = document.createElement('p');
    errorDisplay.textContent = message;
    errorDisplay.classList.add('errorDisplay');

    card.textContent = '';
    card.style.display = 'flex';
    card.appendChild(errorDisplay);
}
