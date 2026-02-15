import requests
import json

try:
    print("Checking if backend is reachable...")
    response = requests.get("http://localhost:8000/docs")
    if response.status_code == 200:
        print("Backend is reachable (docs page loaded).")
    else:
        print(f"Backend returned status code: {response.status_code}")

    print("\nTesting /chat endpoint...")
    payload = {"question": "hello"}
    chat_response = requests.post("http://localhost:8000/chat", json=payload)
    
    print(f"Chat status code: {chat_response.status_code}")
    print(f"Chat response: {chat_response.text}")

except requests.exceptions.ConnectionError:
    print("Error: Could not connect to backend at http://localhost:8000. Is it specifically running on port 8000?")
except Exception as e:
    print(f"An error occurred: {e}")
