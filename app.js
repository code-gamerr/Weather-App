import { getWeatherData, mapWeatherData } from './weatherService.js';

let currentUnit = 'celsius';
let currentWeatherData = null;

function showLoading() {
    const loading = document.querySelector('#loading');
    const weather = document.querySelector('#weather');
    const error = document.querySelector('#error');
    if (loading) loading.style.display = 'block';
    if (weather) weather.style.display = 'none';
    if (error) error.style.display = 'none';
}

function hideLoading() {
    const loading = document.querySelector('#loading');
    if (loading) loading.style.display = 'none';
}

function showError(message) {
    hideLoading();
    const errorElement = document.querySelector('#error');
    const weather = document.querySelector('#weather');
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
    if (weather) weather.style.display = 'none';
}

function showWeather() {
    hideLoading();
    const weather = document.querySelector('#weather');
    const error = document.querySelector('#error');
    if (weather) weather.style.display = 'block';
    if (error) error.style.display = 'none';
}

function updateWeatherUI(data) {
    const isFahrenheit = currentUnit === 'fahrenheit';
    const temp = isFahrenheit ? celsiusToFahrenheit(data.temperature) : data.temperature;
    const tempUnit = isFahrenheit ? '°F' : '°C';
    const speedUnit = isFahrenheit ? ' mph' : ' km/h';
    const speed = isFahrenheit ? data.windSpeed * 0.621371 : data.windSpeed;

    const city = document.querySelector('#city');
    const tempElement = document.querySelector('#temp');
    const humidity = document.querySelector('#humidity');
    const wind = document.querySelector('#wind');
    const weatherIcon = document.querySelector('#weather-icon');
    const card = document.querySelector('#card');

    if (city) city.innerHTML = data.city;
    if (tempElement) tempElement.innerHTML = Math.round(temp) + tempUnit;
    if (humidity) humidity.innerHTML = data.humidity + '%';
    if (wind) wind.innerHTML = Math.round(speed) + speedUnit;

    if (weatherIcon) weatherIcon.src = `./${data.icon}.png`;
    if (card) card.style.backgroundImage = `url('./${data.background}.gif')`;

    showWeather();
}

function celsiusToFahrenheit(celsius) {
    return (celsius * 9/5) + 32;
}

async function checkWeather(city) {
    if (!city || city.trim() === '') {
        showError('Please enter a city name');
        return;
    }

    showLoading();

    try {
        const data = await getWeatherData(city);
        const mappedData = mapWeatherData(data);
        currentWeatherData = mappedData;
        updateWeatherUI(mappedData);
    } catch (error) {
        if (error.message.includes('City not found')) {
            showError('Invalid city name');
        } else if (error.message.includes('Network')) {
            showError('Network error. Please check your connection.');
        } else {
            showError('Unable to fetch weather data. Please try again.');
        }
        console.error('Weather fetch error:', error);
    }
}

function toggleUnit() {
    const unitToggle = document.querySelector('#unitToggle');
    currentUnit = currentUnit === 'celsius' ? 'fahrenheit' : 'celsius';
    if (unitToggle) unitToggle.textContent = currentUnit === 'celsius' ? '°C' : '°F';

    if (currentWeatherData) {
        updateWeatherUI(currentWeatherData);
    }
}

function initializeApp() {
    const searchBox = document.querySelector('#searchBox');
    const searchBtn = document.querySelector('#searchBtn');
    const unitToggle = document.querySelector('#unitToggle');

    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            if (searchBox) checkWeather(searchBox.value);
        });
    }

    if (searchBox) {
        searchBox.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                checkWeather(searchBox.value);
            }
        });
    }

    if (unitToggle) {
        unitToggle.addEventListener('click', toggleUnit);
    }

    checkWeather('New York');
}

if (typeof document !== 'undefined' && document.readyState !== 'loading') {
    initializeApp();
} else if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', initializeApp);
}

export { celsiusToFahrenheit };
