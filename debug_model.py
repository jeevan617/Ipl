import pandas as pd
import numpy as np
import tensorflow as tf
import pickle
import os

MODEL_PATH = 'backend/models/ipl_score_ann.h5'
PREPROCESSOR_PATH = 'backend/models/preprocessor.pkl'

def test_model():
    if not os.path.exists(MODEL_PATH):
        print("Model file not found.")
        return

    model = tf.keras.models.load_model(MODEL_PATH)
    with open(PREPROCESSOR_PATH, 'rb') as f:
        preprocessor = pickle.load(f)

    data = {
        'batting_team': 'Royal Challengers Bangalore',
        'bowling_team': 'Chennai Super Kings',
        'venue': 'M Chinnaswamy Stadium',
        'runs': 150.0,
        'wickets': 3,
        'overs': 15.0,
        'runs_last_5': 34.0,
        'wickets_last_5': 2
    }

    input_df = pd.DataFrame([data])
    
    # Derived features
    input_df['crr'] = input_df['runs'] / input_df['overs']
    input_df['wickets_left'] = 10 - input_df['wickets']
    
    print("Input Data:")
    print(input_df)

    try:
        input_scaled = preprocessor.transform(input_df)
        print("\nScaled Input (First 5 features):")
        print(input_scaled[0][:5])
        
        prediction = model.predict(input_scaled)
        print(f"\nRaw Prediction: {prediction[0][0]}")
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    test_model()
