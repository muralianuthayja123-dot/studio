
# Guardian Sense - Vitals Guard

Guardian Sense is a Next.js-based healthcare platform for real-time vital sign monitoring and AI-driven risk assessment.

## AI Models & Software Architecture

The platform leverages Google's state-of-the-art Generative AI models via **Genkit** to provide clinical-grade insights:

### 1. Gemini 2.5 Flash (The Reasoning Engine)
*   **Purpose**: Acts as the primary "brain" of the system.
*   **Explanation**: It processes raw sensor data (Body Temperature, Blood Pressure, and SpO2) and compares it against medical baselines. It determines if a patient is at risk and generates structured clinical reasoning for healthcare providers.

### 2. Gemini 2.5 Flash TTS (The Reassuring Voice)
*   **Purpose**: Provides an accessible "voice" for health reports.
*   **Explanation**: It takes the complex clinical analysis produced by the reasoning engine and converts it into a calm, human-like audio summary. This ensures that patients, regardless of technical or medical literacy, can understand their health status.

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

### 3. Run the Python ML Training Script
If you want to train the local TabNet model for heart patient classification:
1. Install dependencies:
   ```bash
   pip install numpy torch pytorch-tabnet scikit-learn pandas joblib
   ```
2. Ensure `cleaned_patient_data_final.csv` is present in the root directory.
3. Run the script:
   ```bash
   python3 "heart_model y.py"
   ```

## Features
- **Real-time Vitals**: Live updates for Temperature, SpO2, Blood Pressure, and Heart Rate.
- **AI Risk Assessment**: Gemini-powered evaluation of physiological data.
- **AI Voice Summaries**: Listen to your health report with natural language speech synthesis.
- **Historical Trends**: Visualization of biometric stability over time using ShadCN Charts.
- **Interactive Modals**: Dedicated views for logs, clinical reports, and configuration settings.
