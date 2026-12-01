async function geocodeCity(city) {
    const geocodingUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
    
    const response = await fetch(geocodingUrl);
    if (!response.ok) {
        throw new Error('Network error while geocoding');
    }
    
    const data = await response.json();
    
    if (!data.results || data.results.length === 0) {
        throw new Error('City not found');
    }
    
    return {
        latitude: data.results[0].latitude,
        longitude: data.results[0].longitude,
        name: data.results[0].name,
        country: data.results[0].country || '',
    };
}

async function getWeatherData(city) {
    const location = await geocodeCity(city);
    
    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto`;
    
    const response = await fetch(weatherUrl);
    if (!response.ok) {
        throw new Error('Network error while fetching weather');
    }
    
    const data = await response.json();
    
    return {
        location,
        weather: data.current,
    };
}

function getWeatherCondition(weatherCode) {
    if (weatherCode === 0 || weatherCode === 1) {
        return 'Clear';
    } else if (weatherCode === 2 || weatherCode === 3) {
        return 'Clouds';
    } else if (weatherCode >= 51 && weatherCode <= 67) {
        return 'Rain';
    } else if (weatherCode >= 71 && weatherCode <= 77) {
        return 'Snow';
    } else if (weatherCode >= 80 && weatherCode <= 82) {
        return 'Rain';
    } else if (weatherCode === 95 || weatherCode === 96 || weatherCode === 99) {
        return 'Rain';
    } else if (weatherCode >= 45 && weatherCode <= 48) {
        return 'Mist';
    }
    return 'Clear';
}

function getWeatherIcon(condition) {
    const iconMap = {
        'Clear': 'clear',
        'Clouds': 'clouds',
        'Rain': 'rain',
        'Snow': 'snow',
        'Mist': 'mist',
        'Drizzle': 'drizzle',
    };
    return iconMap[condition] || 'clear';
}

function mapWeatherData(data) {
    const condition = getWeatherCondition(data.weather.weather_code);
    const icon = getWeatherIcon(condition);
    
    return {
        city: data.location.name + (data.location.country ? `, ${data.location.country}` : ''),
        temperature: data.weather.temperature_2m,
        humidity: data.weather.relative_humidity_2m,
        windSpeed: data.weather.wind_speed_10m,
        condition: condition,
        icon: icon,
        background: icon,
    };
}

export { getWeatherData, mapWeatherData, getWeatherCondition, getWeatherIcon, geocodeCity };
