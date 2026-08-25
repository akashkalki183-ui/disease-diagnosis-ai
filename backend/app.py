from flask import Flask, request, jsonify
from flask_cors import CORS

from predictor import predict_disease

app = Flask(__name__)
CORS(app)


@app.route("/")
def home():
    return "Disease Diagnosis API is running!"

@app.route("/symptoms", methods=["GET"])
def get_symptoms():
    from predictor import symptoms

    return jsonify({
        "symptoms": symptoms
    })

@app.route("/predict", methods=["POST"])
def predict():

    data = request.get_json()

    selected_symptoms = data.get("symptoms", [])

    if not selected_symptoms:
        return jsonify({
            "error": "Please provide at least one symptom."
        }), 400

    disease = predict_disease(selected_symptoms)

    return jsonify({
        "symptoms": selected_symptoms,
        "predicted_disease": disease
    })


if __name__ == "__main__":
    app.run(debug=True)