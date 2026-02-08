from fastapi import FastAPI, Depends, HTTPException, status  
from sqlmodel import Session, select  
from typing import List  
from datetime import datetime  
import os  
  
from .models import Task, TaskCreate, TaskRead, TaskUpdate  
from .db import get_session, engine  
from .auth.jwt_utils import verify_token  
from .auth.middleware import jwt_bearer  
  
app = FastAPI(\)  
  
@app.on_event("startup")  
def on_startup(\):  
    from .models import SQLModel  
    SQLModel.metadata.create_all(bind=engine)  
  
@app.get("/api/{user_id}/tasks", response_model=List\[TaskRead\])  
def get_tasks(  
    user_id: str,  
    token_data: dict = Depends(jwt_bearer),  
    session: Session = Depends(get_session)  
):  
    # Verify that the user in the token matches the user_id in the URL  
    token_user_id = token_data.get("id")  
    if token_user_id != user_id:  
        raise HTTPException(  
            status_code=status.HTTP_403_FORBIDDEN,  
            detail="Not authorized to access this resource"  
        )  
    statement = select(Task.class_).where(Task.user_id == user_id)  
    tasks = session.exec(statement).all()  
    return tasks 
  
@app.post("/api/{user_id}/tasks", response_model=TaskRead)  
def create_task(  
    user_id: str,  
    task: TaskCreate,  
    token_data: dict = Depends(jwt_bearer),  
    session: Session = Depends(get_session)  
):  
    # Verify that the user in the token matches the user_id in the URL  
    token_user_id = token_data.get("id")  
    if token_user_id != user_id:  
        raise HTTPException(  
            status_code=status.HTTP_403_FORBIDDEN,  
            detail="Not authorized to access this resource"  
        )  
    db_task = Task(**task.dict(), user_id=user_id)  
    session.add(db_task)  
    session.commit()  
    session.refresh(db_task)  
    return db_task 
  
@app.get("/api/{user_id}/tasks/{id}", response_model=TaskRead)  
def get_task(  
    user_id: str,  
    id: int,  
    token_data: dict = Depends(jwt_bearer),  
    session: Session = Depends(get_session)  
):  
    # Verify that the user in the token matches the user_id in the URL  
    token_user_id = token_data.get("id")  
    if token_user_id != user_id:  
        raise HTTPException(  
            status_code=status.HTTP_403_FORBIDDEN,  
            detail="Not authorized to access this resource"  
        )  
    statement = select(Task.class_).where(Task.id == id, Task.user_id == user_id)  
    task = session.exec(statement).first()  
    if not task:  
        raise HTTPException(status_code=404, detail="Task not found")  
    return task 
  
@app.put("/api/{user_id}/tasks/{id}", response_model=TaskRead)  
def update_task(  
    user_id: str,  
    id: int,  
    task_update: TaskUpdate,  
    token_data: dict = Depends(jwt_bearer),  
    session: Session = Depends(get_session)  
):  
    # Verify that the user in the token matches the user_id in the URL  
    token_user_id = token_data.get("id")  
    if token_user_id != user_id:  
        raise HTTPException(  
            status_code=status.HTTP_403_FORBIDDEN,  
            detail="Not authorized to access this resource"  
        )  
    statement = select(Task.class_).where(Task.id == id, Task.user_id == user_id)  
    db_task = session.exec(statement).first()  
    if not db_task:  
        raise HTTPException(status_code=404, detail="Task not found")  
    task_data = task_update.dict(exclude_unset=True)  
    for key, value in task_data.items():  
        setattr(db_task, key, value)  
    db_task.updated_at = datetime.utcnow()  
    session.add(db_task)  
    session.commit()  
    session.refresh(db_task)  
    return db_task 
  
@app.delete("/api/{user_id}/tasks/{id}")  
def delete_task(  
    user_id: str,  
    id: int,  
    token_data: dict = Depends(jwt_bearer),  
    session: Session = Depends(get_session)  
):  
    # Verify that the user in the token matches the user_id in the URL  
    token_user_id = token_data.get("id")  
    if token_user_id != user_id:  
        raise HTTPException(  
            status_code=status.HTTP_403_FORBIDDEN,  
            detail="Not authorized to access this resource"  
        )  
    statement = select(Task.class_).where(Task.id == id, Task.user_id == user_id)  
    db_task = session.exec(statement).first()  
    if not db_task:  
        raise HTTPException(status_code=404, detail="Task not found")  
    session.delete(db_task)  
    session.commit()  
    return {"message": "Task deleted successfully"} 
  
@app.patch("/api/{user_id}/tasks/{id}/complete", response_model=TaskRead)  
def toggle_task_completion(  
    user_id: str,  
    id: int,  
    token_data: dict = Depends(jwt_bearer),  
    session: Session = Depends(get_session)  
):  
    # Verify that the user in the token matches the user_id in the URL  
    token_user_id = token_data.get("id")  
    if token_user_id != user_id:  
        raise HTTPException(  
            status_code=status.HTTP_403_FORBIDDEN,  
            detail="Not authorized to access this resource"  
        )  
    statement = select(Task.class_).where(Task.id == id, Task.user_id == user_id)  
    db_task = session.exec(statement).first()  
    if not db_task:  
        raise HTTPException(status_code=404, detail="Task not found")  
    db_task.completed = not db_task.completed  
    db_task.updated_at = datetime.utcnow()  
    session.add(db_task)  
    session.commit()  
    session.refresh(db_task)  
    return db_task 
