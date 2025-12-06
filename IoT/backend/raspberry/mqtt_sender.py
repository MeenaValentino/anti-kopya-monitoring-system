import paho.mqtt.client as mqtt
import time
import json

client = mqtt.Client()
client.connect("test.mosquitto.org", 1883)

def send_mqtt_event(data):
    payload = json.dumps(data)
    client.publish("antikopya/events", payload)
