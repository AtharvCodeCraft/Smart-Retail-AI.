from app.database.database import engine, Base
from app.models.user import User

print("Engine:", engine.url)

print("Tables in metadata:")
print(Base.metadata.tables.keys())

print("\nCreating tables...")

Base.metadata.create_all(bind=engine)

print("Done!")