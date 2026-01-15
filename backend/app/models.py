from sqlalchemy import Column, Integer, String, Text, DateTime
from sqlalchemy.sql import func
from .db import Base

class Lead(Base):
    __tablename__ = "leads"

    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String(120), nullable=False)
    email = Column(String(180), nullable=False)
    phone = Column(String(60), nullable=True)
    company = Column(String(180), nullable=True)

    # hosting_backend, hosting_frontend, database, cloud, website_ai, ecommerce_ai, design
    need = Column(String(60), nullable=False)

    message = Column(Text, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
