import cv2
import numpy as np

def detect_movement(prev_frame, current_frame, threshold=50000):
    diff = cv2.absdiff(prev_frame, current_frame)
    gray = cv2.cvtColor(diff, cv2.COLOR_BGR2GRAY)
    blur = cv2.GaussianBlur(gray, (5, 5), 0)
    _, thresh = cv2.threshold(blur, 20, 255, cv2.THRESH_BINARY)
    movement_score = np.sum(thresh)

    if movement_score > threshold:
        return True, movement_score
    return False, movement_score
