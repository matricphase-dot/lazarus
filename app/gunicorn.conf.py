"""Gunicorn config — used automatically when the start command is
`gunicorn main:app ...` (Render default). Forces the uvicorn ASGI worker
so FastAPI runs correctly, binds to Render's $PORT, no manual dashboard
changes needed."""

import os

worker_class = "uvicorn.workers.UvicornWorker"
bind = f"0.0.0.0:{os.environ.get('PORT', '8000')}"
workers = 1
timeout = 120
accesslog = "-"
errorlog = "-"
