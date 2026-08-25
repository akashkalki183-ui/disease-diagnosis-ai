import joblib
import pandas as pd

# Load saved model
model = joblib.load("models/disease_model.pkl")

# Load symptom list
symptoms = joblib.load("models/symptoms.pkl")


def predict_disease(selected_symptoms):

    # Create empty feature row
    input_data = pd.DataFrame(
        0,
        index=[0],
        columns=symptoms
    )

    # Activate selected symptoms
    for symptom in selected_symptoms:

        symptom = symptom.strip().lower()

        if symptom in input_data.columns:
            input_data.loc[0, symptom] = 1

    # Predict
    prediction = model.predict(input_data)

    return prediction[0]


# Test
if __name__ == "__main__":

    symptoms_to_test = [
        "itching",
        "skin_rash"
    ]

    result = predict_disease(symptoms_to_test)

    print("Selected symptoms:", symptoms_to_test)
    print("Predicted disease:", result)