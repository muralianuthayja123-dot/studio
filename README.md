
# Guardian Sense - Vitals Guard

Guardian Sense is a Next.js-based healthcare platform for real-time vital sign monitoring and AI-driven risk assessment.

## How to Run the Code

### 1. Start the Web Application
To launch the clinical dashboard and frontend:
```bash
npm run dev
```
The app will be available at `http://localhost:9005`.

### 2. Start the AI Developer UI
To test and debug the Genkit AI flows (Risk Assessment and Recommendations):
```bash
npm run genkit:dev
```
This opens the Genkit developer interface (typically at `http://localhost:4000`) where you can trigger flows with custom input data.

## Features
- **Real-time Vitals**: Live updates for Temperature, SpO2, and Blood Pressure.
- **AI Risk Assessment**: Gemini-powered evaluation of physiological data.
- **Historical Trends**: Visualization of biometric stability over time using ShadCN Charts.
- **Interactive Modals**: Dedicated views for logs, clinical reports, and configuration settings.
- **Secure Architecture**: Designed with modern healthcare privacy standards in mind.
