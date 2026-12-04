from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.orm import Session

from ..db import get_db
from ..models import KnowledgePost
from ..ratelimit import limiter
from ..schemas import PostIn, PostOut

router = APIRouter(prefix="/api/knowledge", tags=["knowledge"])


@router.get("", response_model=list[PostOut])
def list_posts(db: Session = Depends(get_db)):
    return db.scalars(select(KnowledgePost).order_by(KnowledgePost.id.desc()).limit(50)).all()


@router.post("", response_model=PostOut, status_code=201, dependencies=[Depends(limiter(10, 60))])
def add_post(data: PostIn, db: Session = Depends(get_db)):
    post = KnowledgePost(name=data.name, text=data.text)
    db.add(post)
    db.commit()
    db.refresh(post)
    return post
