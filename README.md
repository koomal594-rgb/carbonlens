# CarbonLens

### Personal Carbon Footprint Estimator & Environmental Impact Analyzer

**CarbonLens** is a lightweight, privacy-friendly environmental awareness application designed to help users estimate their annual carbon footprint and understand which everyday activities contribute most to their estimated emissions.

By analyzing lifestyle-related inputs, CarbonLens provides an overview of estimated annual carbon emissions and ranks the largest contributing sources, helping users identify opportunities to make more environmentally conscious decisions.

Built with simplicity, accessibility, and sustainability in mind, CarbonLens performs its calculations directly in the browser without requiring external APIs, databases, or complicated installation procedures.

---

## Overview

Everyday activities such as transportation, electricity consumption, household energy use, and travel can contribute to an individual's carbon footprint.

However, understanding the combined environmental impact of these activities can be difficult without a clear overview.

CarbonLens simplifies this process by allowing users to enter information about their lifestyle and energy consumption.

The application estimates annual carbon emissions, organizes the results by category, and highlights the biggest contributing sources.

Its primary goal is to make environmental impact easier to understand through accessible calculations and clear visual feedback.

## Key Features

- **Annual Carbon Footprint Estimation:** Estimate an individual's yearly carbon emissions.
- **Transportation Analysis:** Evaluate estimated emissions associated with transportation activities.
- **Electricity Consumption Analysis:** Include electricity usage in carbon footprint calculations.
- **Lifestyle-Based Inputs:** Consider relevant daily and household activities.
- **Emission Source Ranking:** Identify and rank the largest estimated contributors.
- **Category-Wise Breakdown:** Organize estimated emissions into understandable categories.
- **Visual Results:** Present environmental impact through clear summaries and visualizations, where implemented.
- **Instant Calculations:** Perform calculations directly in the browser.
- **Privacy-Friendly:** No external API keys or database required.
- **Lightweight Architecture:** Built using HTML, CSS, and JavaScript.
- **Automated Testing:** Includes unit tests for core calculation logic.
- **Easy Deployment:** Host the application free using GitHub Pages.

## How It Works

CarbonLens follows a simple environmental assessment workflow.

1. **Enter Lifestyle Information:** Provide relevant information about transportation, energy consumption, and other supported activities.
2. **Calculate Emissions:** The application processes the supplied information using its built-in calculation logic.
3. **Estimate Annual Impact:** Generate an estimated annual carbon footprint.
4. **Rank Emission Sources:** Identify the categories contributing most to the estimated footprint.
5. **Explore Improvements:** Use the results to understand where potential emission reductions may be possible.

## Carbon Footprint Analysis

CarbonLens organizes estimated emissions into categories to make the results easier to understand.

Depending on the inputs supported by the application, categories may include:

- Transportation.
- Electricity consumption.
- Household energy usage.
- Air travel.
- Other lifestyle-related activities.

### Understanding the Results

The application can help users explore:

- Total estimated annual emissions.
- Emissions by individual category.
- Largest contributing emission sources.
- Relative contribution of different activities.
- Potential areas for reducing environmental impact.

Emission estimates depend on the accuracy of user inputs and the emission factors used by the application.

**Important:** CarbonLens provides approximate educational estimates. It is not a certified carbon audit or an official environmental assessment tool.

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive interface |
| JavaScript | Carbon calculation logic |
| Node.js | Running automated tests |
| npm | Test command execution |
| GitHub Pages | Free static hosting |

## Project Architecture

CarbonLens follows a modular architecture that separates calculation logic from user-interface functionality.

```text
carbonlens/
│
├── index.html       # Main application interface
├── style.css        # Application styling
├── core.js          # Carbon footprint calculation logic
├── app.js           # User interface interactions
├── core.test.js     # Unit tests for core logic
├── package.json     # Project metadata and test scripts
├── LICENSE          # MIT License
└── README.md        # Project documentation
```

