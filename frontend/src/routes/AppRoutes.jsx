import { Routes, Route, Navigate } from "react-router-dom";

import Dashboard from "../pages/Dashboard/Dashboard";
import ProductAI from "../pages/ProductAI/ProductAI";
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";
import Chatbot from "../pages/Chatbot/Chatbot";

import FaceRecognition from "../pages/FaceRecognition";
import FaceRegister from "../pages/FaceRegister";
import FaceRecognize from "../pages/FaceRecognize";

export default function AppRoutes() {
  const token = localStorage.getItem("token");

  return (
    <Routes>

      {/* Authentication */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Dashboard */}
      <Route
        path="/"
        element={
          token ? <Dashboard /> : <Navigate to="/login" replace />
        }
      />

      {/* Product AI */}
      <Route
        path="/product-ai"
        element={
          token ? <ProductAI /> : <Navigate to="/login" replace />
        }
      />

      {/* Chatbot */}
      <Route
        path="/chatbot"
        element={
          token ? <Chatbot /> : <Navigate to="/login" replace />
        }
      />

      {/* Face Recognition Dashboard */}
      <Route
        path="/face"
        element={
          token ? <FaceRecognition /> : <Navigate to="/login" replace />
        }
      />

      {/* Face Registration */}
      <Route
        path="/face/register"
        element={
          token ? <FaceRegister /> : <Navigate to="/login" replace />
        }
      />

      {/* Face Recognition */}
      <Route
        path="/face/recognize"
        element={
          token ? <FaceRecognize /> : <Navigate to="/login" replace />
        }
      />

    </Routes>
  );
}