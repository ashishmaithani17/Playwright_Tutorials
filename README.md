# Playwright Tutorials

This repository contains a collection of Playwright automation tests and tutorials, demonstrating end-to-end testing for web applications using Playwright with TypeScript.

## Topics Covered So Far

As part of this learning journey, the following topics have been explored and implemented:

### 1. **Playwright Setup and Configuration**
   - Installing Playwright and dependencies
   - Configuring Playwright with `playwright.config.ts`
   - Setting up test runners and reporters

### 2. **Basic Page Navigation and Interactions**
   - Navigating to URLs with `page.goto()`
   - Waiting for page load states (`domcontentloaded`)
   - Clicking links and buttons using role-based selectors (`getByRole`)

### 3. **Form Handling and User Input**
   - Filling text fields with `fill()`
   - Clicking on form elements
   - Handling login forms and user authentication flows

### 4. **Assertions and Test Validation**
   - Using `expect()` for URL assertions (`toHaveURL`)
   - Verifying page navigation and state changes

### 5. **Handling Multiple Pages/Tabs**
   - Detecting and switching between browser tabs
   - Using `page.context().waitForEvent("page")` for new tab events
   - Tracking active pages with custom helper functions

### 6. **Test Organization and Best Practices**
   - Structuring tests with `test.step()` for readability
   - Using `test.slow()` for longer-running tests
   - Implementing robust navigation logic to handle dynamic page behavior

### 7. **Code Generation with Playwright Codegen**
   - Generating test code from browser interactions
   - Understanding the output and refining generated tests

### 8. **Git and Repository Management**
   - Initializing git repositories
   - Committing code and pushing to GitHub
   - Organizing project structure with folders (e.g., customer, admin, graphic designer roles)

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Git

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/ashishmaithani17/Playwright_Tutorials.git
   cd Playwright_Tutorials
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Install Playwright browsers:
   ```bash
   npx playwright install
   ```

## Running Tests

- Run all tests:
  ```bash
  npx playwright test
  ```

- Run a specific test file:
  ```bash
  npx playwright test tests/Chapter1/03Record_Cursor.spec.ts
  ```

- Run tests in headed mode (visible browser):
  ```bash
  npx playwright test --headed
  ```

- Generate a test report:
  ```bash
  npx playwright show-report
  ```

## Project Structure

```
├── .github/workflows/          # GitHub Actions CI/CD
├── tests/
│   └── Chapter1/
│       ├── 03Record_Cursor.spec.ts    # Cursor recording and navigation test
│       └── 04codegen_test.spec.ts     # Codegen-generated test
├── OMS automation/             # Submodule with role-based folders
│   ├── customer/
│   ├── admin/
│   └── graphic designer/
├── package.json
├── playwright.config.ts
└── README.md
```

## Learning Goals

This project is designed to build proficiency in:
- End-to-end testing with Playwright
- TypeScript for test automation
- Handling complex web interactions
- Test maintenance and debugging
- CI/CD integration with GitHub Actions

## Contributing

Feel free to add more test examples, improve existing tests, or suggest new topics to cover!

## License

This project is for educational purposes.