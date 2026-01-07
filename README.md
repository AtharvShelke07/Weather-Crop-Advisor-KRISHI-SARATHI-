# 🌱 KrushiSarthi – Personalized Weather-Based Crop Advisory System

KrushiSarthi is a full-stack web application designed to provide **personalized crop advisory** to users based on **real-time weather conditions**. The platform combines weather data, crop suitability logic, and educational resources to help users make informed agricultural decisions.

---

## 📌 Problem Statement

Farmers and agriculture enthusiasts often lack easy access to reliable, localized, and understandable crop advisory information. Making crop decisions without considering current weather conditions can lead to reduced yield and losses.

---

## 💡 Solution Overview

KrushiSarthi addresses this problem by:
- Fetching **real-time weather data** for a user’s location
- Analyzing weather parameters such as **temperature, humidity, and wind**
- Providing **suitable crop recommendations**
- Offering **educational support** through Wikipedia links for each suggested crop

---

## 🔄 Application Flow

1. User lands on the **Home (Index) Page**
   - Displays information about KrushiSarthi
   - Includes About and Contact sections
2. User clicks on **“Go to Personalized Advisory Tool”**
3. User is redirected to the **Login / Signup Page**
4. After successful authentication, the user is taken to the **Advisory Page**
5. User enters their **location**
6. The system fetches **real-time weather data** using a weather API
7. Based on the weather conditions, the system:
   - Suggests suitable crops
   - Displays advisory messages
   - Provides Wikipedia links for detailed crop information

---

## ✨ Key Features

- Informative landing page with project details and contact information
- User authentication (Login / Signup)
- Personalized advisory based on user-provided location
- Real-time weather data integration
- Crop suitability analysis using predefined climatic ranges
- Wikipedia links for learning more about recommended crops
- Secure backend API handling using environment variables

---

## 🛠️ Technology Stack

### Frontend
- HTML
- CSS
- JavaScript

### Backend
- Node.js
- Express.js

### Database
- MongoDB

### API
- OpenWeather API (Free Tier)

### Tools
- Git
- GitHub

---

## 📁 Project Structure
 - Backend/ -> Server-side logic, routes, and API handling
 - Frontend/ -> UI pages and client-side scripts
   
   
---

## ⚙️ Environment Setup

This project uses environment variables for security.

### Steps to run locally:
1. Create a free account at https://openweathermap.org/
2. Generate an API key from **My API Keys**
3. Create a `.env` file in the project root:
      ```
      API_KEY=your_api_key_here
4. Restart the backend server

---

## ▶️ How to Run the Project

## Backend
      npm install
      node backend/server.js
## Frontend
Open frontend/index.html in a web browser.

---

## 🔒 Security Practices

  -API keys are stored securely using environment variables
  
  -.env file is not committed to GitHub
  
  -All external API communication is handled by the backend

---

## 🎯 Use Case & Impact

  ### KrushiSarthi helps users:
  
  -Make weather-aware crop decisions
  
  -Understand crop suitability in a simple way

  -Learn more about crops through trusted sources

  -Reduce risks caused by unfavorable weather conditions

---

## 🚀 Future Enhancements

  -AI-based crop advisory using machine learning
  
  -Multi-language support for farmers
  
  -Weather alerts for extreme conditions
  
  -District-level and soil-based recommendations
 
  

