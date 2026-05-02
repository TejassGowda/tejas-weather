const API_KEY = "193d47c0eab7b311c017b5137b61043e";

// DOM Elements
const cityElem = document.getElementById('city');
const temperatureElem = document.getElementById('temperature');
const descriptionElem = document.getElementById('description');
const humidityElem = document.getElementById('humidity');
const windSpeedElem = document.getElementById('wind-speed');
const airQualityElem = document.getElementById('air-quality');
const uvIndexElem = document.getElementById('uv-index');
const healthAdviceElem = document.getElementById('health-advice');
const clothingSuggestionElem = document.getElementById('clothing-suggestion');
const travelSuggestionElem = document.getElementById('travel-suggestion');
const foodSuggestionElem = document.getElementById('food-suggestion');
const forecastContainer = document.getElementById('forecast-container');
const weatherIconElem = document.getElementById('weather-icon');
const dryingAdviceElem = document.getElementById('drying-advice'); // Add this line

async function fetchWeather(city) {
    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`);
        if (!response.ok) throw new Error("City not found");
        const data = await response.json();
        updateCurrentWeather(data);

        const forecastResponse = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`);
        const forecastData = await forecastResponse.json();
        updateForecast(forecastData);
    } catch (error) {
        alert("Could not fetch weather. Please check the city name.");
    }
}

async function fetchWeatherByCoords(lat, lon) {
    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`);
        if (!response.ok) throw new Error("Location not found");
        const data = await response.json();
        updateCurrentWeather(data);

        const forecastResponse = await fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`);
        const forecastData = await forecastResponse.json();
        updateForecast(forecastData);
    } catch (error) {
        alert("Could not fetch weather for your location.");
    }
}

function updateCurrentWeather(data) {
    cityElem.innerText = `${data.name}, ${data.sys.country}`;
    temperatureElem.innerText = `${Math.round(data.main.temp)}°C`;
    descriptionElem.innerText = data.weather[0].description.replace(/\b\w/g, l => l.toUpperCase());
    humidityElem.innerText = `${data.main.humidity}%`;
    windSpeedElem.innerText = `${data.wind.speed} m/s`;
    weatherIconElem.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    weatherIconElem.alt = data.weather[0].description;

    // Placeholder values (can be replaced with real API data)
    airQualityElem.innerText = "Good";
    uvIndexElem.innerText = "Moderate";

    // Sunrise & Sunset times
    const sunrise = new Date(data.sys.sunrise * 1000).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit'
    });
    const sunset = new Date(data.sys.sunset * 1000).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit'
    });

    document.getElementById('sunrise').innerText = sunrise;
    document.getElementById('sunset').innerText = sunset;

    updateRecommendations(data);
}

function updateRecommendations(data) {
    const temp = data.main.temp;
    const weatherDescription = data.weather[0].description;

    // Get current hour in the location timezone
    // Use data.timezone offset in seconds to calculate local time
    const currentTimeUTC = new Date().getTime() + (new Date().getTimezoneOffset() * 60000);  // Local time in milliseconds
    const locationTime = new Date(currentTimeUTC + (data.timezone * 1000)); // Convert location time to correct timezone
    const hour = locationTime.getHours();  // Get the hour

    healthAdviceElem.innerText = getHealthAdvice(temp);
    clothingSuggestionElem.innerText = getClothingSuggestion(temp);
    travelSuggestionElem.innerText = getTravelSuggestion(weatherDescription);
    foodSuggestionElem.innerText = getFoodSuggestion(temp);
    dryingAdviceElem.innerText = getDryingAdvice(weatherDescription, hour);
}

function getHealthAdvice(temp) {
    if (temp < 0) return "Extreme cold! Stay indoors and keep warm with heating.";
    if (temp < 5) return "Stay warm and avoid prolonged outdoor exposure.";
    if (temp < 10) return "Wear layers and keep your extremities covered.";
    if (temp < 15) return "Wear a coat and keep yourself warm.";
    if (temp < 20) return "Light jacket recommended, enjoy the mild weather.";
    if (temp < 25) return "Enjoy the pleasant weather!";
    if (temp < 30) return "Stay hydrated and avoid strenuous activities in the heat.";
    if (temp < 35) return "Use sunscreen and wear a hat to protect from sunburn.";
    return "Stay hydrated and avoid direct sunlight.";
}

function getClothingSuggestion(temp) {
    if (temp < 0) return "Thermal wear, heavy jacket, gloves, and scarf.";
    if (temp < 5) return "Heavy jacket and warm clothing.";
    if (temp < 10) return "Warm layers and a jacket.";
    if (temp < 15) return "Light jacket and comfortable wear.";
    if (temp < 20) return "Light jacket and comfortable wear.";
    if (temp < 25) return "Long sleeves and breathable fabrics.";
    if (temp < 30) return "Short sleeves and light fabrics.";
    if (temp < 35) return "Light and breathable clothes, sunglasses recommended.";
    return "Wear light and breathable clothes.";
}

