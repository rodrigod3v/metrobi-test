# 🚀 Metrobi QA Automation Hub

Welcome to the **Metrobi QA Automation Hub**. This repository is designed to demonstrate a comprehensive testing approach, covering functional, non-functional, and security aspects of the Metrobi delivery platform.

---

## 🎯 Project Objectives

- **Robust Functional Testing:** End-to-end coverage of critical user journeys (Login, Registration).
- **Non-Functional Excellence:** Automated Accessibility (A11y) and Performance benchmarking.
- **Security First:** Pentest scripts to identify common vulnerabilities and data leakage.
- **Maintainable Architecture:** Implementation of the **Page Object Model (POM)** for high scalability.

---

## 🛠️ Technology Stack

| Category | Tool | Rationale |
|----------|------|-----------|
| **Core Framework** | [Playwright](https://playwright.dev/) | Fast, reliable E2E testing with parallel execution and auto-wait. |
| **Language** | [TypeScript](https://www.typescriptlang.org/) | Type safety and better developer experience. |
| **A11y Testing** | [@axe-core/playwright](https://www.npmjs.com/package/@axe-core/playwright) | Industry standard for automated WCAG compliance audits. |
| **Performance** | Basic Playwright Metrics | Lightweight benchmarking of page load and interaction times. |
| **Reporting** | Playwright HTML Reporter | Comprehensive visual feedback with screenshots and trace logs. |

---

## 🏗️ Project Structure

```bash
metrobi/
├── pages/                  # Page Object Model (POM) layer
│   ├── BasePage.ts         # Shared page utilities
│   ├── LoginPage.ts        # Login portal interaction logic
│   └── RegistrationPage.ts # External registration portal logic
├── tests/                  # Test suites grouped by type
│   ├── functional/         # E2E Business logic (Login, Signup)
│   ├── non-functional/     # A11y & Performance audits
│   └── security/           # Pentest and Header checks
├── playwright.config.ts    # Multi-browser & environment configuration
└── exploratory_testing.md  # Manual testing insights & UX report
```

---

## ⚡ Execution Guide

### Prerequisite
Ensure you have [Node.js](https://nodejs.org/) installed.

### Setup
```bash
# Install dependencies
npm install

# Install Playwright browsers
npx playwright install --with-deps chromium
```

### Running Tests
| Command | Description |
|---------|-------------|
| `npm test` | Run the complete automation suite |
| `npm run test:functional` | Execute E2E login and registration flows |
| `npm run test:a11y` | Run Accessibility audits (WCAG 2.1) |
| `npm run test:performance` | Measure page load and navigation speed |
| `npm run test:security` | Execute basic security vulnerability scans |

### Reports
After execution, generate and view the report:
```bash
npm run report
```

---

## 🔍 Key Features Implemented

### 1. Intelligent Waiting Strategies
Handled React SPA hydration issues by implementing `waitFor({ state: 'visible' })` on critical elements, ensuring tests are stable regardless of network speed.

### 2. Cross-Domain Navigation handled
Successfully automated flows that bridge `test-deliver.metrobi.com` and `metrobi.com/register-v3/`, including handling of new browser tabs.

### 3. Accessibility Violations Logged
Automated scans detect and report WCAG violations (e.g., missing level-one headings) for developer remediation.

### 4. Security Pentest Layer
Basic scripts proactively check for:
- **XSS Injection:** Attempts to inject scripts via input fields.
- **Data Leakage:** Searches for sensitive keys in the global `window` object.
- **Security Headers:** Inspects HTTP headers for best practices.

---

## 📈 Future Roadmap
- [ ] Integration with CI/CD (GitHub Actions/CircleCI).
- [ ] Full API Security Scanning with OWASP ZAP.
- [ ] Visual Regression Testing (Pixel-to-pixel comparison).

---
*Created for the Metrobi QA Engineering Assessment.*
