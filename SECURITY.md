# Security Policy

## Known Security Issues

### Exposed API Key in Git History

**Status:** RESOLVED - Key removed in current version

**Issue:** An OpenWeatherMap API key was previously hardcoded in `app.js` and committed to the repository. While the key has been removed from the current codebase, it remains in the git history.

**Key Details:**
- **Service:** OpenWeatherMap API
- **Location:** Previously in `app.js` (line 1)
- **Commits Affected:** All commits before the security fix
- **Current Status:** Application now uses Open-Meteo API (no key required)

**Required Action:**
The repository owner (Arnav Singh) **MUST** rotate the exposed OpenWeatherMap API key immediately:

1. Log in to your OpenWeatherMap account
2. Navigate to API keys section
3. Delete or regenerate the exposed key
4. If you need to continue using OpenWeatherMap, generate a new key
5. Never commit API keys to version control

**Mitigation:**
To prevent similar issues in the future:
- Never hardcode API keys, tokens, or credentials in source code
- Use environment variables or secure configuration management
- Add sensitive files to `.gitignore`
- Use secret scanning tools (e.g., gitleaks) in CI/CD
- Review code for secrets before committing

## Reporting a Vulnerability

If you discover a security vulnerability in this project, please report it by:

1. **DO NOT** open a public issue
2. Email the maintainer with details
3. Allow time for the issue to be addressed before public disclosure

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 1.0.x   | :white_check_mark: |

## Security Best Practices

This project now implements several security measures:

- No API keys required (uses Open-Meteo public API)
- Automated dependency vulnerability scanning
- Secret scanning with gitleaks
- Code security analysis with Semgrep
- Regular security audits via CI/CD

## Dependencies

We regularly monitor and update dependencies to address known vulnerabilities. The project uses:
- `npm audit` to check for vulnerable dependencies
- Automated CI checks that fail on high/critical vulnerabilities
- Regular dependency updates

## Contact

For security concerns, contact the repository owner: Arnav Singh (GitHub: code-gamerr)
