from sqlmodel import Field, SQLModel  
from datetime import datetime  
  
class TaskBase(SQLModel):  
    title: str = Field(min_length=1, max_length=200)  
    description: str = Field(default=None, max_length=1000)  
    completed: bool = Field(default=False)  
  
class Task(TaskBase, table=True):  
    id: int = Field(primary_key=True)  
    user_id: str = Field(index=True)  
    created_at: datetime = Field(default_factory=datetime.utcnow)  
    updated_at: datetime = Field(default_factory=datetime.utcnow)  
  
class TaskCreate(TaskBase):  
    pass  
  
class TaskRead(TaskBase):  
    id: int  
    user_id: str  
    created_at: datetime  
    updated_at: datetime  
  
class TaskUpdate(TaskBase):  
    title: str = Field(default=None, min_length=1, max_length=200)  
    description: str = Field(default=None, max_length=1000)  
    completed: bool = Field(default=None) 
