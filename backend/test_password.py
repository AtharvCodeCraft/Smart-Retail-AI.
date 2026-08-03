from app.services.password_service import (
    hash_password,
    verify_password,
)

password = "Atharv123"

hashed = hash_password(password)

print("Original :", password)
print("Hashed   :", hashed)

print(
    "Verified :",
    verify_password(password, hashed)
)