from app.ai.sentiment.model import sentiment_pipeline
from app.ai.sentiment.labels import LABELS


class SentimentService:

    def predict(self, text: str):
        result = sentiment_pipeline(text)[0]

        return {
            "label": LABELS.get(result["label"], result["label"]),
            "confidence": round(result["score"] * 100, 2)
        }


sentiment_service = SentimentService()