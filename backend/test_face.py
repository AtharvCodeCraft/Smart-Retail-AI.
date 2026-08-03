from app.services.face_service import get_face_embedding

embedding = get_face_embedding("test.jpg")

if embedding is None:
    print("No face detected")
else:
    print("Embedding Length:", len(embedding))