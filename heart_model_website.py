import streamlit as st
import numpy as np
import joblib
import pandas as pd
import requests
from pytorch_tabnet.tab_model import TabNetClassifier

# ---------------- PAGE CONFIG ----------------
st.set_page_config(page_title="Heart Disease Stage Predictor", layout="centered")

st.title("❤️ Heart Disease Stage Prediction System")
st.write("Live medical sensor integrated system")

# ---------------- LOAD MODEL ----------------
@st.cache_resource
def load_model():
    clf = TabNetClassifier()
    clf.load_model("heart_patient_model.zip")
    return clf

@st.cache_resource
def load_features():
    return joblib.load("feature_columns.pkl")

clf = load_model()
feature_columns = load_features()

# ---------------- STAGE LABELS ----------------
stage_meaning = {
    0: "No Heart Disease",
    1: "Stage 1 - Mild",
    2: "Stage 2 - Moderate",
    3: "Stage 3 - Severe",
    4: "Stage 4 - Critical"
}

# ---------------- DEFAULT SENSOR DATA ----------------
sensor_data = {
    "bpm": None,
    "spo2": None,
    "temp": None
}

# ---------------- LIVE SENSOR SECTION ----------------
st.markdown("## 📡 Live Sensor Data")

try:
    response = requests.get("http://127.0.0.1:5000/get_data", timeout=2)
    sensor_data = response.json()

    if sensor_data.get("bpm") is not None:
        st.success("✅ ESP32 Connected")

        col1, col2, col3 = st.columns(3)
        col1.metric("❤️ BPM", sensor_data["bpm"])
        col2.metric("🫁 SpO2", sensor_data["spo2"])
        col3.metric("🌡 Temp (°C)", round(sensor_data["temp"], 2))

    else:
        st.warning("⚠ Waiting for sensor data...")

except:
    st.error("❌ Backend not running")

# ---------------- INPUT SECTION ----------------
st.markdown("## 📝 Patient Parameters")

inputs = []

for feature in feature_columns:

    if feature.lower() == "bpm":
        value = st.number_input(feature, value=float(sensor_data["bpm"]) if sensor_data["bpm"] else 0.0)

    elif feature.lower() == "spo2":
        value = st.number_input(feature, value=float(sensor_data["spo2"]) if sensor_data["spo2"] else 0.0)

    elif feature.lower() == "temp":
        value = st.number_input(feature, value=float(sensor_data["temp"]) if sensor_data["temp"] else 0.0)

    else:
        value = st.number_input(feature, value=0.0)

    inputs.append(value)

# ---------------- PREDICT BUTTON ----------------
if st.button("Predict Stage"):

    input_array = np.array(inputs).reshape(1, -1)

    prediction = clf.predict(input_array)[0]
    probability = clf.predict_proba(input_array)[0]

    st.markdown("---")
    st.subheader("🧠 Prediction Result")

    st.info(f"Predicted Stage: {prediction}")
    st.write(f"Condition: {stage_meaning.get(prediction)}")

    prob_df = pd.DataFrame({
        "Stage": [f"Stage {i}" for i in range(len(probability))],
        "Probability": probability
    })

    st.markdown("### Probability Distribution")
    st.dataframe(prob_df)
    st.bar_chart(prob_df.set_index("Stage"))
