from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker
from dotenv import load_dotenv
import os

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./aisaas.db")

# Use SQLite for development if PostgreSQL not available
if DATABASE_URL.startswith("postgresql"):
    try:
        engine = create_engine(DATABASE_URL)
        # Test connection
        engine.connect()
    except Exception:
        # Fallback to SQLite
        DATABASE_URL = "sqlite:///./aisaas.db"
        engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
else:
    engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()