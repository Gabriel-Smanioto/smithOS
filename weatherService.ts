import { WeatherData } from './types';

// Mock data to simulate an API response
const mockWeatherData: WeatherData = {
    location: 'Campinas, SP',
    temperature: 24,
    condition: 'Ensolarado',
    humidity: 65,
    isDay: true,
    hourly: [
        { time: '14:00', temp: 24, condition: 'Ensolarado', isDay: true },
        { time: '15:00', temp: 25, condition: 'Ensolarado', isDay: true },
        { time: '16:00', temp: 25, condition: 'Parcialmente Nublado', isDay: true },
        { time: '17:00', temp: 23, condition: 'Parcialmente Nublado', isDay: true },
        { time: '18:00', temp: 22, condition: 'Limpo', isDay: false },
    ],
    daily: [
        { day: 'Hoje', high: 26, low: 18, condition: 'Ensolarado' },
        { day: 'Qua', high: 27, low: 19, condition: 'Parcialmente Nublado' },
        { day: 'Qui', high: 25, low: 17, condition: 'Chuvoso' },
        { day: 'Sex', high: 24, low: 16, condition: 'Chuvoso' },
        { day: 'Sáb', high: 28, low: 18, condition: 'Ensolarado' },
    ],
};

const getWeather = async (location?: string): Promise<WeatherData | null> => {
    console.log(`Fetching weather for: ${location || 'default location'}`);
    // In a real application, you would make an API call here.
    // For this mock, we'll just return the static data after a short delay.
    return new Promise(resolve => {
        setTimeout(() => {
            if (location) {
                // Return a slightly modified version for a specific location query
                resolve({
                    ...mockWeatherData,
                    location: location,
                });
            } else {
                resolve(mockWeatherData);
            }
        }, 500); // Simulate network latency
    });
};

export default {
    getWeather,
};