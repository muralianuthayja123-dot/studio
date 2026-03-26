# ==========================================
# 1. Import Libraries
# ==========================================
import numpy as np
import torch

from pytorch_tabnet.tab_model import TabNetClassifier
from sklearn.metrics import accuracy_score, classification_report
from sklearn.model_selection import train_test_split

# ==========================================
# 2. Load Cleaned Dataset
# ==========================================
import pandas as pd

df = pd.read_csv("cleaned_patient_data_final.csv")

# Replace 'Target' with your actual label column
target_column = "status"

X = df.drop(target_column, axis=1).values
y = df[target_column].values

# 3. Train-Test Split

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)


# 4. Define TabNet Model

clf = TabNetClassifier(
    n_d=16,          
    n_a=16,          
    n_steps=5,       
    gamma=1.5,
    lambda_sparse=1e-4,
    optimizer_fn=torch.optim.Adam,
    optimizer_params=dict(lr=2e-2),
    scheduler_params={"step_size":50, "gamma":0.9},
    scheduler_fn=torch.optim.lr_scheduler.StepLR,
    verbose=1
)

# 5. Train Model
clf.fit(
    X_train, y_train,
    eval_set=[(X_test, y_test)],
    eval_name=['test'],
    eval_metric=['accuracy'],
    max_epochs=100,
    patience=20,
    batch_size=256,
    virtual_batch_size=128
)

# ==========================================
# 6. Predictions
# ==========================================
y_pred = clf.predict(X_test)

# ==========================================
# 7. Evaluation
# ==========================================
accuracy = accuracy_score(y_test, y_pred)
print("\nModel Accuracy:", accuracy)

print("\nClassification Report:\n")
print(classification_report(y_test, y_pred))


# Save trained model
clf.save_model("heart_patient_model")

# Save feature column names
feature_columns = df.drop(target_column, axis=1).columns
import joblib
joblib.dump(feature_columns, "feature_columns.pkl")