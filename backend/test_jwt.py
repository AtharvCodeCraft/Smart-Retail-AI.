from app.services.jwt_service import (
    create_access_token,
    verify_token,
)

token = create_access_token(
    {
        "sub": "atharv@gmail.com"
    }
)

print("JWT Token:\n")
print(token)

print("\nDecoded Token:\n")

print(
    verify_token(token)
)