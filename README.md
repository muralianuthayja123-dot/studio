
# Guardian Sense - Vitals Guard

Guardian Sense is a Next.js-based healthcare platform for real-time vital sign monitoring and AI-driven risk assessment.

## ML Models Used
- **Gemini 2.5 Flash**: Primary model used for high-speed physiological risk assessment, clinical reasoning, and actionable medical recommendations.
- **Gemini 2.5 Flash TTS**: Used to convert complex clinical assessments into clear, empathetic audio summaries for patients.

## How to Run the Code

### 1. Start the Web Application
To launch the clinical dashboard and frontend:
```bash
npm run dev
```
The app will be available at `http://localhost:9005`.

### 2. Start the AI Developer UI
To test and debug the Genkit AI flows (Risk Assessment, Recommendations, and Voice Summaries):
```bash
npm run genkit:dev
```

## Features
- **Real-time Vitals**: Live updates for Temperature, SpO2, and Blood Pressure.
- **AI Risk Assessment**: Gemini-powered evaluation of physiological data.
- **AI Voice Summaries**: Listen to your health report with natural language speech synthesis.
- **Historical Trends**: Visualization of biometric stability over time using ShadCN Charts.
- **Interactive Modals**: Dedicated views for logs, clinical reports, and configuration settings.
