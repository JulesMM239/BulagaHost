import os

# (Optionnel) si ton app est dans backend/app/main.py
# et s'appelle "app" (FastAPI)
from app.main import app as fastapi_app

# Pont ASGI -> WSGI pour cPanel/Passenger
from asgi2wsgi import ASGI2WSGI

application = ASGI2WSGI(fastapi_app)
