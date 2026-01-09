from pydantic import BaseModel, ConfigDict
import datetime

class AuthorDisplay(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    username: str


class PostCreate(BaseModel):
    title: str
    content: str
    author_id: int 

#(what the backend sends)
class PostDisplay(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    post_id: int
    title: str
    content: str
    created_at: datetime.datetime
    author: AuthorDisplay