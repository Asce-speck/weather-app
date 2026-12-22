
const searchBar = document.querySelector('.search-bar');
const searchButton = document.querySelector('button');
const displaySection = document.querySelector('.displaySection');
const weatherIcon = document.querySelector('.weather-icon');
const weatherDescription = document.querySelector('.description');
const temperature = document.querySelector('.temperature');
const humidity = document.querySelector('.humidity');
const windSpeed = document.querySelector('.wind-speed');
const pressure = document.querySelector('.pressure');
const precipitation = document.querySelector('.precipitation');

async function fetchData(query) {
    try {
        const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${query}?key=P298497CB9BT6VYYUUKPHW5XH`);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const parsedData = await response.json();
        return parsedData;
    } catch (error) {
        console.error('Error fetching data:', error);
        alert('Failed to fetch weather data. Please try again later.');
    }
}
   

searchButton.addEventListener('click', async () => {
    const query = searchBar.value;
    const data = await fetchData(query);
    temperature.textContent = `Temperature: ${data.currentConditions.temp}°F`;
    humidity.textContent = `Humidity: ${data.currentConditions.humidity}%`;
    weatherDescription.textContent = `Description: ${data.currentConditions.conditions}`;
    windSpeed.textContent = `Wind Speed: ${data.currentConditions.windspeed} km/h`;
    pressure.textContent = `Pressure: ${data.currentConditions.pressure} hPa`;
    precipitation.textContent = `Precipitation: ${data.currentConditions.precip ?? 0} mm`;
    const icon = data.currentConditions.icon;

    weatherIcon.innerHTML = `
    <img src="./SVG/1st Set - Color/${icon}.svg" alt="${icon}">
`;

});
