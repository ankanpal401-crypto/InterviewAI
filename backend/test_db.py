from config import client

try:
    client.admin.command("ping")
    print("MongoDB connection successful!")
    print("InterviewAI database is ready.")

except Exception as e:
    print("MongoDB connection failed!")
    print("Error:", e)

finally:
    client.close()