# 🚀 Playwright Automation Testing Framework

![Playwright](https://img.shields.io/badge/Framework-Playwright-2EAD33?logo=playwright)
![TypeScript](https://img.shields.io/badge/Language-TypeScript-blue?logo=typescript)
![Node.js](https://img.shields.io/badge/Runtime-Node.js-green?logo=node.js)
![Testing](https://img.shields.io/badge/Testing-API%20%7C%20UI%20%7C%20Accessibility-orange)

## 📌 Project Overview

This repository contains a Playwright-based Automation Testing Framework developed using TypeScript and Node.js.

The project focuses on automating API and web application testing across two different demo applications.

It covers REST API testing, functional UI automation, viewport testing, and accessibility testing.

### Applications Under Test

| Application | Testing Type | Purpose |
|---|---|---|
| Restful Booker | API Testing | REST API validation and CRUD operations |
| Swag Labs | UI Automation | Functional and end-to-end testing |
| Swag Labs | Viewport Testing | Layout and viewport validation |
| Swag Labs | Accessibility Testing | Accessibility violation detection |

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Playwright | Automation Testing Framework |
| TypeScript | Programming Language |
| Node.js | Runtime Environment |
| @playwright/test | Test Runner and Assertions |
| Axe-core Playwright | Accessibility Testing |
| Chromium | Browser Automation |
| HTML Reporter | Test Execution Reports |
| GitHub Actions | Workflow Automation |
| Postman | API Testing and Execution Reports |
| Apache JMeter | Performance Testing |

---

## 🧪 Testing Modules

### 1. API Automation Testing – Restful Booker

**Application:** https://restful-booker.herokuapp.com/

API testing is performed on the Restful Booker application to validate REST API endpoints, request methods, response data, and HTTP status codes.

#### Testing Scope

- GET – Retrieve booking information.
- POST – Create new bookings.
- PUT – Update existing booking details.
- PATCH – Partially update booking information.
- DELETE – Delete existing bookings.
- HTTP status code validation.
- API response validation.
- Request and response verification.
- Positive and negative API scenarios.

#### Key Testing Objectives

- Validate API endpoint functionality.
- Verify request and response structures.
- Validate booking operations.
- Identify API errors and unexpected responses.

### 2. UI Automation Testing – Swag Labs

**Application:** https://www.saucedemo.com/

UI automation testing is performed on Swag Labs to validate application functionality and end-to-end user workflows.

#### A. Functional UI Testing

- Login functionality.
- Valid and invalid login scenarios.
- Product listing validation.
- Product selection.
- Add to cart functionality.
- Shopping cart validation.
- Product removal from cart.
- Checkout process.
- Checkout information validation.
- Order completion verification.
- UI element validation.

#### B. Viewport Testing

Viewport testing is performed to validate the application's layout and element visibility across different viewport dimensions.

**Testing Scope**

- Different viewport size validation.
- Responsive layout verification.
- UI element visibility checks.
- Layout consistency validation.
- Horizontal overflow checks.
- Vertical scrolling validation.
- Element alignment and positioning.

#### C. Accessibility Testing

Accessibility testing is performed using Axe-core Playwright integration to identify accessibility-related issues.

**Testing Scope**

- Automated accessibility scanning.
- WCAG accessibility rule checks.
- Accessibility violation detection.
- Accessible name and label validation.
- Semantic HTML validation.
- Accessibility issue reporting.

### 3. Performance Testing – Apache JMeter

Performance testing was performed using Apache JMeter to explore application/API performance under different testing scenarios.

**Testing Scope**

- Performance testing using Apache JMeter.
- Request execution and response-time observation.
- Performance metrics analysis.
- Understanding application/API behaviour under test load.

---

## 📂 Project Structure

```text
automation-project/
│
├── .github/
│   └── workflows/
│       └── GitHub Actions workflow files
│
├── pages/
│   └── Page Object files
│
├── tests/
│   └── API and UI test files
│
├── .gitignore
│
├── package.json
│
├── package-lock.json
│
├── playwright.config.ts
│
└── README.md
```

### Folder Description

| Folder / File | Description |
|---|---|
| `pages/` | Contains page-related files and page interaction logic. |
| `tests/` | Contains automation test cases. |
| `.github/workflows/` | Contains GitHub Actions workflow configuration. |
| `playwright.config.ts` | Playwright test configuration. |
| `package.json` | Project dependencies and package configuration. |
| `package-lock.json` | Locks dependency versions. |
| `.gitignore` | Specifies files excluded from Git tracking. |

---

## ⚠️ Testing Disclaimer & Clarification

**Please Note:** This repository contains testing activities performed using different tools. The following clarification explains the actual tools used for test execution, report generation, and learning purposes.

### 1. API Testing – Postman

- RESTful Booker API testing was primarily performed using **Postman**.
- The API testing reports and execution results presented in this project are generated from Postman test executions.
- The API test files available in the GitHub repository under the Playwright project are maintained separately for **personal learning, practice, and understanding API automation using Playwright and TypeScript**.
- These Playwright API test files are not the source of the Postman execution reports.
- The presence of Playwright API test files in this repository does not indicate that the displayed Postman API reports were generated using Playwright.

### 2. Performance Testing – Apache JMeter

- Performance testing was performed using **Apache JMeter**.
- JMeter was used to execute performance testing scenarios and understand application/API performance.
- Performance testing results and reports are separate from Playwright functional and API automation reports.

### 3. UI, Viewport & Accessibility Testing – Playwright

- UI functional testing, viewport testing, and accessibility testing were implemented using **Playwright with TypeScript**.
- Playwright HTML reports represent the execution results of the corresponding Playwright test cases.

**This clarification is provided to maintain transparency and distinguish between actual test execution, report generation, and personal learning activities. Each tool was used for its respective testing purpose.**

---

## ⚙️ Installation and Setup

### Prerequisites

Make sure the following tools are installed:

- Node.js
- npm
- Git
- Visual Studio Code (recommended)

### Step 1: Clone the Repository

```bash
git clone https://github.com/allenricky-2003/automation-project.git
```

### Step 2: Navigate to the Project

```bash
cd automation-project
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Install Playwright Browser

```bash
npx playwright install chromium
```

---

## ▶️ Test Execution

### Run All Test Cases

```bash
npx playwright test
```

### Run Tests in Headed Mode

```bash
npx playwright test --headed
```

### Run a Specific Test File

```bash
npx playwright test <test-file-path>
```

### Run Tests in Debug Mode

```bash
npx playwright test --debug
```

### View HTML Test Report

```bash
npx playwright show-report
```

---

## 📊 Test Reporting

The project uses the Playwright HTML Reporter to generate test execution reports.

The report helps to review:

- Test execution status.
- Passed test cases.
- Failed test cases.
- Test execution details.
- Error information.
- Execution traces when configured.

HTML reports can be viewed using the Playwright report command.

API testing reports are generated separately using Postman, while performance testing is performed using Apache JMeter.

---

## 🔄 CI/CD Integration

The repository includes a `.github/workflows/` directory for GitHub Actions workflow configuration.

GitHub Actions can be used to automate test execution as part of a CI/CD pipeline.

Workflow execution details depend on the configured workflow triggers and jobs.

---

## 🎯 Project Objectives

- Automate REST API testing.
- Perform end-to-end UI automation.
- Validate application functionality.
- Verify layouts across different viewports.
- Identify accessibility violations.
- Perform performance testing using Apache JMeter.
- Improve test coverage and reliability.
- Generate detailed test execution reports.
- Understand automation workflow integration.

---

## 🔮 Future Enhancements

- Expand API test coverage.
- Add more negative test scenarios.
- Enhance cross-browser testing.
- Expand mobile viewport testing.
- Improve accessibility test coverage.
- Enhance CI/CD reporting.
- Integrate advanced test reporting tools.

---

## 👨‍💻 Author

**Allen Ricky**

GitHub: https://github.com/allenricky-2003

Project Repository:

https://github.com/allenricky-2003/automation-project

---

