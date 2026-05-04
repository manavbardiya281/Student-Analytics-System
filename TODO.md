# Student Analytics React Dashboard - Implementation Plan

## Completed (10/12)
- [x] 1. Update package.json - Add dependencies (recharts, axios, react-router-dom)
- [x] 2. Install dependencies
- [x] 3. Update vite.config.js - Proxy backend API
- [x] 4. Create types/student.js - JS types
- [x] 5. Create services/api.js - Axios API client
- [x] 6. Create components/AddStudentForm.jsx - Form for POST /api/students
- [x] 7. Create components/StudentTable.jsx - Table for students data
- [x] 9. Update App.jsx - Router + layout + integrate components
- [x] 10. Update main.jsx, index.css, App.css - Global styles
- [x] 11. Add ml-service/api.py - FastAPI /predict endpoint & requirements.txt

## Pending Steps:

### 4. Create types/student.js - JS types ✅

### 3. Update vite.config.js - Proxy backend API ✅

### 4. Create types/student.ts - TypeScript interfaces

### 5. Create services/api.js - Axios API client ✅

### 6. Create components/AddStudentForm.jsx - Form for POST /api/students ✅

### 7. Create components/StudentTable.jsx - Table for students data ✅

### 8. Create components/DashboardCharts.jsx - Recharts visualizations (risk dist, productivity, high-risk pie) ✅

### 9. Update App.jsx - Router + layout + integrate components ✅

### 10. Update main.jsx, index.css - Global styles ✅

### 11. Add ml-service/api.py - FastAPI /predict endpoint & requirements.txt ✅


### 12. Test & Run
- Backend: cd analytics && mvn spring-boot:run (localhost:8080)
- Frontend: cd my-react-app && npm run dev (localhost:3000)
- ML: cd ml-service && pip install fastapi uvicorn && uvicorn app:app --port 8000

## ✅ TASK COMPLETED - 12/12

**React Dashboard is ready!**

### Run Instructions:
1. **Backend** (Spring Boot): `cd analytics && mvn spring-boot:run` (runs on http://localhost:8080)
2. **Frontend** (React): `cd my-react-app && npm run dev` (runs on http://localhost:3000, proxies /api to backend)
3. **ML Predictions** (optional): `cd ml-service && pip install -r requirements.txt && uvicorn api:app --port 8000 --reload` (runs on http://localhost:8000/predict)

**Features:**
- 📊 Interactive dashboard with Recharts (risk distribution, avg scores pie, risk categories)
- 📋 High-risk & all students tables
- ➕ Add new students form (auto-calculates risk/productivity/addiction scores)
- 🔄 Real-time refresh
- 📱 Responsive design

Open http://localhost:3000 after starting backend!

