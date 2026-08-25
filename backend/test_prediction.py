import joblib
import pandas as pd

# Load saved model and information
model = joblib.load("models/disease_model.pkl")
symptoms = joblib.load("models/symptoms.pkl")

# Create empty input
input_data = pd.DataFrame(0, index=[0], columns=symptoms)

# Test symptoms
test_symptoms = [
    "itching",
    "skin_rash"
]

# Activate selected symptoms
for symptom in test_symptoms:
    if symptom in input_data.columns:
        input_data.loc[0, symptom] = 1

# Predict disease
prediction = model.predict(input_data)

test_cases = [
    ["itching", "skin_rash"],
    ["vomiting", "stomach_pain"],
    ["cough", "high_fever"],
    ["headache", "nausea"],
]

for test_symptoms in test_cases:

    input_data = pd.DataFrame(0, index=[0], columns=symptoms)

    for symptom in test_symptoms:
        if symptom in input_data.columns:
            input_data.loc[0, symptom] = 1

    prediction = model.predict(input_data)

    print("----------------------------")
    print("Symptoms:", test_symptoms)
    print("Predicted disease:", prediction[0])

print("Selected symptoms:", test_symptoms)
print("Predicted disease:", prediction[0])