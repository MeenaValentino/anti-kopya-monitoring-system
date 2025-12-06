# Anti-Kopya: Camera-Based Cheating Detection System  
### New Era University · BS Information Technology · 2025  

Anti-Kopya is an IoT-based monitoring system that detects **suspicious body movements** during examinations using:

- Motion detection (frame differencing)
- Real-time alert dashboard
- Raspberry Pi backend (or simulation mode)
- Web dashboard for exam handlers

This system supports **multiple exam rooms**, with:
- **Room 101 → LIVE camera monitoring**
- **Room 102 → Simulated offline room (scalability prototype)**


---

# 📌 **System Overview**

Anti-Kopya has two main components:

### 🟦 **1. Frontend (You are working on this)**
A fully web-based interface containing:

- **Room Gallery (navigate.html)**  
- **Live Monitoring (livecam.html)**  
- **Real-time Alerts Dashboard (dashboard.html)**  
- **Login, Room Video, Validation pages**

### 🟥 **2. Backend (Raspberry Pi Team)**
Handles:

- Camera capture  
- Movement detection (Python + OpenCV)  
- Snapshot encoding (base64)  
- Sending alerts to Firebase or API  

---

# 🗂 **Folder Structure**

IoT/
│
├── backend/
│ ├── raspberry/
│ │ ├── camera_module.py
│ │ ├── movement_detection.py
│ │ ├── firebase_uploader.py
│ │ ├── mqtt_sender.py
│ │ └── requirements.txt
│ └── sample-json/
│ └── example_event.json
│
└── frontend/
├── pages/
│ ├── dashboard.html
│ ├── livecam.html
│ ├── navigate.html
│ ├── login.html
│ ├── roomvideo.html
│ └── validation.html
│
├── js/
│ ├── firebase-config.js
│ ├── dashboard.js
│ ├── livecam.js
│ ├── navigate.js
│ ├── login.js
│ ├── roomvideo.js
│ └── validation.js
│
├── css/
│ ├── dashboard.css
│ ├── livecam.css
│ ├── navigate.css
│ ├── login.css
│ ├── roomvideo.css
│ └── validation.css
│
└── assets/
├── images/
└── videos/


---

# 🎥 **Room Monitoring System**

### **Room 101 → LIVE**
Uses the user’s webcam to simulate exam monitoring:
- Frame differencing algorithm  
- Suspicious movement detection  
- Screenshot capture  
- Incident log  
- Modal viewer  

### **Room 102 → OFFLINE**
Simulated for:
- Scalability  
- Multi-room architecture  
- Demo purposes  

---

# 🖥 **Dashboard (Cloud Alerts)**

The dashboard:
- Receives alerts from Firebase  
- Displays event confidence  
- Shows latest snapshot  
- Updates automatically  
- Supports simulation mode (for demo without Raspberry Pi)

---

# 🌐 **Firebase Setup Instructions**

1. Create a Firebase project  
2. Go to **Realtime Database → Create Database**  
3. Set rules to public (for testing):

```json
{
  "rules": {
    ".read": true,
    ".write": true
  }
}


