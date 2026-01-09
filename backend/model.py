from sqlalchemy import Column, Integer,TIMESTAMP,String,Text,ForeignKey
from .database import Base
from sqlalchemy.orm import relationship 



class Post(Base):
    __tablename__="posts"
    post_id=Column(Integer,primary_key=True,index=True )
    title = Column(String)
    content=Column(Text)
    created_at=Column(TIMESTAMP,server_default="NOW()")
    author_id = Column(Integer, ForeignKey("author.author_id"))
    author = relationship("author", back_populates="posts")

class author(Base):
    __tablename__="author"
    author_id=Column(Integer,primary_key=True)
    username=Column(String)
    posts = relationship("Post", back_populates="author")



