from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker,declarative_base
from dotenv import load_dotenv
import os


load_dotenv()
DATABASE_URL = os.getenv("database_string")

if not DATABASE_URL:
    raise ValueError("The environment variable 'database_string' must be set and not None.")

engine = create_engine(DATABASE_URL, echo=True)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()


def get_db():
    db = SessionLocal()
    try:
        yield db 
    finally:
        db.close()

