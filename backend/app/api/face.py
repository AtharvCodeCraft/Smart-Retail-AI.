from fastapi import (
    APIRouter,
    Depends,
    UploadFile,
    File,
    Form,
    HTTPException,
)

from sqlalchemy.orm import Session

from app.database.dependencies import get_db
from app.models.face import FaceRecognition
from app.models.user import User

from app.services.face_service import (
    save_uploaded_file,
    get_face_embedding,
    embedding_to_string,
    find_best_match,
)

from app.core.security import get_current_user

router = APIRouter(
    prefix="/face",
    tags=["Face Recognition"],
)





@router.post("/register")
def register_face(
    person_name: str = Form(...),
    image: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    print("REGISTER API CALLED")
    print("CURRENT USER:", current_user.email)

    filepath = save_uploaded_file(image)

    embedding = get_face_embedding(filepath)

    if embedding is None:
        raise HTTPException(
            status_code=400,
            detail="No face detected in uploaded image."
        )

    face = FaceRecognition(
        user_id=current_user["id"],
        person_name=person_name,
        image_path=filepath,
        encoding=embedding_to_string(embedding)
    )

    db.add(face)
    db.commit()
    db.refresh(face)

    return {
        "message": "Face registered successfully",
        "id": face.id,
        "person_name": face.person_name
    }
    
@router.post("/recognize")
def recognize_face(
    image: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):

    filepath = save_uploaded_file(image)

    embedding = get_face_embedding(filepath)

    if embedding is None:
        raise HTTPException(
            status_code=400,
            detail="No face detected."
        )

    registered_faces = (
        db.query(FaceRecognition)
        .filter(FaceRecognition.user_id == current_user["id"])
        .all()
    )

    if not registered_faces:
        raise HTTPException(
            status_code=404,
            detail="No registered faces found."
        )

    return find_best_match(
        embedding,
        registered_faces
    )