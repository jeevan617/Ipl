#!/usr/bin/env python3
# Required Python Version: 3.12

from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import numpy as np
import tensorflow as tf
import pickle
import os
import database  # Import the database module
import json

app = Flask(__name__)
CORS(app) # Enable CORS for frontend integration

# Load Model and Preprocessor
MODEL_DIR = os.path.join(os.path.dirname(__file__), 'models')
MODEL_PATH = os.path.join(MODEL_DIR, 'ipl_score_ann.h5')
PREPROCESSOR_PATH = os.path.join(MODEL_DIR, 'preprocessor.pkl')

print("Loading model and preprocessor...")

try:
    model = tf.keras.models.load_model(MODEL_PATH)
    with open(PREPROCESSOR_PATH, 'rb') as f:
        preprocessor = pickle.load(f)
    print("Model loaded successfully.")
except Exception as e:
    print(f"Error loading model: {e}")
    model = None
    preprocessor = None

@app.route('/predict', methods=['POST'])
def predict():
    if not model or not preprocessor:
        return jsonify({'error': 'Model not loaded. Train the model first.'}), 500

    try:
        data = request.json
        
        # Expected keys: batting_team, bowling_team, venue, runs, wickets, overs, runs_last_5, wickets_last_5
        
        # Create DataFrame from input
        input_data = {
            'batting_team': [data['batting_team']],
            'bowling_team': [data['bowling_team']],
            'venue': [data['venue']],
            'runs': [float(data['runs'])],
            'wickets': [int(data['wickets'])],
            'overs': [float(data['overs'])],
            'runs_last_5': [float(data['runs_last_5'])],
            'wickets_last_5': [int(data['wickets_last_5'])]
        }
        
        input_df = pd.DataFrame(input_data)
        
        # Calculate derived features
        # Avoid division by zero for CRR
        input_df['crr'] = input_df.apply(lambda x: x['runs'] / x['overs'] if x['overs'] > 0 else 0, axis=1)
        input_df['wickets_left'] = 10 - input_df['wickets']
        
        # Preprocess
        input_scaled = preprocessor.transform(input_df)
        
        # Predict
        prediction = model.predict(input_scaled)
        predicted_score = int(np.round(prediction[0][0]))
        
        print(f"DEBUG: Raw Prediction: {prediction[0][0]}")
        print(f"DEBUG: Processed Prediction: {predicted_score}")
        print(f"DEBUG: Current Score: {int(data['runs'])}")
        
        # Logical Guard: Final score cannot be less than current score
        current_score = int(data['runs'])
        final_score = max(predicted_score, current_score)
        
        # Save to history if user_id is provided
        user_id = data.get('user_id')
        if user_id:
            # Store key match details directly
            match_details = json.dumps({
                'batting_team': data['batting_team'],
                'bowling_team': data['bowling_team'],
                'venue': data['venue'],
                'date': data.get('date', 'N/A') # If date is passed
            })
            database.save_prediction(user_id, match_details, final_score)

        return jsonify({'prediction': final_score})
    
    except Exception as e:
        print(f"Prediction Error: {e}")
        return jsonify({'error': str(e)}), 400

@app.route('/register', methods=['POST'])
def register():
    data = request.json
    name = data.get('name')
    email = data.get('email')
    password = data.get('password')
    
    if not name or not email or not password:
        return jsonify({'error': 'Missing required fields'}), 400
        
    if database.create_user(name, email, password):
        return jsonify({'message': 'User registered successfully'}), 201
    else:
        return jsonify({'error': 'User already exists or error occurred'}), 409

@app.route('/login', methods=['POST'])
def login():
    data = request.json
    email = data.get('email')
    password = data.get('password')
    
    if not email or not password:
        return jsonify({'error': 'Missing credentials'}), 400
        
    user = database.verify_user(email, password)
    if user:
        return jsonify({'message': 'Login successful', 'user': user}), 200
    else:
        return jsonify({'error': 'Invalid credentials'}), 401

@app.route('/history/<int:user_id>', methods=['GET'])
def get_history(user_id):
    history = database.get_user_predictions(user_id)
    # Parse match_details back to JSON object for the frontend
    for item in history:
        try:
            item['match_details'] = json.loads(item['match_details'])
        except:
            pass
    return jsonify({'history': history})

if __name__ == '__main__':
    app.run(debug=True, port=8000)
