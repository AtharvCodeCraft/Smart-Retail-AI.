from sqlalchemy.orm import Session

from app.models.analysis import Analysis


def save_analysis(
    db: Session,
    user_id: int,
    prediction: str,
    confidence: float,
    image_name: str,
):
    analysis = Analysis(
        user_id=user_id,
        prediction=prediction,
        confidence=confidence,
        image_name=image_name,
    )

    db.add(analysis)
    db.commit()
    db.refresh(analysis)

    return analysis


def get_user_history(
    db: Session,
    user_id: int,
):
    return (
        db.query(Analysis)
        .filter(Analysis.user_id == user_id)
        .order_by(Analysis.created_at.desc())
        .all()
    )