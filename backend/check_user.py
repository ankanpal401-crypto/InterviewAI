from getpass import getpass
from config import users_collection
from models.user_model import verify_password

email = input("Enter your registered email: ").strip().lower()
password = getpass("Enter your password: ")

user = users_collection.find_one({"email": email})

if not user:
    print("User not found.")
else:
    if verify_password(password, user["password"]):
        print("\nPassword is correct!")
    else:
        print("\nPassword does not match.")