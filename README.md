<div align="center">

# ArthSaarthi AI

### Your finances, made easier to understand.

**A hybrid AI-powered financial assistant for budgeting, spending insights, expense forecasting, and more informed financial planning.**

![Python](https://img.shields.io/badge/Python-Data%20%26%20AI-3776AB?style=flat-square&logo=python&logoColor=white)
![React](https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-4169E1?style=flat-square&logo=postgresql&logoColor=white)
![Status](https://img.shields.io/badge/Project-AI%20%2B%20FinTech-2B6A59?style=flat-square)

**Financial intelligence • Predictive analytics • Conversational AI • Interactive dashboards**

</div>

---

## Overview

**ArthSaarthi AI** brings personal financial insights into a unified, approachable experience. It combines financial-data analysis, machine learning, and conversational AI concepts to help users understand spending patterns, plan budgets, monitor savings, and explore future financial scenarios.

The project connects an interactive user experience with a Python-based financial analytics/AI layer. Its goal is to make complex financial information easier to interpret, rather than presenting raw transactions and figures without context.

> **Project focus:** Accessible financial decision support through analytics, visualization, predictions, and natural-language interaction.

## The problem

Managing personal finances often requires switching between transaction histories, spreadsheets, budget trackers, and financial calculators. Even when the numbers are available, users still need to answer questions such as:

- Where is most of my money going?
- Which spending categories have changed over time?
- How can I compare spending with my budget?
- What might my future expenses look like?
- How can financial information be explained in simpler language?

ArthSaarthi AI is designed to bring these tasks together in one assistant-oriented product.

## Core capabilities

| Capability | What it helps with |
|---|---|
| **Budgeting insights** | Review budgets and track spending against financial priorities. |
| **Expense and spending analytics** | Explore expenditure trends and understand category-level patterns. |
| **Expense forecasting** | Use predictive analytics to estimate possible future expenses. |
| **Savings guidance** | Support goal-oriented savings planning and financial awareness. |
| **Conversational financial assistance** | Ask natural-language questions and receive easier-to-follow explanations. |
| **Interactive visualization** | Present important figures and trends in a readable dashboard interface. |
| **Personalized recommendations** | Translate available financial patterns into context-sensitive suggestions. |

These describe the project's functional areas. The exact behavior of a particular feature depends on the frontend and backend components included in the deployed version.

## How it works

```mermaid
flowchart TD
    A[User financial inputs] --> B[Financial data processing]
    B --> C[Spending and budgeting analytics]
    B --> D[Predictive ML layer]
    C --> E[Personalized financial insights]
    D --> E
    E --> F[Interactive dashboard]
    E --> G[Conversational AI interface]
    G --> H[Readable financial explanations]
```

**Pipeline explanation:** Financial information is organized and analyzed. Spending statistics and predictive outputs can then support dashboard visualizations and natural-language explanations. The conversational interface makes analytical results easier to explore; it should not replace reliable numerical calculations or professional financial advice.

## Technology stack

### Frontend — verified from `package.json`

| Technology | Role |
|---|---|
| **React 19** | Component-based interface |
| **JavaScript / JSX** | Frontend functionality |
| **Vite 7** | Development server and frontend build |
| **Tailwind CSS 3** | Responsive styling |
| **React Router DOM** | Navigation and routes |
| **Recharts** | Charts and data visualizations |
| **Framer Motion** | Transitions and interface animations |
| **Lucide React** | Iconography |
| **React CountUp / Type Animation** | Animated numerical and text elements |

### Financial intelligence / backend

- **Python** — financial processing and AI-oriented logic.
- **Machine learning** — expense forecasting and predictive analysis.
- **NLP / LLM techniques** — conversational financial explanations.
- **PostgreSQL, SQLAlchemy, psycopg2, and Alembic** — database and migration technologies identified in the project materials.
- **Docker Compose** — included in the backend/infrastructure configuration described in the project materials.

> **Implementation note:** The exact trained model, LLM provider, API endpoint names, and backend launch entry point are intentionally not specified here because they have not been independently verified against the complete current repository. This avoids publishing commands or integrations that may not match your code.

## Getting started

### Requirements

- **Node.js** and npm for the React frontend
- **Python** and the dependencies in your backend requirements file, if you are running the Python services
- **PostgreSQL** if required by your backend configuration

### 1. Install frontend dependencies

From the directory containing `package.json`:

```bash
npm install
```

### 2. Start the frontend

```bash
npm run dev
```

Open the localhost address printed by Vite (typically `http://localhost:5173`).

### 3. Additional frontend commands

```bash
npm run build      # Create a production frontend build
npm run preview    # Preview the production build locally
npm run lint       # Run ESLint
```

### 4. Connect the Python backend (when applicable)

Use the backend configuration and entry-point command provided in the repository's Python service directory. Install its dependencies into a Python virtual environment and configure the database/environment variables before launching. Avoid committing secret API keys or database passwords.

**Note:** The frontend can start independently, but any live AI, prediction, or database functionality may require its corresponding backend services to be running.

## Example user journey

1. **Explore finances:** Open the dashboard to inspect relevant financial summaries.
2. **Understand spending:** Review category-level insights and changes over time.
3. **Look ahead:** Examine forecasted expense trends where prediction features are configured.
4. **Ask a question:** Use the conversational assistant to understand the available financial information.
5. **Plan next steps:** Apply the insights to budgeting and savings goals.

## Design principles

**Clarity first.** Financial analytics should be understandable to someone without a finance background.

**Explainable outputs.** Users should be able to distinguish historical data, predicted values, and AI-generated suggestions.

**Human control.** Recommendations support decision-making; they should not silently execute financial transactions.

**Privacy awareness.** Real financial information and credentials should be handled securely and must not be committed to a public repository.

## Limitations and scope

- Forecasts are estimates, not guarantees of future spending.
- AI-generated financial explanations may be incomplete or inaccurate.
- Results depend on data quality and the services actually configured in the deployed version.
- No specific forecast accuracy, benchmark result, live bank integration, or automated trading capability is claimed without supporting evaluation/code.
- Financial insights are intended for information and education, not personalized regulated investment advice.

## Future improvements

- More transparent forecast evaluation and uncertainty visualization.
- Better explanation of the factors behind spending recommendations.
- Stronger privacy and access controls for sensitive user data.
- More accessible financial education and multilingual support.
- Automated tests for calculations, API responses, and AI-grounded explanations.

## Project author

**Manasvi Soni**  
B.Tech Computer Science Engineering — Data Science  
UPES, Dehradun

[GitHub](https://github.com/manasviisonii) · [LinkedIn](https://www.linkedin.com/in/manasvi-soni-272200290/)

---

<div align="center">

*ArthSaarthi AI — turning financial data into understandable insights.*

</div>
