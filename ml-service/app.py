from flask import Flask, request, jsonify
import joblib
import numpy as np

app = Flask(__name__)

cgpa_model = joblib.load("cgpa_model.pkl")
stress_model = joblib.load("stress_model.pkl")
backlog_model = joblib.load("backlog_model.pkl")

@app.route("/predict", methods=["POST"])
def predict():
    data = request.json

    features = np.array([[
        data['study_hours'],
        data['sleep_hours'],
        data['screen_time'],
        data['attendance']
    ]])

    cgpa = cgpa_model.predict(features)[0]
    stress = stress_model.predict(features)[0]
    backlog = backlog_model.predict(features)[0]

    return jsonify({
        "predicted_cgpa": float(cgpa),
        "stress_level": int(stress),
        "backlog_risk": int(backlog)
    })

if __name__ == "__main__":
    app.run(port=5000)