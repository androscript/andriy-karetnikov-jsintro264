const display = document.getElementById('display');

async function fetchLocation() {
  try {
    let getLocation =  await fetch('https://geocoding-api.open-meteo.com/v1/search?name=Portland&count=1&language=en&format=json');
    if(!getLocation.ok) throw new Error(response.status);
    let locationData = await getLocation.json();
    let city = locationData.results[0].name;
    let state = locationData.results[0].admin1;
    return {city, state};
  } catch(error) {
      display.innerHTML = '<p>Something went wrong.</p>'
    }
}

async function fetchTemperature() {
  try {
    let getTemperature = await fetch('https://api.open-meteo.com/v1/forecast?latitude=45.5234&longitude=-122.6762&models=ncep_gfs_seamless&current=temperature_2m&timezone=America%2FLos_Angeles&forecast_days=7&wind_speed_unit=ms&temperature_unit=fahrenheit&precipitation_unit=inch');
    if(!getTemperature.ok) throw new Error(getTemperature.status);
    let temperatureData = await getTemperature.json();
    let temperature = temperatureData.current.temperature_2m;
    let units = temperatureData.current_units.temperature_2m;
/*
    let getLocation =  await fetch('https://geocoding-api.open-meteo.com/v1/search?name=Portland&count=1&language=en&format=json');
    if(!getLocation.ok) throw new Error(response.status);
    let locationData = await getLocation.json();
    let city = locationData.results[0].name;
    let state = locationData.results[0].admin1;*/

    let {city, state} = await fetchLocation();
    
    display.innerHTML = `<p>Current temperature:</p></br>${city}, ${state} - ${temperature} ${units}`;

  } catch(error) {
      display.innerHTML = '<p>Something went wrong.</p>'
    }
}

async function fetchAirQuality() {
  try {
    let getAirQuality = await fetch('https://air-quality-api.open-meteo.com/v1/air-quality?latitude=45.5234&longitude=-122.6762&hourly=pm10,pm2_5&current=us_aqi&timezone=America%2FLos_Angeles&domains=cams_global')
    if(!getAirQuality.ok) throw new Error(getAirQuality.status);
    let airQualityData = await getAirQuality.json();
    let aqi = airQualityData.current.us_aqi;
    let airQuality = 'Good';
    if (aqi >= 51 && aqi <= 100) {
      airQuality = 'Moderate';
    } else if(aqi >= 101 && aqi <= 150) {
      airQuality = 'Unhealthy for Sensitive Groups';
    } else if(aqi >= 151 && aqi <= 200) {
      airQuality = 'Unhealthy';
    } else if (aqi >= 201 && aqi <= 300) {
      airQuality = 'Very Unhealthy';
    } else if (aqi >= 301 && aqi <= 500) {
      airQuality = 'Hazardous';
    }
  
    let {city, state} = await fetchLocation();

    display.innerHTML = `<p>Current air quality:</p></br>${city}, ${state} - ${airQuality}`;
  } catch(error) {
      display.innerHTML = '<p>Something went wrong.</p>'
    }
}

document
  .getElementById('btn-temperature')
  .addEventListener('click', fetchTemperature);
  

document
  .getElementById('btn-airQuality')
  .addEventListener('click', fetchAirQuality);






