// Simulate geolocation
function getUserLocation() {
    return { latitude: 40.7128, longitude: -74.0060 }; // New York
}

// Generate 3-day forecast data
function generateWeatherForecast(city, latitude, longitude) {
    if (typeof city !== 'string' || city.trim() === "") {
        throw new Error("Invalid city name. Please provide a valid city.");
    }

    const weatherConditions = ["Sunny", "Cloudy", "Rainy", "Snowy"];
    const forecast = [];
    const currentDate = new Date();

    for (let i = 0; i < 3; i++) {
        const day = currentDate.getDate();
        const month = currentDate.getMonth() + 1;
        const year = currentDate.getFullYear();
        const temperature = Math.random() * 45 - 10; // Random temp
        const condition = weatherConditions[Math.floor(Math.random() * weatherConditions.length)];
        const humidity = Math.random() * 100;

        forecast.push({
            date: `${month}/${day}/${year}`,
            temperature,
            condition,
            humidity,
            latitude,
            longitude
        });

        currentDate.setDate(currentDate.getDate() + 1);
    }

    return forecast;
}

// Map condition to emoji
function getWeatherIcon(condition) {
    switch(condition) {
        case "Sunny": return "☀️";
        case "Cloudy": return "☁️";
        case "Rainy": return "🌧️";
        case "Snowy": return "❄️";
        default: return "❓";
    }
}

// Display forecast dynamically
function displayForecast(city) {
    const location = getUserLocation();
    const forecastData = generateWeatherForecast(city, location.latitude, location.longitude);

    // Update current weather (just first day for demo)
    const today = forecastData[0];
    document.getElementById('city-name').innerText = city;
    document.getElementById('temperature').innerText = `${today.temperature.toFixed(1)}°C`;
    document.getElementById('weather-description').innerText = today.condition;
    document.getElementById('humidity').innerText = `Humidity: ${today.humidity.toFixed(1)}%`;
    document.getElementById('wind-speed').innerText = `Location: (${today.latitude}, ${today.longitude})`;

    // Populate 3-day forecast
    const forecastContainer = document.getElementById('forecast-days');
    forecastContainer.innerHTML = '';
    forecastData.forEach(dayForecast => {
        const card = document.createElement('div');
        card.className = 'day-card';
        card.innerHTML = `
            <div class="day-date">${dayForecast.date}</div>
            <div class="day-weather-icon">${getWeatherIcon(dayForecast.condition)}</div>
            <div class="day-temperature">${dayForecast.temperature.toFixed(1)}°C</div>
            <div class="day-description">${dayForecast.condition}</div>
            <div class="day-humidity">Humidity: ${dayForecast.humidity.toFixed(1)}%</div>
        `;
        forecastContainer.appendChild(card);
    });
}

// Event listener for search
document.getElementById('search-btn').addEventListener('click', () => {
    const city = document.getElementById('city-input').value.trim();
    if (!city) {
        alert("Please enter a city name.");
        return;
    }
    displayForecast(city);
});
