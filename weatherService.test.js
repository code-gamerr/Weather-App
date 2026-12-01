import { describe, it, expect, vi, beforeEach } from 'vitest';
import { 
    getWeatherCondition, 
    getWeatherIcon, 
    mapWeatherData,
    geocodeCity,
    getWeatherData
} from './weatherService.js';

describe('Weather Service Data Mapping', () => {
    describe('getWeatherCondition', () => {
        it('should return Clear for weather code 0', () => {
            expect(getWeatherCondition(0)).toBe('Clear');
        });

        it('should return Clear for weather code 1', () => {
            expect(getWeatherCondition(1)).toBe('Clear');
        });

        it('should return Clouds for weather codes 2 and 3', () => {
            expect(getWeatherCondition(2)).toBe('Clouds');
            expect(getWeatherCondition(3)).toBe('Clouds');
        });

        it('should return Rain for drizzle codes (51-67)', () => {
            expect(getWeatherCondition(51)).toBe('Rain');
            expect(getWeatherCondition(55)).toBe('Rain');
            expect(getWeatherCondition(67)).toBe('Rain');
        });

        it('should return Snow for snow codes (71-77)', () => {
            expect(getWeatherCondition(71)).toBe('Snow');
            expect(getWeatherCondition(75)).toBe('Snow');
            expect(getWeatherCondition(77)).toBe('Snow');
        });

        it('should return Rain for shower codes (80-82)', () => {
            expect(getWeatherCondition(80)).toBe('Rain');
            expect(getWeatherCondition(82)).toBe('Rain');
        });

        it('should return Rain for thunderstorm codes (95, 96, 99)', () => {
            expect(getWeatherCondition(95)).toBe('Rain');
            expect(getWeatherCondition(96)).toBe('Rain');
            expect(getWeatherCondition(99)).toBe('Rain');
        });

        it('should return Mist for fog codes (45-48)', () => {
            expect(getWeatherCondition(45)).toBe('Mist');
            expect(getWeatherCondition(48)).toBe('Mist');
        });

        it('should return Clear for unknown codes', () => {
            expect(getWeatherCondition(999)).toBe('Clear');
        });
    });

    describe('getWeatherIcon', () => {
        it('should return correct icon for each condition', () => {
            expect(getWeatherIcon('Clear')).toBe('clear');
            expect(getWeatherIcon('Clouds')).toBe('clouds');
            expect(getWeatherIcon('Rain')).toBe('rain');
            expect(getWeatherIcon('Snow')).toBe('snow');
            expect(getWeatherIcon('Mist')).toBe('mist');
            expect(getWeatherIcon('Drizzle')).toBe('drizzle');
        });

        it('should return clear as default for unknown conditions', () => {
            expect(getWeatherIcon('Unknown')).toBe('clear');
        });
    });

    describe('mapWeatherData', () => {
        it('should correctly map weather data with country', () => {
            const mockData = {
                location: {
                    name: 'London',
                    country: 'United Kingdom',
                },
                weather: {
                    temperature_2m: 20,
                    relative_humidity_2m: 65,
                    wind_speed_10m: 15,
                    weather_code: 0,
                },
            };

            const result = mapWeatherData(mockData);

            expect(result.city).toBe('London, United Kingdom');
            expect(result.temperature).toBe(20);
            expect(result.humidity).toBe(65);
            expect(result.windSpeed).toBe(15);
            expect(result.condition).toBe('Clear');
            expect(result.icon).toBe('clear');
            expect(result.background).toBe('clear');
        });

        it('should correctly map weather data without country', () => {
            const mockData = {
                location: {
                    name: 'Paris',
                    country: '',
                },
                weather: {
                    temperature_2m: 15,
                    relative_humidity_2m: 70,
                    wind_speed_10m: 20,
                    weather_code: 3,
                },
            };

            const result = mapWeatherData(mockData);

            expect(result.city).toBe('Paris');
            expect(result.temperature).toBe(15);
            expect(result.humidity).toBe(70);
            expect(result.windSpeed).toBe(20);
            expect(result.condition).toBe('Clouds');
            expect(result.icon).toBe('clouds');
        });

        it('should map rainy weather correctly', () => {
            const mockData = {
                location: {
                    name: 'Seattle',
                    country: 'USA',
                },
                weather: {
                    temperature_2m: 12,
                    relative_humidity_2m: 85,
                    wind_speed_10m: 25,
                    weather_code: 61,
                },
            };

            const result = mapWeatherData(mockData);

            expect(result.condition).toBe('Rain');
            expect(result.icon).toBe('rain');
            expect(result.background).toBe('rain');
        });
    });

    describe('geocodeCity', () => {
        beforeEach(() => {
            global.fetch = vi.fn();
        });

        it('should return location data for valid city', async () => {
            const mockResponse = {
                results: [{
                    latitude: 40.7128,
                    longitude: -74.0060,
                    name: 'New York',
                    country: 'United States',
                }],
            };

            global.fetch.mockResolvedValueOnce({
                ok: true,
                json: async () => mockResponse,
            });

            const result = await geocodeCity('New York');

            expect(result.latitude).toBe(40.7128);
            expect(result.longitude).toBe(-74.0060);
            expect(result.name).toBe('New York');
            expect(result.country).toBe('United States');
        });

        it('should throw error for invalid city', async () => {
            const mockResponse = {
                results: [],
            };

            global.fetch.mockResolvedValueOnce({
                ok: true,
                json: async () => mockResponse,
            });

            await expect(geocodeCity('InvalidCityXYZ123')).rejects.toThrow('City not found');
        });

        it('should throw error on network failure', async () => {
            global.fetch.mockResolvedValueOnce({
                ok: false,
            });

            await expect(geocodeCity('London')).rejects.toThrow('Network error while geocoding');
        });
    });

    describe('getWeatherData', () => {
        beforeEach(() => {
            global.fetch = vi.fn();
        });

        it('should return weather data for valid city', async () => {
            const mockGeocodeResponse = {
                results: [{
                    latitude: 51.5074,
                    longitude: -0.1278,
                    name: 'London',
                    country: 'United Kingdom',
                }],
            };

            const mockWeatherResponse = {
                current: {
                    temperature_2m: 18,
                    relative_humidity_2m: 60,
                    wind_speed_10m: 10,
                    weather_code: 1,
                },
            };

            global.fetch
                .mockResolvedValueOnce({
                    ok: true,
                    json: async () => mockGeocodeResponse,
                })
                .mockResolvedValueOnce({
                    ok: true,
                    json: async () => mockWeatherResponse,
                });

            const result = await getWeatherData('London');

            expect(result.location.name).toBe('London');
            expect(result.weather.temperature_2m).toBe(18);
            expect(result.weather.relative_humidity_2m).toBe(60);
        });

        it('should throw error when weather API fails', async () => {
            const mockGeocodeResponse = {
                results: [{
                    latitude: 51.5074,
                    longitude: -0.1278,
                    name: 'London',
                    country: 'United Kingdom',
                }],
            };

            global.fetch
                .mockResolvedValueOnce({
                    ok: true,
                    json: async () => mockGeocodeResponse,
                })
                .mockResolvedValueOnce({
                    ok: false,
                });

            await expect(getWeatherData('London')).rejects.toThrow('Network error while fetching weather');
        });
    });
});
