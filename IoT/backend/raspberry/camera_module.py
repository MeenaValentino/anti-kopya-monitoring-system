import cv2

def initialize_camera():
    cam = cv2.VideoCapture(0)
    if not cam.isOpened():
        raise Exception("Camera not detected!")
    return cam

def capture_frame(cam):
    ret, frame = cam.read()
    if not ret:
        return None
    return frame
