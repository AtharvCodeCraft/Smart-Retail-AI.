from fastapi import APIRouter, UploadFile, File, HTTPException, Depends
from PIL import Image
from sqlalchemy.orm import Session

import io
import time

from app.database.dependencies import get_db
from app.services.analysis_service import save_analysis
from app.core.security import get_current_user
from app.models.user import User
from app.ai.product_classifier.service import classifier

router = APIRouter(
    prefix="/products",
    tags=["Product Classification"]
)


@router.post("/predict")
async def predict_product(
    file: UploadFile = File(...),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """
    Predict the product category from an uploaded image.
    """

    if not file.content_type.startswith("image/"):
        raise HTTPException(
            status_code=400,
            detail="Please upload a valid image."
        )

    start_time = time.perf_counter()

    image_bytes = await file.read()
    image = Image.open(io.BytesIO(image_bytes))

    result = classifier.predict(image)

    processing_time = round(
        (time.perf_counter() - start_time) * 1000,
        2
    )

    save_analysis(
        db=db,
        user_id=current_user.id,
        prediction=result["prediction"],
        confidence=result["confidence"],
        image_name=file.filename,
    )

    return {
        "success": True,
        "prediction": result["prediction"],
        "confidence": result["confidence"],
        "processing_time": f"{processing_time} ms",
        "image_name": file.filename,
    }