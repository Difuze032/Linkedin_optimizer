from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.ext.declarative import declarative_base

DATABASE_URL = "mysql+pymysql://root:Jaiswal123@localhost:3306/linkedin"



engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(bind=engine , autocommit=False , autoflush=False)
Base = declarative_base()


# Create all tables defined in your models
def init_db():
    Base.metadata.create_all(bind=engine)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()