function getTravelSuggestion(description) {
    description = description.toLowerCase();
    if (description.includes("rain")) return "Carry an umbrella and drive cautiously.";
    if (description.includes("snow")) return "Drive carefully, roads may be slippery.";
    if (description.includes("storm")) return "Avoid unnecessary travel.";
    if (description.includes("fog")) return "Drive slowly and use fog lights.";
    if (description.includes("wind")) return "Secure loose items and be cautious of strong gusts.";
    if (description.includes("hail")) return "Seek shelter and avoid travel during hail.";
    if (description.includes("thunder") || description.includes("lightning")) return "Stay indoors and avoid travel during thunderstorms.";
    return "Travel conditions are great!";
}

function getFoodSuggestion(temp) {
    if (temp < 0) return "Hot beverages, soups, and hearty stews.";
    if (temp < 10) return "Hot beverages and warm soup.";
    if (temp < 15) return "Comfort food and coffee.";
    if (temp < 20) return "Comfort food and coffee.";
    if (temp < 25) return "Light meals and fresh fruits.";
    if (temp < 30) return "Cool drinks and fresh salads.";
    if (temp < 35) return "Hydrating foods like watermelon and cucumber.";
    return "Cool drinks and fresh salads.";
}

function updateForecast(forecastData) {
    forecastContainer.innerHTML = '';
    // Show forecast for next 6 days at 12:00
    const daily = {};
    forecastData.list.forEach(entry => {
        const date = entry.dt_txt.split(' ')[0];
        if (!daily[date] && entry.dt_txt.includes("12:00:00")) {
            daily[date] = entry;
        }
    });
    Object.values(daily).slice(0, 6).forEach(entry => {
        const forecastItem = document.createElement('div');
        forecastItem.className = "forecast-item";
        forecastItem.innerHTML = `
            <div>${new Date(entry.dt_txt).toLocaleDateString(undefined, {
            weekday: 'short',
            day: 'numeric'
        })}</div>
            <img src="<https://openweathermap.org/img/wn/${entry.weather>[0].icon}@2x.png" alt="${entry.weather[0].description}">
            <div>${Math.round(entry.main.temp)}°C</div>
            <div style="font-size:0.9em">${entry.weather[0].main}</div>
        `;
        forecastContainer.appendChild(forecastItem);
    });
}

// Event listeners for search and location
document.getElementById('search-btn').addEventListener('click', () => {
    const city = document.getElementById('search-input').value.trim();
    if (city) fetchWeather(city);
});

document.getElementById('search-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        document.getElementById('search-btn').click();
    }
});

document.getElementById('locate-btn').addEventListener('click', () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            pos => fetchWeatherByCoords(pos.coords.latitude, pos.coords.longitude),
            () => alert("Could not get your location.")
        );
    } else {
        alert("Geolocation not supported.");
    }
});

// Load default weather on page load
window.onload = () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            pos => fetchWeatherByCoords(pos.coords.latitude, pos.coords.longitude),
            () => fetchWeather("New Delhi")
        );
    } else {
        fetchWeather("New Delhi");
    }
};

// New function to determine drying advice
function getDryingAdvice(description, hour) {
    description = description.toLowerCase();

    // Consider daytime between 7 AM and 6 PM as good for drying if weather is favorable
    const isDaytime = hour >= 7 && hour <= 18;

    if (description.includes("rain") || description.includes("drizzle") || description.includes("storm") || description.includes("snow") || description.includes("hail")) {
        return "Not a good time to dry clothes - it’s wet outside.";
    }
    if (description.includes("cloud") || description.includes("fog")) {
        return isDaytime
            ? "Cloudy but dry - clothes might take longer to dry."
            : "Nighttime - avoid drying clothes outside.";
    }
    if (description.includes("clear") || description.includes("sun")) {
        if (isDaytime) {
            return "Perfect time! Take your clothes out to dry in the sun.";
        } else {
            return "Nighttime - better to dry clothes during the day.";
        }
    }
    // Windy but dry weather can be good for drying
    if (description.includes("wind")) {
        return isDaytime
            ? "Windy and dry - great for drying clothes quickly."
            : "Nighttime - better to dry clothes during the day.";
    }

    // Default fallback
    return isDaytime
        ? "Weather looks okay - you can dry clothes outside."
        : "Nighttime - better to dry clothes during the day.";
}
