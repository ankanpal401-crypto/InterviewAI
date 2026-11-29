import requests
from getpass import getpass

BASE_URL = "http://127.0.0.1:5000"

# Enter your login details locally
email = input("Enter your registered email: ")
password = getpass("Enter your password: ")

# 1. Login
login_response = requests.post(
    f"{BASE_URL}/api/login",
    json={
        "email": email,
        "password": password
    }
)

print("\nLogin Status:", login_response.status_code)

if login_response.status_code != 200:
    print("Login failed:", login_response.json())
    raise SystemExit

token = login_response.json()["token"]

headers = {
    "Authorization": f"Bearer {token}"
}

print("Login successful!")

# 2. Save a sample interview
sample_interview = {
    "role": "Python Developer",
    "category": "Technical",
    "questions": [
        "What is Python?",
        "What is a list in Python?",
        "What is a function?"
    ],
    "answers": [
        "Python is a programming language.",
        "A list stores multiple values.",
        "A function is a reusable block of code."
    ]
}

save_response = requests.post(
    f"{BASE_URL}/api/interviews/",
    json=sample_interview,
    headers=headers
)

print("\nSave Status:", save_response.status_code)
print("Save Response:", save_response.json())

# 3. Retrieve interview history
history_response = requests.get(
    f"{BASE_URL}/api/interviews/",
    headers=headers
)

print("\nHistory Status:", history_response.status_code)
print("Interview History:", history_response.json())