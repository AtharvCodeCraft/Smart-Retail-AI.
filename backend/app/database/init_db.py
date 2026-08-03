from app.database.database import Base, engine

# Import all models
from app.models.user import User
from app.models.analysis import Analysis
from app.models.face import FaceRecognition
def init_db():
    Base.metadata.create_all(bind=engine)