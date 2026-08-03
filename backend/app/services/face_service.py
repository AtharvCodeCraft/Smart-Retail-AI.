import os
import uuid

import cv2
import numpy as np
from insightface.app import FaceAnalysis

# ==========================================================
# Upload Configuration
# ==========================================================

UPLOAD_DIR = "app/uploads/faces"
os.makedirs(UPLOAD_DIR, exist_ok=True)

# ==========================================================
# Initialize InsightFace (Loads once when server starts)
# ==========================================================

face_app = FaceAnalysis(
    name="buffalo_l",
    providers=["CPUExecutionProvider"]
)

face_app.prepare(ctx_id=0)

# ==========================================================
# Save Uploaded Image
# ==========================================================

def save_uploaded_file(file):
    """
    Save uploaded image to disk and return its path.
    """

    extension = os.path.splitext(file.filename)[1]

    filename = f"{uuid.uuid4()}{extension}"

    filepath = os.path.join(UPLOAD_DIR, filename)

    with open(filepath, "wb") as buffer:
        buffer.write(file.file.read())

    return filepath

# ==========================================================
# Generate Face Embedding
# ==========================================================

def get_face_embedding(image_path: str):
    """
    Extract 512-dimensional face embedding.

    Returns:
        numpy.ndarray
        None if no face detected
    """

    image = cv2.imread(image_path)

    if image is None:
        return None

    faces = face_app.get(image)

    if len(faces) == 0:
        return None

    # Select largest detected face
    face = max(
        faces,
        key=lambda f: (f.bbox[2] - f.bbox[0]) * (f.bbox[3] - f.bbox[1])
    )

    return face.embedding

# ==========================================================
# Embedding Utilities
# ==========================================================

def embedding_to_string(embedding: np.ndarray) -> str:
    """
    Convert numpy embedding to comma-separated string.
    """

    return ",".join(map(str, embedding.tolist()))


def string_to_embedding(data: str) -> np.ndarray:
    """
    Convert stored string back to numpy array.
    """

    return np.array(
        list(map(float, data.split(","))),
        dtype=np.float32
    )

# ==========================================================
# Similarity Calculation
# ==========================================================

def cosine_similarity(vec1: np.ndarray, vec2: np.ndarray) -> float:
    """
    Compute cosine similarity between two embeddings.
    Returns value between -1 and 1.
    """

    return float(
        np.dot(vec1, vec2) /
        (np.linalg.norm(vec1) * np.linalg.norm(vec2))
    )
    
def find_best_match(query_embedding, registered_faces, threshold=0.45):
    """
    Find the most similar registered face using cosine similarity.

    Args:
        query_embedding: numpy.ndarray
        registered_faces: List[FaceRecognition]

    Returns:
        {
            "matched": bool,
            "person_name": str | None,
            "confidence": float
        }
    """

    best_score = -1.0
    best_face = None

    for face in registered_faces:

        stored_embedding = string_to_embedding(face.encoding)

        score = cosine_similarity(
            query_embedding,
            stored_embedding
        )

        if score > best_score:
            best_score = score
            best_face = face

    if best_face is None:
        return {
            "matched": False,
            "person_name": None,
            "confidence": 0.0,
        }

    if best_score < threshold:
        return {
            "matched": False,
            "person_name": None,
            "confidence": round(best_score * 100, 2),
        }

    return {
        "matched": True,
        "person_name": best_face.person_name,
        "confidence": round(best_score * 100, 2),
    }