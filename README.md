# IPL Score Prediction System

This project is a Deep Learning based application that predicts the final score of an IPL match using an Artificial Neural Network (ANN).

## Features

-   **Deep Learning Model**: Uses a trained ANN to predict scores.
-   **Interactive Frontend**: Built with React, Vite, and Tailwind CSS.
-   **User Authentication**: Secure Login and Signup using SQLite.
-   **Protected Routes**: Prediction feature is restricted to logged-in users.
-   **Full Page Dashboard**: Modern, responsive layout for score prediction.

## Tech Stack

-   **Backend**: Python, Flask, TensorFlow, SQLite
-   **Frontend**: React, React Router, Tailwind CSS, Vite

## Installation

### Prerequisites

-   Python 3.12+
-   Node.js & npm

### Backend Setup

1.  Navigate to the backend directory:
    ```bash
    cd backend
    ```
2.  Install dependencies:
    ```bash
    pip install -r requirements.txt
    ```
3.  Train the model (if not already trained):
    ```bash
    python train_model.py
    ```
4.  Run the Flask server:
    ```bash
    python app.py
    ```
    The server will start on `http://localhost:8000`.

### Frontend Setup

1.  Navigate to the frontend directory:
    ```bash
    cd frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```
    The app will open at `http://localhost:5173`.

## Usage

1.  Open the application in your browser.
2.  **Sign Up** for a new account or **Login** if you already have one.
3.  Navigate to the **Predict** page.
4.  Select Batting Team, Bowling Team, Venue, and enter current match stats.
5.  Click "Predict Score" to get the AI-predicted final score.

## Project Structure

-   `backend/`: Flask application, Database, and Model training scripts.
-   `frontend/`: React application source code.
    -   `src/components/`: Reusable UI components.
    -   `src/pages/`: Application pages (Home, Login, Predict, etc.).
    -   `src/context/`: State management (Auth).

## License

MIT
