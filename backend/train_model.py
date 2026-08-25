import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score

# Load processed dataset
df = pd.read_csv("data/unique_disease_dataset.csv")

# Separate input and output
X = df.drop("Disease", axis=1)
y = df["Disease"]

# Split dataset
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    random_state=42,
    stratify=y
)

print("Training Random Forest model...")

# Create Random Forest model
model = RandomForestClassifier(
    n_estimators=100,
    random_state=42
)

# Train model
model.fit(X_train, y_train)

# Predict test data
y_pred = model.predict(X_test)

# Calculate accuracy
accuracy = accuracy_score(y_test, y_pred)

print("STEP 8 COMPLETED!")
print("Random Forest Accuracy:", accuracy)
print("Accuracy Percentage:", accuracy * 100)

import joblib

joblib.dump(model, "models/disease_model.pkl")
joblib.dump(list(X.columns), "models/symptoms.pkl")
joblib.dump(list(model.classes_), "models/diseases.pkl")

print("Model saved successfully!")