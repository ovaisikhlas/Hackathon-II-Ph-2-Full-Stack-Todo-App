from sqlmodel import create_engine, Session  
  
from .models import SQLModel  
  
DATABASE_URL = "postgresql://user:password@localhost:5432/todo_db"  
  
engine = create_engine(DATABASE_URL)  
  
def get_session(\):  
    with Session(engine) as session:  
        yield session 
