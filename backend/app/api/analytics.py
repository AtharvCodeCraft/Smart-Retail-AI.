from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.database.dependencies import get_db
from app.core.security import get_current_user

from app.models.user import User
from app.models.analysis import Analysis

router = APIRouter(
    prefix="/analytics",
    tags=["Analytics"],
)


@router.get("/dashboard")
def dashboard(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):

    total_predictions = (
        db.query(Analysis)
        .filter(Analysis.user_id == current_user.id)
        .count()
    )

    average_confidence = (
        db.query(func.avg(Analysis.confidence))
        .filter(Analysis.user_id == current_user.id)
        .scalar()
    ) or 0

    categories = (
        db.query(
            Analysis.prediction,
            func.count(Analysis.id).label("count"),
        )
        .filter(Analysis.user_id == current_user.id)
        .group_by(Analysis.prediction)
        .all()
    )

    return {
        "total_predictions": total_predictions,
        "average_confidence": round(average_confidence, 2),

        "category_chart": [
            {
                "name": c.prediction,
                "value": c.count,
            }
            for c in categories
        ],

        "top_products": [
            {
                "product": c.prediction,
                "count": c.count,
            }
            for c in categories
        ]
    }