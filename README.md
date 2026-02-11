# QA Automation Framework - Playwright TypeScript

A comprehensive QA automation framework built with Playwright and TypeScript for web application testing.

## 📋 Requirements

- Node.js (v16 or higher)
- npm or yarn

## 🚀 Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Install Playwright browsers:**
   ```bash
   npx playwright install
   ```

## 📁 Project Structure

```
qa-playwright-automation/
├── tests/              # Test files
│   └── example.spec.ts
├── pages/              # Page Object Model classes
├── utils/              # Utility functions
├── playwright.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

## 🧪 Running Tests

### Run all tests:
```bash
npm test
```

### Run tests in headed mode:
```bash
npm run test:headed
```

### Run tests in debug mode:
```bash
npm run test:debug
```

### Run tests with UI mode:
```bash
npm run test:ui
```

### Run tests in specific browser:
```bash
npm run test:chrome
npm run test:firefox
npm run test:webkit
```

### View test report:
```bash
npm run report
```

## 🎯 Features

- ✅ Playwright for reliable browser automation
- ✅ TypeScript for type safety
- ✅ Page Object Model (POM) support
- ✅ Multi-browser testing (Chrome, Firefox, Safari)
- ✅ Screenshots and videos on failure
- ✅ HTML test reports
- ✅ CI/CD ready

## 📝 Notes

- Tests are configured to run in parallel by default
- Screenshots and videos are captured on test failures
- Trace files are generated for debugging failed tests

## 📦 Dependencies

- **@playwright/test** 1.40.0
- **TypeScript** 5.3.3

## 📄 License

ISC

## 👤 Author

Mina Nagy QA Engineer
