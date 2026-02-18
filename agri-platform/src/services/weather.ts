import axios from 'axios';

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export interface WeatherData {
    temp: number;
    condition: string;
    humidity: number;
    windSpeed: number;
    location: string;
    icon: string;
}

export const getWeather = async (lat: number, lon: number): Promise<WeatherData> => {
    if (!API_KEY) {
        console.warn('Weather API Key is missing. Returning mock data.');
        return {
            temp: 24,
            condition: 'Sunny',
            humidity: 45,
            windSpeed: 12,
            location: 'Demo Location',
            icon: '01d'
        };
    }

    try {
        const response = await axios.get(`${BASE_URL}/weather`, {
            params: {
                lat,
                lon,
                appid: API_KEY,
                units: 'metric'
            }
        });

        const data = response.data;
        return {
            temp: Math.round(data.main.temp),
            condition: data.weather[0].main,
            humidity: data.main.humidity,
            windSpeed: data.wind.speed,
            location: data.name,
            icon: data.weather[0].icon
        };
    } catch (error) {
        console.error('Error fetching weather:', error);
        throw error;
    }
};
