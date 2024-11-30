const API_KEY ="5ef598cb8f515f806e9afb061d0e85c9";
const BASE_URL ="https://api.openweathermap.org/data/2.5/forecast";

const http = new slHTTP();

async function getWeather(cityName) {
    let queryString = `?units=metric&q=${cityName}&appid=${API_KEY}`;
    const URL = BASE_URL + queryString;
    const data = await http.get(URL)
    return data;
}