
#!/usr/bin/env python3
# Required Python Version: 3.12

import pandas as pd
import numpy as np
import pickle
import os
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.compose import ColumnTransformer

# Data Paths
DATA_PATH = os.path.join(os.path.dirname(__file__), 'data', 'ball_by_ball_ipl.csv')
MODEL_PATH = os.path.join(os.path.dirname(__file__), 'models')
os.makedirs(MODEL_PATH, exist_ok=True)

# Consistent Teams (Current Active IPL Teams)
CONSISTENT_TEAMS = [
    'Chennai Super Kings', 'Delhi Capitals', 'Punjab Kings', 
    'Kolkata Knight Riders', 'Mumbai Indians', 'Rajasthan Royals', 
    'Royal Challengers Bangalore', 'Sunrisers Hyderabad',
    'Lucknow Super Giants', 'Gujarat Titans'
]

# Team Mapping (Handling Name Changes)
TEAM_MAPPING = {
    'Delhi Daredevils': 'Delhi Capitals',
    'Kings XI Punjab': 'Punjab Kings',
    'Deccan Chargers': 'Sunrisers Hyderabad', # Technically different, but for data continuity
    'Gujarat Lions': 'Gujarat Titans', # Approx
    'Rising Pune Supergiant': 'Chennai Super Kings', # Approx/Merge or Drop
    'Rising Pune Supergiants': 'Chennai Super Kings',
    'Pune Warriors': 'Rising Pune Supergiant' # Drop?
}

def load_and_process_data():
    print("Loading data...")
    df = pd.read_csv(DATA_PATH)
    
    # 1. Feature Selection & Renaming
    # Columns: ['Match ID', 'Date', 'Venue', 'Bat First', 'Bat Second', 'Innings', 
    #           'Over', 'Ball', 'Innings Runs', 'Innings Wickets', 'Runs From Ball', 'Wicket']
    
    df = df[['Match ID', 'Venue', 'Bat First', 'Bat Second', 'Innings', 'Over', 'Ball', 
             'Innings Runs', 'Innings Wickets', 'Runs From Ball', 'Wicket']]
    
    # Map teams to current names
    df['Bat First'] = df['Bat First'].replace(TEAM_MAPPING)
    df['Bat Second'] = df['Bat Second'].replace(TEAM_MAPPING)
    
    # Filter for Consistent Teams
    print("Filtering teams...")
    df = df[df['Bat First'].isin(CONSISTENT_TEAMS)]
    df = df[df['Bat Second'].isin(CONSISTENT_TEAMS)]
    
    # Determine Batting and Bowling Team based on Innings
    # Innings 1: Bat First matches Batting Team
    # Innings 2: Bat Second matches Batting Team
    
    df['batting_team'] = np.where(df['Innings'] == 1, df['Bat First'], df['Bat Second'])
    df['bowling_team'] = np.where(df['Innings'] == 1, df['Bat Second'], df['Bat First'])
    
    # Filter Venues? (Keep top 15+ or just let OneHot handle it)
    # For simplicity, we keep all, but maybe threshold rare ones manually if issues arise.
    
    # 2. Feature Engineering
    
    # Create 'total_score' (Target)
    print("Calculating target variable...")
    total_scores = df.groupby(['Match ID', 'Innings'])['Innings Runs'].max().reset_index()
    total_scores.rename(columns={'Innings Runs': 'total_score'}, inplace=True)
    df = df.merge(total_scores, on=['Match ID', 'Innings'])
    
    # Create 'runs_last_5' and 'wickets_last_5'
    # Sort by Match, Innings, Over, Ball
    df.sort_values(['Match ID', 'Innings', 'Over', 'Ball'], inplace=True)
    df.reset_index(drop=True, inplace=True) # Ensure clean index for assignment
    
    # Rolling window sum (Last 30 balls ~ 5 overs)
    print("Computing last 5 overs stats...")
    
    # Group by Match+Innings to ensure rolling doesn't spill over
    # roll objects will have MultiIndex: (Match ID, Innings, Original_Index)
    roll_runs = df.groupby(['Match ID', 'Innings'])['Runs From Ball'].rolling(window=30).sum()
    roll_wickets = df.groupby(['Match ID', 'Innings'])['Wicket'].rolling(window=30).sum()
    
    # Reset index levels 0 and 1 (Group keys) to match df's auto-increment index
    df['runs_last_5'] = roll_runs.reset_index(level=[0,1], drop=True)
    df['wickets_last_5'] = roll_wickets.reset_index(level=[0,1], drop=True)
    
    # Fill NAs (first 5 overs) with 0 or cumulative? 
    # Usually rolling sum will be NaN for first 29 balls.
    # We can fill with cumulative sum as a proxy or just 0.
    # Or cleaner: Since predictors for score often need ~5 overs played, we can drop rows where Overs < 5.
    df.dropna(inplace=True)
    
    # Data columns for Training
    # X: [batting_team, bowling_team, venue, runs, wickets, overs, runs_last_5, wickets_last_5]
    # y: [total_score]
    
    # Convert 'Over' & 'Ball' to 'overs_completed' float (e.g. 5.3)
    # 'Over' is usually 1-20 in datasets or 0-19. Let's check sample.
    # From Step 133: "RD Gaikwad... Over=1 is first?"
    # Sample Row: Over 1, Ball 1.
    # So Over 1.1 means 0.1 actual overs done? Or 1.1?
    # Standard notation: 5.3 means 5 overs and 3 balls have happened.
    # Dataset 'Over' column usually starts at 1? If so, (Over-1) is full overs completed.
    # Let's assume Over is 1-indexed.
    
    df['overs'] = (df['Over'] - 1) + (df['Ball'] - 1) / 6.0
    
    # Rename for consistency with frontend
    df.rename(columns={
        'Venue': 'venue',
        'Innings Runs': 'runs',
        'Innings Wickets': 'wickets'
    }, inplace=True)
    
    df['crr'] = df['runs'] / df['overs']
    df['wickets_left'] = 10 - df['wickets']
    
    final_df = df[['batting_team', 'bowling_team', 'venue', 'runs', 'wickets', 'overs', 'runs_last_5', 'wickets_last_5', 'crr', 'wickets_left', 'total_score']]
    
    return final_df

def prepare_data():
    df = load_and_process_data()
    print(f"Data processed. Shape: {df.shape}")
    
    X = df.drop(columns=['total_score'])
    y = df['total_score']
    
    # Split
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    # Preprocessing Pipelines
    # Categorical: batting_team, bowling_team, venue
    # Numerical: runs, wickets, overs, runs_last_5, wickets_last_5, crr, wickets_left
    
    cat_features = ['batting_team', 'bowling_team', 'venue']
    num_features = ['runs', 'wickets', 'overs', 'runs_last_5', 'wickets_last_5', 'crr', 'wickets_left']
    
    preprocessor = ColumnTransformer(
        transformers=[
            ('cat', OneHotEncoder(sparse_output=False, handle_unknown='ignore'), cat_features),
            ('num', StandardScaler(), num_features)
        ]
    )
    
    print("Fitting preprocessor...")
    X_train_scaled = preprocessor.fit_transform(X_train)
    X_test_scaled = preprocessor.transform(X_test)
    
    # Save Preprocessor
    with open(os.path.join(MODEL_PATH, 'preprocessor.pkl'), 'wb') as f:
        pickle.dump(preprocessor, f)
        
    print("Preprocessor saved.")
    
    return X_train_scaled, X_test_scaled, y_train, y_test

if __name__ == "__main__":
    prepare_data()
