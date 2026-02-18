import { useState, useEffect } from 'react';
import { getWeather } from '../services/weather';
import type { WeatherData } from '../services/weather';

export const useWeather = () => {
    const [weather, setWeather] = useState<WeatherData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        // Default to a specific location if geolocation fails or is denied (e.g. New Delhi)
        const defaultLat = 28.6139;
        const defaultLon = 77.2090;

        const fetchWeather = async (lat: number, lon: number) => {
            try {
                const data = await getWeather(lat, lon);
                setWeather(data);
            } catch (err: any) {
                setError('Failed to fetch weather data');
            } finally {
                setLoading(false);
            }
        };

        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    fetchWeather(position.coords.latitude, position.coords.longitude);
                },
                (err) => {
                    console.warn('Geolocation denied or failed, using default:', err);
                    fetchWeather(defaultLat, defaultLon);
                }
            );
        } else {
            fetchWeather(defaultLat, defaultLon);
        }
    }, []);

    return { weather, loading, error };
};
