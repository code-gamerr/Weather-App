# Weather App

A modern, secure, and responsive weather application built with vanilla JavaScript. Get real-time weather information for any city worldwide using the Open-Meteo API.

🌐 **Live Demo:** [https://code-gamerr.github.io/Weather-App](https://code-gamerr.github.io/Weather-App)

![CI Status](https://github.com/code-gamerr/Weather-App/actions/workflows/ci.yml/badge.svg)

## Features

- **🔍 City Search:** Search for any city worldwide to get current weather conditions
- **🌡️ Real-time Weather Data:** Temperature, humidity, wind speed, and weather conditions
- **🔄 Unit Toggle:** Switch between Celsius and Fahrenheit with one click
- **⚡ Fast Loading:** Instant loading state with smooth transitions
- **❌ Error Handling:** Clear error messages for invalid cities or network issues
- **🎨 Dynamic Backgrounds:** Background changes based on current weather conditions
- **📱 Fully Responsive:** Works perfectly on desktop, tablet, and mobile devices
- **🔒 Secure:** No API keys required - uses free Open-Meteo public API
- **♿ Accessible:** Semantic HTML and ARIA labels for screen readers

## Technology Stack

- **Frontend:** Vanilla JavaScript (ES6+), HTML5, CSS3
- **Build Tool:** Vite
- **Testing:** Vitest
- **API:** Open-Meteo (free, no key required)
- **Deployment:** GitHub Pages
- **CI/CD:** GitHub Actions

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:

```bash
git clone https://github.com/code-gamerr/Weather-App.git
cd Weather-App
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm test` - Run tests once
- `npm run test:watch` - Run tests in watch mode
- `npm run test:ui` - Run tests with UI
- `npm run lint` - Run ESLint

## Environment Variables

This application does not require any environment variables or API keys. It uses the free Open-Meteo public API.

## Testing

The project includes comprehensive unit tests for all data-mapping functions:

```bash
npm test
```

Tests cover:
- Weather condition mapping from API codes
- Icon selection logic
- Temperature conversion (Celsius to Fahrenheit)
- API data transformation
- Error handling

## Security

This project implements multiple security measures:

- ✅ No API keys required (uses Open-Meteo public API)
- ✅ Automated dependency vulnerability scanning
- ✅ Secret scanning with gitleaks
- ✅ Code security analysis with Semgrep
- ✅ Regular security audits via CI/CD

**Note:** A previous version had a hardcoded OpenWeatherMap API key that was removed. See [SECURITY.md](SECURITY.md) for details.

## Deployment

The app is automatically deployed to GitHub Pages when changes are pushed to the `main` branch.

### Manual Deployment Setup

To enable GitHub Pages deployment:

1. Go to repository **Settings** → **Pages**
2. Under "Source", select **GitHub Actions**
3. The app will be automatically deployed on the next push to `main`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License - see the LICENSE file for details.

## Acknowledgments

- Weather data provided by [Open-Meteo](https://open-meteo.com/)
- Weather icons and assets
- Font: Poppins from Google Fonts

## Author

**Arnav Singh**
- GitHub: [@code-gamerr](https://github.com/code-gamerr)

---

Made with ❤️ by Arnav Singh
