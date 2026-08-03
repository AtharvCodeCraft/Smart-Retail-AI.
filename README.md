# 🛍️ Smart Retail AI

<div align="center">

![Python](https://img.shields.io/badge/Python-3.11-blue?style=for-the-badge&logo=python)
![FastAPI](https://img.shields.io/badge/FastAPI-Backend-009688?style=for-the-badge&logo=fastapi)
![React](https://img.shields.io/badge/React-Vite-61DAFB?style=for-the-badge&logo=react)
![SQLite](https://img.shields.io/badge/SQLite-Database-003B57?style=for-the-badge&logo=sqlite)
![TensorFlow](https://img.shields.io/badge/TensorFlow-AI-FF6F00?style=for-the-badge&logo=tensorflow)
![License](https://img.shields.io/badge/License-MIT-success?style=for-the-badge)

### AI Powered Retail Intelligence Platform

Product Classification • Face Recognition • Sentiment Analysis • AI Chatbot • Analytics Dashboard

</div>

---

# 📖 Overview

**Smart Retail AI** is a full-stack Artificial Intelligence platform that combines multiple AI services into a single modern dashboard.

The platform enables retailers to classify products using Deep Learning, recognize customers through Face Recognition, analyze customer reviews with Sentiment Analysis, interact using an AI Chatbot, and monitor business insights through an Analytics Dashboard.

Designed with **FastAPI**, **React**, **TensorFlow**, and **SQLite**, the project demonstrates how AI can improve retail automation and customer experience.

---

# ✨ Features

## 🧠 AI Product Classification
- Upload product images
- AI-powered classification
- Confidence score
- Prediction history
- Processing time

---

## 😊 Face Recognition
- Register customer faces
- Face recognition using uploaded images
- Secure user-specific face database
- AI matching with confidence

---

## 💬 AI Chatbot
- Intelligent customer assistant
- Natural language responses
- Retail-related queries
- Chat history

---

## 📊 Analytics Dashboard
- Total Predictions
- AI Accuracy
- Registered Faces
- Product Statistics
- Business Insights

---

## ❤️ Sentiment Analysis
- Analyze customer reviews
- Positive / Neutral / Negative prediction
- Confidence score
- AI-generated insights

---

## 🔐 Authentication
- JWT Authentication
- Login & Register
- Protected Routes
- Secure API Access

---

## 📜 History
- Product Prediction History
- Sentiment History
- Face Recognition History
- User-specific records

---

# 🛠️ Tech Stack

## Frontend

- React.js
- Vite
- Tailwind CSS
- Axios
- React Router
- Framer Motion
- Lucide Icons

---

## Backend

- FastAPI
- SQLAlchemy
- SQLite
- JWT Authentication
- Pillow
- Uvicorn

---

## Artificial Intelligence

- TensorFlow
- Keras
- Face Recognition
- Transformers
- Hugging Face

---

# 📂 Project Structure

```
Smart-Retail-AI/

│
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── ai/
│   │   ├── core/
│   │   ├── database/
│   │   ├── models/
│   │   ├── services/
│   │   └── main.py
│   │
│   ├── uploads/
│   ├── requirements.txt
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/
│   │   └── App.jsx
│   │
│   ├── package.json
│   └── .env
│
└── README.md
```

---

# 🚀 Installation

## Clone Repository

```bash
git clone https://github.com/yourusername/Smart-Retail-AI.git

cd Smart-Retail-AI
```

---

# ⚙️ Backend Setup

```bash
cd backend

python -m venv venv
```

Activate Virtual Environment

Windows

```bash
venv\Scripts\activate
```

Linux / Mac

```bash
source venv/bin/activate
```

Install dependencies

```bash
pip install -r requirements.txt
```

Run Backend

```bash
python -m uvicorn app.main:app --reload
```

Backend URL

```
http://127.0.0.1:8000
```

Swagger Documentation

```
http://127.0.0.1:8000/docs
```

---

# 🌐 Frontend Setup

```bash
cd frontend

npm install
```

Run

```bash
npm run dev
```

Frontend URL

```
http://localhost:5173
```

---

# 🔑 Environment Variables

## Backend

Create

```
backend/.env
```

```env
SECRET_KEY=your_secret_key

ALGORITHM=HS256

DATABASE_URL=sqlite:///smart_retail.db
```

---

## Frontend

```
frontend/.env
```

```env
VITE_API_URL=http://127.0.0.1:8000
```


# 📈 Future Improvements

- Docker Support
- PostgreSQL Integration
- Redis Cache
- AI Recommendation System
- OCR Bill Scanner
- Inventory Forecasting
- Voice Assistant
- OpenStreetMap Integration
- Barcode Scanner
- Multi-language Support

---

# 🤝 Contributing

Contributions are welcome.

1. Fork Repository

2. Create Feature Branch

3. Commit Changes

4. Push Branch

5. Open Pull Request

---

# 👨‍💻 Author

**Atharv Patil**

B.Tech Computer Engineering (Cloud Computing & Automation)

VIT Bhopal University

GitHub:
https://github.com/AtharvCodeCraft

LinkedIn:
(Add Your LinkedIn)

---

# 📜 License

This project is licensed under the MIT License.

---

<div align="center">

⭐ If you found this project useful, don't forget to star the repository.

Made with ❤️ using FastAPI, React & Artificial Intelligence.

</div>