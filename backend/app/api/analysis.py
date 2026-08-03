from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.dependencies import get_db
from app.core.security import get_current_user
from app.models.user import User
from app.services.analysis_service import get_user_history

router = APIRouter(
    prefix="/analysis",
    tags=["Analysis History"]
)


@router.get("/history")
def history(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):

    history = get_user_history(
        db,
        current_user.id
    )

    return history