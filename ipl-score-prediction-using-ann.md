# 🏏 IPL Score Prediction System using Artificial Neural Networks (ANN)

## 📌 Project Overview

The **IPL Score Prediction System** is an academic full-stack machine learning project that predicts the **final score of an IPL cricket team** based on current match conditions using a **single Artificial Neural Network (ANN) regression model**.

The system uses **historical IPL datasets from Kaggle**, trains an ANN using **supervised learning**, and exposes predictions via a **Python-based REST API**, which is consumed by a **ReactJS frontend**.  
This project is designed to be **simple, explainable, and ideal for internal academic evaluation**.

---

## 🎯 Project Objectives

- Develop a single ANN model for IPL score prediction  
- Apply supervised learning for regression  
- Perform data preprocessing and feature engineering  
- Build a backend REST API to serve predictions  
- Create a ReactJS-based frontend for user interaction  
- Demonstrate end-to-end ML system integration  

---

## 🧠 Machine Learning Model Details

### Model Type
- **Artificial Neural Network (ANN)**
- Learning Type: **Supervised Learning**
- Prediction Type: **Regression (continuous output)**

> Note: This project uses **only one ANN model**, not multiple models.

### Why ANN?
- Learns non-linear relationships in cricket match data  
- Simple to implement and explain  
- Suitable for academic demonstrations  

---

## 📊 Dataset Information

### Dataset Source (Kaggle)
- IPL Matches Dataset  
- IPL Ball-by-Ball Dataset  

(Use public Kaggle IPL datasets; mention “Public IPL Dataset from Kaggle” in report/viva.)

### Key Features Used
| Feature | Description |
|------|------------|
| Batting Team | Team currently batting |
| Bowling Team | Opponent team |
| Venue | Match location |
| Overs Completed | Overs played so far |
| Current Runs | Runs scored |
| Wickets Lost | Wickets fallen |
| Current Run Rate | Runs per over |

### Target Variable
- **Final Team Score**

---

## 🧩 System Architecture

| Layer | Description |
|-----|------------|
| Frontend | ReactJS user interface |
| API Layer | REST API (JSON) |
| Backend | Python (Flask / FastAPI) |
| ML Model | ANN (TensorFlow / Keras) |
| Dataset | IPL dataset from Kaggle |

---

## 🛠️ Technology Stack

### Frontend (Client Side)
- ReactJS
- Axios (HTTP client)
- Chart.js (optional score visualization)
- Bootstrap / Tailwind CSS

### Backend (Server Side)
- Python
- Flask or FastAPI
- RESTful API

### Machine Learning
- TensorFlow / Keras
- Pandas
- NumPy
- Scikit-learn

---

## 🧱 Project Modules

### 1️⃣ Data Preprocessing Module (Backend)
- Load IPL dataset
- Remove irrelevant columns
- Handle missing values
- Encode categorical features (teams, venue)
- Normalize numerical features
- Split dataset into training and testing sets

---

### 2️⃣ ANN Model Training Module (Backend)
- Design ANN architecture:
  - Input layer (match features)
  - Hidden layers (ReLU activation)
  - Output layer (final score)
- Train model using historical data
- Validate model performance
- Save trained model for prediction

---

### 3️⃣ Backend API Module
- Load trained ANN model
- Accept match data from frontend
- Preprocess input values
- Generate predicted final score
- Return prediction as JSON response

---

### 4️⃣ Frontend Module (ReactJS)
- Input form for match parameters:
  - Batting team
  - Bowling team
  - Venue
  - Overs completed
  - Runs scored
  - Wickets lost
- Submit data to backend API
- Display predicted final score
- Optional chart comparing current vs predicted score

---

## 📁 Recommended Project Structure

TBD


---

## 🔄 Development Workflow

### Phase 1: Requirement Analysis
- Understand IPL scoring patterns
- Identify prediction inputs
- Define ANN-based solution

### Phase 2: Dataset Preparation
- Download IPL dataset from Kaggle
- Analyze and clean data
- Select relevant features

### Phase 3: ANN Model Development
- Design ANN architecture
- Train model using supervised learning
- Evaluate using MAE and MSE
- Save trained model

### Phase 4: Backend API Development
- Build REST API
- Integrate ANN model
- Handle prediction requests
- Return predicted score

### Phase 5: Frontend Development
- Design simple UI
- Connect to backend API
- Display predictions
- Prepare demo-ready interface

---

## 🎓 Academic Demonstration Plan

During internal evaluation:
1. Explain problem statement
2. Describe Kaggle IPL dataset
3. Explain ANN architecture using diagram
4. Show data preprocessing steps
5. Demonstrate frontend prediction
6. Discuss model accuracy and limitations

---

## 📈 Model Evaluation Metrics

- Mean Absolute Error (MAE)
- Mean Squared Error (MSE)
- Training vs validation loss

---

## 🚀 Future Enhancements

- Over-by-over score prediction
- Live IPL score API integration
- Team-specific ANN models
- LSTM-based deep learning model
- Cloud deployment (AWS / GCP)

---