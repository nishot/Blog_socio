import datetime
from typing import List
from fastapi import FastAPI, Depends,status
from sqlalchemy.orm import Session, joinedload
from . import model ,database,schema
from .database import get_db

model.Base.metadata.create_all(bind=database.engine)

app=FastAPI()


# --- Import for CORS ---
from fastapi.middleware.cors import CORSMiddleware

model.Base.metadata.create_all(bind=database.engine)

app=FastAPI()

# --- Add this CORS middleware block ---
origins = [
    "http://127.0.0.1:5500",
    "http://localhost:5500",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
# --- End of CORS block ---



@app.get("/")
def read_root():
    return {"message": "WELCOME"}

@app.get("/posts",response_model=List[schema.PostDisplay])
def show_posts(db:Session = Depends(get_db)):
    posts = db.query(model.Post).options(joinedload(model.Post.author)).all()
    return posts

@app.get("/posts/{id}",response_model=List[schema.PostDisplay],status_code=status.HTTP_404_NOT_FOUND)
def show_posts_id(id:int,db:Session = Depends(get_db)):
    posts = db.query(model.Post).options(joinedload(model.Post.author)).filter(model.Post.post_id==id)
    return posts

@app.post("/posts",status_code=status.HTTP_201_CREATED,response_model=schema.PostDisplay)
def userPost(post:schema.PostCreate,db:Session = Depends(get_db)):
    new_post=model.Post(**post.model_dump())
    db.add(new_post)
    db.commit()
    db.refresh(new_post)
    db_post = db.query(model.Post).options(joinedload(model.Post.author)).filter(model.Post.post_id == new_post.post_id).first()
    return db_post


@app.delete("/posts/{id}",status_code=status.HTTP_204_NO_CONTENT)
def delete_post(id:int,db:Session = Depends(get_db)):
    posts = db.query(model.Post).options(joinedload(model.Post.author)).filter(model.Post.post_id==id)
    posts.delete()
    db.commit()
    return posts
