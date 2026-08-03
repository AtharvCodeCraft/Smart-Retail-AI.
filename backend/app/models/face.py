from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.sql import func

from app.database.database import Base


class FaceRecognition(Base):
    __tablename__ = "face_recognition"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)

    person_name = Column(String(100), nullable=False)

    image_path = Column(String(255), nullable=False)

    # Store face encoding as comma-separated float values
    encoding = Column(String, nullable=False)

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )