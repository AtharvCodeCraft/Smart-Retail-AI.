from sqlalchemy.orm import Session

from app.models.user import User
from app.services.password_service import hash_password


def register_user(db: Session, full_name: str, email: str, password: str):

    existing = db.query(User).filter(User.email == email).first()

    if existing:
        raise ValueError("Email already registered")

    user = User(
        full_name=full_name,
        email=email,
        password=hash_password(password)
    )

    db.add(user)
    db.commit()
    db.refresh(user)

    return user
  
from app.services.password_service import verify_password


def login_user(db: Session, email: str, password: str):

    user = db.query(User).filter(User.email == email).first()

    if not user:
        raise ValueError("Invalid email or password")

    if not verify_password(password, user.password):
        raise ValueError("Invalid email or password")

    return user