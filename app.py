from flask import Flask, render_template, request, jsonify
import numpy as np
import pickle

# Initialize Flask to serve templates and static files from standard directories
app = Flask(__name__)

# Load model
import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
model_path = os.path.join(BASE_DIR, "model.pkl")

with open(model_path, "rb") as f:
    model = pickle.load(f)

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/predict', methods=['POST'])
def predict():
    data = request.json

    features = np.array([[
        int(data['Pclass']),
        int(data['Sex']),
        int(data['Embarked']),
        float(data['Age']),
        float(data['Fare']),
        int(data['Fam_type']),
        int(data['Title'])
    ]])

    prediction = model.predict(features)[0]
    probabilities = model.predict_proba(features)[0]
    survival_prob = float(probabilities[1])

    result = "Survived" if prediction == 1 else "Did Not Survive"

    return jsonify({
        'prediction': result,
        'probability': round(survival_prob * 100, 1)
    })

if __name__ == '__main__':
    app.run(debug=True)
