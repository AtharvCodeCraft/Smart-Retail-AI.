from pydantic import BaseModel


class ProductPredictionResponse(BaseModel):
    prediction: str
    confidence: float