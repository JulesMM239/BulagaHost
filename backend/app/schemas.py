from pydantic import BaseModel, EmailStr
from typing import Optional, Literal

NeedType = Literal[
    "hosting_backend",
    "hosting_frontend",
    "database",
    "cloud",
    "website_ai",
    "ecommerce_ai",
    "design",
]

class LeadCreate(BaseModel):
    full_name: str
    email: EmailStr
    phone: Optional[str] = None
    company: Optional[str] = None
    need: NeedType
    message: Optional[str] = None
