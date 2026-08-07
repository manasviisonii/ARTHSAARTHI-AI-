from api.auth import create_access_token

token = create_access_token({"sub": "user_001"})
print(token)
