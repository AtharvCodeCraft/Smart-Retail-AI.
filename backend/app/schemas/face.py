from pydantic import BaseModel, ConfigDict
from typing import Optional


class FaceRegisterResponse(BaseModel):
    id: int
    person_name: str
    image_path: str

    model_config = ConfigDict(from_attributes=True)


class FaceRecognitionResponse(BaseModel):
    matched: bool
    person_name: Optional[str] = None
    confidence: float = 0.0


class FaceHistoryResponse(BaseModel):
    id: int
    person_name: str
    image_path: str

    model_config = ConfigDict(from_attributes=True)