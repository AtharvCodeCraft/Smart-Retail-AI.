from fastapi import APIRouter, Depends
from pydantic import BaseModel

from app.core.security import get_current_user
from app.models.user import User
from app.ai.sentiment.service import sentiment_service

router = APIRouter(
    prefix="/sentiment",
    tags=["Sentiment Analysis"]
)


class SentimentRequest(BaseModel):
    text: str


@router.post("/predict")
def predict(
    request: SentimentRequest,
    current_user: User = Depends(get_current_user),
):

    return sentiment_service.predict(request.text)