import { describe, it, expect } from 'vitest';
import { celsiusToFahrenheit } from './app.js';

describe('Temperature Conversion', () => {
    describe('celsiusToFahrenheit', () => {
        it('should convert 0°C to 32°F', () => {
            expect(celsiusToFahrenheit(0)).toBe(32);
        });

        it('should convert 100°C to 212°F', () => {
            expect(celsiusToFahrenheit(100)).toBe(212);
        });

        it('should convert -40°C to -40°F', () => {
            expect(celsiusToFahrenheit(-40)).toBe(-40);
        });

        it('should convert 20°C to 68°F', () => {
            expect(celsiusToFahrenheit(20)).toBe(68);
        });

        it('should convert 25°C to 77°F', () => {
            expect(celsiusToFahrenheit(25)).toBe(77);
        });

        it('should handle negative temperatures', () => {
            expect(celsiusToFahrenheit(-10)).toBe(14);
        });

        it('should handle decimal values', () => {
            expect(celsiusToFahrenheit(10.5)).toBeCloseTo(50.9, 1);
        });
    });
});
