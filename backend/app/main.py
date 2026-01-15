import os
from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from .db import Base, engine, SessionLocal
from .models import Lead
from .schemas import LeadCreate

Base.metadata.create_all(bind=engine)

app = FastAPI(title="BULAGA HOST MVP API", version="0.1.0")

origins = (os.getenv("CORS_ORIGINS") or "").split(",")
origins = [o.strip() for o in origins if o.strip()]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins or ["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.get("/health")
def health():
    return {"status": "ok"}

@app.post("/leads")
def create_lead(payload: LeadCreate, db: Session = Depends(get_db)):
    lead = Lead(**payload.model_dump())
    db.add(lead)
    db.commit()
    db.refresh(lead)
    return {"ok": True, "id": lead.id}

# Simple admin endpoint (MVP) - protects by a shared token if set
@app.get("/admin/leads")
def list_leads(db: Session = Depends(get_db), token: str | None = None):
    admin_token = os.getenv("ADMIN_TOKEN", "")
    if admin_token:
        if not token or token != admin_token:
            raise HTTPException(status_code=401, detail="Unauthorized")
    q = db.query(Lead).order_by(Lead.created_at.desc()).limit(200).all()
    return [
        {
            "id": x.id,
            "full_name": x.full_name,
            "email": x.email,
            "phone": x.phone,
            "company": x.company,
            "need": x.need,
            "message": x.message,
            "created_at": x.created_at.isoformat() if x.created_at else None,
        }
        for x in q
    ]
