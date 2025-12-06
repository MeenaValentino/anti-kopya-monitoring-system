import requests
import base64
import time

FIREBASE_URL = "https://your-app-default-rtdb.firebaseio.com/events.json"

def send_event(snapshot_base64):
    payload = {
        "event_id": f"evt_{int(time.time())}",
        "event_type": "suspicious_movement",
        "confidence": 0.85,
        "timestamp": int(time.time()),
        "student_id": "unknown",
        "snapshot": snapshot_base64
    }
    requests.post(FIREBASE_URL, json=payload)
