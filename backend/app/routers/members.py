from fastapi import APIRouter, Depends, Header, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session

from ..config import settings
from ..db import get_db
from ..models import Member
from ..ratelimit import limiter
from ..schemas import MemberIn, MemberOut

router = APIRouter(prefix="/api/members", tags=["members"])


@router.post("", response_model=MemberOut, status_code=201, dependencies=[Depends(limiter(5, 60))])
def join(data: MemberIn, db: Session = Depends(get_db)):
    """Daftar minat. Jika emel/WhatsApp sudah wujud, kemas kini nama dan peranan."""
    contact = data.contact.lower()
    member = db.scalar(select(Member).where(Member.contact == contact))
    if member:
        member.name, member.role = data.name, data.role
    else:
        member = Member(name=data.name, contact=contact, role=data.role)
        db.add(member)
    db.commit()
    db.refresh(member)
    return member


@router.get("", response_model=list[MemberOut])
def list_members(x_admin_key: str = Header(default=""), db: Session = Depends(get_db)):
    if not settings.admin_key or x_admin_key != settings.admin_key:
        raise HTTPException(403, "Tidak dibenarkan.")
    return db.scalars(select(Member).order_by(Member.id.desc())).all()