### Core Components

**1. index.html**

Provides the structure of the CarbonLens application and its user-facing interface.

**2. style.css**

Controls the application's appearance, typography, layout, and responsive styling.

**3. core.js**

Contains the main carbon footprint estimation and calculation logic.

This module is designed to operate independently in both browser and Node.js environments.

**4. app.js**

Handles user interactions, lifestyle inputs, calculation triggers, category rankings, and displaying results.

**5. core.test.js**

Contains automated unit tests to verify the correctness of the core carbon calculation logic.

## Getting Started

CarbonLens does not require a complicated installation process.

### Requirements

- A modern web browser.
- Node.js 20 or newer (only for running automated tests).
- Git (optional).

### Run Locally

1. Download or clone the repository.
2. Open the project folder.
3. Locate `index.html`.
4. Open the file in your browser.

No backend server, API configuration, database connection, or build process is required.

### Clone the Repository

```bash
git clone https://github.com/manikanta-67/carbonlens.git
```

```bash
cd carbonlens
```

Open `index.html` in your browser.

## Running Tests

CarbonLens includes automated tests for its core calculation logic.

Ensure Node.js 20 or newer is installed.

Run:

```bash
npm test
```

The test suite helps verify the calculation behavior independently of the user interface.

## Deployment with GitHub Pages

CarbonLens can be hosted free using GitHub Pages.

### Deployment Instructions

1. Open the repository on GitHub.
2. Navigate to **Settings**.
3. Select **Pages**.
4. Under Build and deployment, choose **Deploy from a branch**.
5. Select the `main` branch.
6. Select the `/ (root)` folder.
7. Click **Save**.

GitHub Pages will publish the application as a static website.

No backend hosting or server configuration is required.

## Privacy & Security

CarbonLens is designed to operate without backend infrastructure.

- No API keys are required.
- No database is required.
- No account registration is necessary.
- No external carbon calculation API is required.
- Calculations are performed locally in the browser.

Users should avoid entering sensitive personal information when using the application on shared devices.

## Design Philosophy

CarbonLens is built around three principles.

**Environmental Awareness**

Help users understand how everyday activities contribute to estimated carbon emissions.

**Transparency**

Present emission estimates and contributing categories in a clear and understandable format.

**Sustainability**

Encourage informed lifestyle decisions through accessible environmental information.

## Potential Future Improvements

Possible future enhancements include:

- Interactive emissions comparison charts.
- Monthly carbon footprint tracking.
- More detailed transportation categories.
- Household energy analysis.
- Customizable emission factors.
- Downloadable carbon footprint reports.
- Year-over-year comparison.
- Personalized emission reduction suggestions.
- Additional environmental awareness resources.

These are potential improvements and are not necessarily implemented in the current version.

## Contributing

Bug reports, documentation improvements, feature suggestions, and code contributions are welcome.

If you would like to contribute:

1. Fork the repository.
2. Create a new feature branch.
3. Make your changes.
4. Run the available tests.
5. Submit a pull request explaining your contribution.

Please maintain the existing lightweight architecture and avoid unnecessary dependencies.

## License

CarbonLens is distributed under the **MIT License**.

You are free to use, modify, distribute, and build upon this project according to the terms of the license.

See the `LICENSE` file for complete details.

---

## Project Information

| Property | Details |
|---|---|
| Project Name | CarbonLens |
| Category | Environment / Sustainability |
| Architecture | Client-side application |
| Frontend | HTML5, CSS3, JavaScript |
| Core Logic | JavaScript |
| Testing | Node.js |
| Database | Not required |
| External APIs | Not required |
| Build Process | Not required |
| Hosting | GitHub Pages |
| License | MIT |

---

### Measure your impact. Understand your footprint. Build a more sustainable future.

**Developed by Koomal Kumar**

**HEILOS.TECH**

*Engineering Tomorrow.*
